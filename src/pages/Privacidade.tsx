import { ArrowLeft, Shield } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function Privacidade() {
  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto w-full max-w-3xl space-y-4">
        <Button variant="ghost" asChild className="-ml-2">
          <Link to="/login"><ArrowLeft className="h-4 w-4" /> Voltar</Link>
        </Button>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle>Política de Privacidade</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">Versão 1.0 · Última atualização: 15/04/2026</p>
          </CardHeader>
          <CardContent className="space-y-5 text-sm leading-6 text-muted-foreground">
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">1. Dados coletados</h2>
              <p>Coletamos os dados que você fornece ao usar o Treina+: nome, e-mail, data de nascimento, sexo, altura, peso, medidas corporais (circunferências e dobras), dados de treino (preferências, sessões, execuções, cargas), foto de avatar e registros de consentimento (data/versão do aceite).</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">2. Finalidade</h2>
              <p>Usamos seus dados para: criar e autenticar sua conta; gerar e personalizar treinos; calcular indicadores corporais; registrar sua evolução; exibir seu perfil; e cumprir obrigações legais/de segurança.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">3. Base legal (LGPD)</h2>
              <p>Tratamos dados com base na execução do serviço (art. 7º, V, LGPD) e no seu consentimento quando aplicável (art. 7º, I), especialmente para dados relacionados à saúde/condição física informados por você. Você pode revogar o consentimento, ciente de que isso pode limitar o uso do serviço.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">4. Compartilhamento e operadores</h2>
              <p>Não vendemos seus dados. Utilizamos provedores para operar o serviço: <strong>Supabase</strong> (autenticação, banco de dados e armazenamento) e <strong>Vercel</strong> (hospedagem do aplicativo). Esses provedores tratam dados conforme seus próprios termos e medidas de segurança.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">5. Direitos do titular</h2>
              <p>Nos termos da LGPD, você pode solicitar: confirmação de tratamento, acesso, correção, anonimização/eliminação de dados desnecessários, portabilidade (quando aplicável), informação sobre compartilhamento e exclusão dos dados, observadas as hipóteses legais de retenção. Para exercer seus direitos, use o contato abaixo.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">6. Cookies e armazenamento local</h2>
              <p>Usamos armazenamento local do navegador (localStorage/sessionStorage) para manter sua sessão de acesso ao portão, preferências locais e rascunhos. O Supabase Auth pode usar tokens de sessão no navegador para autenticação. Não usamos cookies de publicidade.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">7. Segurança e retenção</h2>
              <p>Adotamos controles de acesso por autenticação e Row Level Security (RLS), de modo que cada usuário só acessa seus próprios dados. Mantemos os dados enquanto sua conta estiver ativa ou enquanto necessário para as finalidades informadas e obrigações legais.</p>
            </section>
            <section className="space-y-2">
              <h2 className="text-base font-semibold text-foreground">8. Contato</h2>
              <p>Para solicitações sobre privacidade e dados pessoais, entre em contato pelo canal de suporte do Treina+ informado no aplicativo/repositório oficial.</p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
