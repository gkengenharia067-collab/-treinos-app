import { Check, Clock, Crown } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const PLANOS = [
  {
    nome: 'Free',
    preco: 'R$ 0',
    destaque: false,
    itens: ['Treinos personalizados', 'Registro de medidas e evolução', 'Histórico de execução', 'Exportação dos seus dados'],
  },
  {
    nome: 'Premium',
    preco: 'Em breve',
    destaque: true,
    itens: ['Tudo do Free', 'Recursos premium (a definir)', 'Suporte prioritário (a definir)', 'Novidades primeiro'],
  },
] as const

export function Planos() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Planos</h1>
        <p className="text-sm text-muted-foreground">Escolha o plano ideal. Nesta fase, todos os recursos estão liberados.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {PLANOS.map((p) => (
          <Card key={p.nome} className={p.destaque ? 'border-primary/40' : undefined}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  {p.destaque ? <Crown className="h-5 w-5 text-primary" /> : null}
                  {p.nome}
                </CardTitle>
                {p.destaque ? <Badge>Em breve</Badge> : <Badge variant="secondary">Atual</Badge>}
              </div>
              <CardDescription className="text-2xl font-semibold text-foreground">{p.preco}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2 text-sm">
                {p.itens.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Button className="w-full" disabled variant={p.destaque ? 'default' : 'outline'}>
                <Clock className="h-4 w-4" /> Em breve
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        Pagamentos não estão ativos. Quando habilitados, a assinatura será processada por um provedor externo e confirmada via webhook.
      </p>
    </div>
  )
}
