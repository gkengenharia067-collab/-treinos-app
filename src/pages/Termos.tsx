import { ArrowLeft, FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function Termos() {
  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto w-full max-w-3xl space-y-4">
        <Button variant="ghost" asChild className="-ml-2">
          <Link to="/login"><ArrowLeft className="h-4 w-4" /> Voltar</Link>
        </Button>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <CardTitle>Termos de Uso</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">Versão 1.0 · Última atualização: 15/04/2026</p>
          </CardHeader>
          <CardContent className="space-y-5 text-sm leading-6 text-muted-foreground">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">1. Sobre o serviço</h2>
              <p>O Treina+ é um aplicativo web para organização de treinos personalizados, registro de medidas e acompanhamento de evolução física. O serviço é fornecido como ferramenta de apoio ao treinamento.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">2. Conta do usuário</h2>
              <p>Você é responsável por manter a confidencialidade do seu acesso (e-mail e senha) e pelas atividades realizadas na sua conta. Forneça informações verdadeiras e mantenha seus dados atualizados.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">3. Uso aceitável</h2>
              <p>Você concorda em usar o Treina+ apenas para fins lícitos e pessoais. É proibido tentar acessar dados de outros usuários, explorar falhas, automatizar acessos de forma abusiva ou usar o serviço para fins ilegais.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">4. Propriedade intelectual</h2>
              <p>O catálogo de exercícios, a estrutura do aplicativo, textos e elementos visuais do Treina+ são protegidos por direitos de propriedade intelectual. Você não pode copiar, revender ou redistribuir o conteúdo do serviço sem autorização.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">5. Limitação de responsabilidade</h2>
              <p>O Treina+ é fornecido "como está". Empregamos esforços razoáveis para manter o serviço disponível e correto, mas não garantimos ausência de erros, interrupções ou adequação a um objetivo específico. O uso das informações e treinos é de sua responsabilidade. Veja também o Aviso de Saúde.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">6. Alterações dos termos</h2>
              <p>Podemos atualizar estes Termos para refletir mudanças no serviço ou na legislação. Quando houver alteração relevante, indicaremos uma nova versão e data de atualização. O uso continuado após a atualização pode exigir novo aceite.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">7. Lei aplicável</h2>
              <p>Estes Termos são regidos pelas leis da República Federativa do Brasil. Eventuais controvérsias serão tratadas no foro aplicável conforme a legislação brasileira, respeitados os direitos do consumidor quando cabíveis.</p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
