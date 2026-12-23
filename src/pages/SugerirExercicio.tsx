import { useState } from 'react'
import { Loader2, Send, Sparkles } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/auth'
import { supabase } from '@/lib/supabase'

const GRUPOS = ['peito', 'costas', 'quadriceps', 'posterior', 'gluteos', 'panturrilha', 'ombros', 'biceps', 'triceps', 'core', 'cardio', 'mobilidade', 'antebraco'] as const

export function SugerirExercicio() {
  const { usuario, isPersonal, carregando } = useAuth()
  const [nome, setNome] = useState('')
  const [grupo, setGrupo] = useState<string>('peito')
  const [equipamentos, setEquipamentos] = useState('peso_corpo,casa')
  const [descricao, setDescricao] = useState('')
  const [enviando, setEnviando] = useState(false)

  if (carregando) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
  if (!isPersonal) return <Navigate to="/dashboard" replace />

  async function enviar(e: React.FormEvent) {
    e.preventDefault()
    if (!supabase || !usuario) return
    const n = nome.trim()
    if (!n) return toast.error('Informe o nome do exercício')
    setEnviando(true)
    const { error } = await supabase.from('exercicio_sugestao').insert({
      usuario_id: usuario.id,
      nome: n,
      grupo_muscular: grupo,
      equipamentos: equipamentos.split(',').map((s) => s.trim()).filter(Boolean),
      descricao: descricao.trim() || null,
      status: 'pendente',
    })
    setEnviando(false)
    if (error) return toast.error(error.message)
    toast.success('Sugestão enviada! O admin vai revisar.')
    setNome('')
    setDescricao('')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Sparkles className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">Sugerir exercício</h1>
      </div>

      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-base">Nova sugestão</CardTitle>
          <CardDescription>Envie um exercício para o catálogo. O admin vai aprovar ou rejeitar.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={(e) => void enviar(e)} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="s-nome">Nome do exercício</Label>
              <Input id="s-nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Ex.: Remada unilateral com elástico" required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="s-grupo">Grupo muscular</Label>
                <select id="s-grupo" className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={grupo} onChange={(e) => setGrupo(e.target.value)}>
                  {GRUPOS.map((g) => <option key={g} value={g}>{g}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="s-eq">Equipamentos (vírgula)</Label>
                <Input id="s-eq" value={equipamentos} onChange={(e) => setEquipamentos(e.target.value)} placeholder="peso_corpo,casa" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="s-desc">Descrição (opcional)</Label>
              <Input id="s-desc" value={descricao} onChange={(e) => setDescricao(e.target.value)} placeholder="Dica de execução / observação" />
            </div>
            <Button type="submit" disabled={enviando}>
              {enviando ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              Enviar sugestão
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
