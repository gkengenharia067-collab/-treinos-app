import { useEffect, useState } from 'react'
import { Check, Loader2, Pencil, Plus, Shield, Trash2, X } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/auth'
import { supabase } from '@/lib/supabase'
import type { Exercicio, ExercicioSugestao, Role } from '@/lib/types'

interface UsuarioAdmin {
  id: string
  nome: string
  email: string
  role: Role
  plano: string
  criado_em: string
}

const ROLES: Role[] = ['admin', 'personal', 'premium', 'free']
const GRUPOS = ['peito', 'costas', 'quadriceps', 'posterior', 'gluteos', 'panturrilha', 'ombros', 'biceps', 'triceps', 'core', 'cardio', 'mobilidade', 'antebraco'] as const

export function Admin() {
  const { isAdmin, carregando } = useAuth()
  const [usuarios, setUsuarios] = useState<UsuarioAdmin[]>([])
  const [sugestoes, setSugestoes] = useState<ExercicioSugestao[]>([])
  const [exercicios, setExercicios] = useState<Exercicio[]>([])
  const [busy, setBusy] = useState<string | null>(null)
  const [novo, setNovo] = useState({ nome: '', grupo_muscular: 'peito', equipamentos: 'peso_corpo,casa', tipo: 'forca' })
  const [editId, setEditId] = useState<number | null>(null)
  const [editNome, setEditNome] = useState('')

  async function carregar() {
    if (!supabase) return
    const [u, s, e] = await Promise.all([
      supabase.rpc('admin_listar_usuarios'),
      supabase.from('exercicio_sugestao').select('*').order('criado_em', { ascending: false }),
      supabase.from('exercicio').select('*').order('id', { ascending: false }).limit(50),
    ])
    if (u.error) toast.error(u.error.message)
    else setUsuarios((u.data as UsuarioAdmin[]) ?? [])
    if (s.error) toast.error(s.error.message)
    else setSugestoes((s.data as ExercicioSugestao[]) ?? [])
    if (e.error) toast.error(e.error.message)
    else setExercicios((e.data as Exercicio[]) ?? [])
  }

  useEffect(() => {
    if (isAdmin) void carregar()
  }, [isAdmin])

  if (carregando) return <div className="flex h-64 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
  if (!isAdmin) return <Navigate to="/dashboard" replace />

  async function mudarRole(userId: string, role: Role) {
    if (!supabase) return
    setBusy(userId)
    const { error } = await supabase.rpc('admin_definir_role', { p_user_id: userId, p_role: role })
    setBusy(null)
    if (error) return toast.error(error.message)
    toast.success('Role atualizada')
    void carregar()
  }

  async function aprovarSugestao(id: string) {
    if (!supabase) return
    setBusy(id)
    const { error } = await supabase.rpc('aprovar_sugestao', { p_sugestao_id: id })
    setBusy(null)
    if (error) return toast.error(error.message)
    toast.success('Sugestão aprovada e exercício criado')
    void carregar()
  }

  async function rejeitarSugestao(id: string) {
    if (!supabase) return
    setBusy(id)
    const { error } = await supabase.from('exercicio_sugestao').update({ status: 'rejeitado', revisado_em: new Date().toISOString() }).eq('id', id)
    setBusy(null)
    if (error) return toast.error(error.message)
    toast.success('Sugestão rejeitada')
    void carregar()
  }

  async function adicionarExercicio() {
    if (!supabase) return
    const nome = novo.nome.trim()
    if (!nome) return toast.error('Informe o nome do exercício')
    setBusy('novo')
    const { data: maxRow } = await supabase.from('exercicio').select('id').order('id', { ascending: false }).limit(1).maybeSingle()
    const nextId = ((maxRow?.id as number | undefined) ?? 0) + 1
    const equipamentos = novo.equipamentos.split(',').map((s) => s.trim()).filter(Boolean)
    const { error } = await supabase.from('exercicio').insert({
      id: nextId,
      nome,
      grupo_muscular: novo.grupo_muscular,
      tipo: novo.tipo,
      equipamentos,
    })
    setBusy(null)
    if (error) return toast.error(error.message)
    toast.success(`Exercício #${nextId} criado`)
    setNovo({ nome: '', grupo_muscular: 'peito', equipamentos: 'peso_corpo,casa', tipo: 'forca' })
    void carregar()
  }

  async function salvarEdicao(ex: Exercicio) {
    if (!supabase) return
    setBusy(`ex-${ex.id}`)
    const { error } = await supabase.from('exercicio').update({ nome: editNome.trim() || ex.nome }).eq('id', ex.id)
    setBusy(null)
    if (error) return toast.error(error.message)
    toast.success('Exercício atualizado')
    setEditId(null)
    void carregar()
  }

  async function apagarExercicio(id: number) {
    if (!supabase) return
    if (!confirm(`Apagar exercício #${id}?`)) return
    setBusy(`ex-${id}`)
    const { error } = await supabase.from('exercicio').delete().eq('id', id)
    setBusy(null)
    if (error) return toast.error(error.message)
    toast.success('Exercício apagado')
    void carregar()
  }

  const pendentes = sugestoes.filter((s) => s.status === 'pendente')

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Shield className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold">Área Admin</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Usuários</CardTitle>
          <CardDescription>Gerencie os papéis de acesso.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {usuarios.map((u) => (
            <div key={u.id} className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="truncate font-medium">{u.nome || '(sem nome)'}</p>
                <p className="truncate text-xs text-muted-foreground">{u.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">{u.role}</Badge>
                <select
                  className="h-9 rounded-md border bg-background px-2 text-sm"
                  value={u.role}
                  disabled={busy === u.id}
                  onChange={(e) => void mudarRole(u.id, e.target.value as Role)}
                >
                  {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
            </div>
          ))}
          {usuarios.length === 0 && <p className="text-sm text-muted-foreground">Nenhum usuário encontrado.</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Sugestões pendentes</CardTitle>
          <CardDescription>Aprovar cria o exercício no catálogo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {pendentes.map((s) => (
            <div key={s.id} className="flex flex-col gap-2 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-medium">{s.nome}</p>
                <p className="text-xs text-muted-foreground">{s.grupo_muscular} · {(s.equipamentos ?? []).join(', ') || 'sem equipamento'}{s.descricao ? ` · ${s.descricao}` : ''}</p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" onClick={() => void aprovarSugestao(s.id)} disabled={busy === s.id}>
                  {busy === s.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />} Aprovar
                </Button>
                <Button size="sm" variant="outline" onClick={() => void rejeitarSugestao(s.id)} disabled={busy === s.id}>
                  <X className="h-4 w-4" /> Rejeitar
                </Button>
              </div>
            </div>
          ))}
          {pendentes.length === 0 && <p className="text-sm text-muted-foreground">Nenhuma sugestão pendente.</p>}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Adicionar exercício</CardTitle>
          <CardDescription>Insere direto no catálogo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="ex-nome">Nome</Label>
              <Input id="ex-nome" value={novo.nome} onChange={(e) => setNovo((n) => ({ ...n, nome: e.target.value }))} placeholder="Ex.: Agachamento sumô" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ex-grupo">Grupo muscular</Label>
              <select id="ex-grupo" className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={novo.grupo_muscular} onChange={(e) => setNovo((n) => ({ ...n, grupo_muscular: e.target.value }))}>
                {GRUPOS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ex-eq">Equipamentos (vírgula)</Label>
              <Input id="ex-eq" value={novo.equipamentos} onChange={(e) => setNovo((n) => ({ ...n, equipamentos: e.target.value }))} placeholder="peso_corpo,casa,halteres" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ex-tipo">Tipo</Label>
              <select id="ex-tipo" className="h-10 w-full rounded-md border bg-background px-3 text-sm" value={novo.tipo} onChange={(e) => setNovo((n) => ({ ...n, tipo: e.target.value }))}>
                {['forca','mobilidade','estabilidade','aquecimento'].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>
          <Button onClick={() => void adicionarExercicio()} disabled={busy === 'novo'}>
            {busy === 'novo' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Adicionar
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Exercícios (últimos 50)</CardTitle>
          <CardDescription>Editar nome ou apagar.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {exercicios.map((ex) => (
            <div key={ex.id} className="flex items-center gap-2 rounded-lg border p-2">
              <span className="w-14 shrink-0 text-xs text-muted-foreground">#{ex.id}</span>
              {editId === ex.id ? (
                <Input value={editNome} onChange={(e) => setEditNome(e.target.value)} className="h-8" />
              ) : (
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{ex.nome}</p>
                  <p className="truncate text-xs text-muted-foreground">{ex.grupo_muscular} · {ex.tipo}</p>
                </div>
              )}
              {editId === ex.id ? (
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => void salvarEdicao(ex)} disabled={busy === `ex-${ex.id}`}>
                  <Check className="h-4 w-4" />
                </Button>
              ) : (
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => { setEditId(ex.id); setEditNome(ex.nome) }}>
                  <Pencil className="h-4 w-4" />
                </Button>
              )}
              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => void apagarExercicio(ex.id)} disabled={busy === `ex-${ex.id}`}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
