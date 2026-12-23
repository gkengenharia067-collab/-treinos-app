import { HelpCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { SupportLinks } from '@/components/SupportButton'

const FAQ = [
  {
    p: 'Como trocar um exerc?cio do treino?',
    r: 'Abra o treino do dia, localize o exerc?cio e use a op??o de troca/substitui??o. O app sugere alternativas do mesmo grupo muscular, respeitando seus equipamentos e restri??es.',
  },
  {
    p: 'Como registrar minhas medidas?',
    r: 'V? em Perfil/Medidas (ou use o atalho de nova medida) e preencha os campos dispon?veis. Voc? n?o precisa preencher tudo ? s? o que tiver.',
  },
  {
    p: 'Como funciona a balan?a de bioimped?ncia?',
    r: 'Na tela de medidas, voc? pode informar os dados da sua balan?a (gordura %, massa magra, ?gua, massa ?ssea). O app mostra esses valores junto com os c?lculos por fita/dobras para compara??o.',
  },
  {
    p: 'Como funciona a progress?o de carga?',
    r: 'O app usa o m?todo definido pelo seu n?vel (linear, double progression ou RPE). Ao registrar suas s?ries, ele sugere a pr?xima carga/repeti??o quando voc? atingir a meta.',
  },
  {
    p: 'Esqueci minha senha. E agora?',
    r: 'Na tela de login, clique em "Esqueci minha senha", informe seu e-mail e use o link recebido para definir uma nova senha.',
  },
  {
    p: 'Como apagar minha conta ou exportar meus dados?',
    r: 'Em Perfil ? Privacidade e dados, voc? pode baixar um JSON com seus dados ou apagar sua conta (com confirma??o).',
  },
]

export function Ajuda() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold"><HelpCircle className="h-6 w-6 text-primary" /> Ajuda / FAQ</h1>
        <p className="text-sm text-muted-foreground">Respostas r?pidas para as d?vidas mais comuns.</p>
      </div>

      <div className="space-y-3">
        {FAQ.map((item) => (
          <Card key={item.p}>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">{item.p}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{item.r}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Ainda precisa de ajuda?</CardTitle>
        </CardHeader>
        <CardContent>
          <SupportLinks />
        </CardContent>
      </Card>
    </div>
  )
}
