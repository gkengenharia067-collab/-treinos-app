import { useEffect, useState } from 'react'
import { Dumbbell, KeyRound, Loader2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { PasswordInput } from '@/components/password-input'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { createSupabaseError, isSupabaseConfigured, supabase } from '@/lib/supabase'

export function RedefinirSenha() {
  const navigate = useNavigate()
  const [pronto, setPronto] = useState(false)
  const [checando, setChecando] = useState(true)
  const [senha, setSenha] = useState('')
  const [confirmar, setConfirmar] = useState('')
  const [enviando, setEnviando] = useState(false)

  useEffect(() => {
    if (!supabase) {
      setChecando(false)
      return
    }

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || (event === 'SIGNED_IN' && session)) {
        setPronto(true)
        setChecando(false)
      }
    })

    // Fallback: supabase-js pode já ter processado o hash da URL.
    void supabase.auth.getSession().then(({ data }) => {
      if (data.session) setPronto(true)
      setChecando(false)
    })

    // Se não houver sessão após um tempo, mostra estado inválido.
    const t = window.setTimeout(() => setChecando(false), 2500)

    return () => {
      sub.subscription.unsubscribe()
      window.clearTimeout(t)
    }
  }, [])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!supabase) return
    if (senha.length < 6) {
      toast.error('A senha deve ter pelo menos 6 caracteres.')
      return
    }
    if (senha !== confirmar) {
      toast.error('As senhas não conferem.')
      return
    }
    setEnviando(true)
    try {
      const { error } = await supabase.auth.updateUser({ password: senha })
      if (error) throw error
      toast.success('Senha atualizada! Faça login com a nova senha.')
      await supabase.auth.signOut()
      navigate('/login', { replace: true })
    } catch (err) {
      toast.error(createSupabaseError(err))
    } finally {
      setEnviando(false)
    }
  }

  if (!isSupabaseConfigured) {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Configuração pendente</CardTitle>
            <CardDescription>Configure o Supabase para redefinir a senha.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-2">
            <Dumbbell className="h-6 w-6 text-primary" />
            <CardTitle className="text-2xl">Nova senha</CardTitle>
          </div>
          <CardDescription>Defina sua nova senha de acesso.</CardDescription>
        </CardHeader>
        <CardContent>
          {checando ? (
            <div className="flex items-center justify-center py-8 text-sm text-muted-foreground">
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Validando link...
            </div>
          ) : !pronto ? (
            <div className="space-y-4 text-sm">
              <p className="text-muted-foreground">
                Link inválido, expirado ou já utilizado. Solicite um novo link de redefinição.
              </p>
              <Button asChild className="w-full">
                <Link to="/login">Voltar para o login</Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={(e) => void onSubmit(e)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nova-senha">Nova senha</Label>
                <PasswordInput
                  id="nova-senha"
                  autoComplete="new-password"
                  required
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="Mínimo 6 caracteres"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmar-senha">Confirmar nova senha</Label>
                <PasswordInput
                  id="confirmar-senha"
                  autoComplete="new-password"
                  required
                  value={confirmar}
                  onChange={(e) => setConfirmar(e.target.value)}
                  placeholder="Repita a senha"
                />
              </div>
              <Button type="submit" className="w-full" disabled={enviando}>
                {enviando ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
                Salvar nova senha
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
