import { AlertTriangle, ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function AvisoSaude() {
  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto w-full max-w-3xl space-y-4">
        <Button variant="ghost" asChild className="-ml-2">
          <Link to="/login"><ArrowLeft className="h-4 w-4" /> Voltar</Link>
        </Button>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              <CardTitle>Aviso de Saúde</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">Versão 1.0 · Última atualização: 15/04/2026</p>
          </CardHeader>
          <CardContent className="space-y-5 text-sm leading-6 text-muted-foreground">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">1. Não substitui orientação profissional</h2>
              <p>O Treina+ fornece sugestões de treino e organização de rotina com base nas informações que você informa. O aplicativo <strong>não substitui</strong> avaliação médica, fisioterapêutica ou acompanhamento de profissional de educação física.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">2. Treine por sua conta e risco</h2>
              <p>Ao realizar os exercícios, você assume a responsabilidade pela execução, carga, ambiente e condições de segurança. Adapte os movimentos ao seu nível e use equipamentos em boas condições.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">3. Dor e sinais de alerta</h2>
              <p><strong>Pare imediatamente</strong> se sentir dor, tontura, falta de ar desproporcional, mal-estar, dormência ou qualquer sinal incomum. Procure atendimento profissional quando necessário.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">4. Consulte um profissional</h2>
              <p>Consulte um médico antes de iniciar um programa de exercícios, principalmente se você estiver sedentário, tiver lesões, dor crônica, condição cardiovascular, metabólica, respiratória ou qualquer outra condição de saúde relevante.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">5. Menores e grupos de atenção</h2>
              <p>O uso por menores de 18 anos deve ocorrer com orientação/responsabilidade de um responsável legal. Gestantes, puérperas e pessoas com condições de saúde específicas devem consultar médico antes de usar o app ou realizar os treinos.</p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
