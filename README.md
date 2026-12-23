# Treina+ · App de treinos personalizados

Dashboard web de treinos personalizados com backend Supabase (Postgres + Auth + Storage + Row Level Security). Multi-tenant desde o dia 1: cada usuário só acessa os próprios dados via policies `auth.uid() = usuario_id`.

## Stack

- **Frontend:** React 19 + Vite + TypeScript + Tailwind CSS v4 + componentes no estilo shadcn/ui + Recharts
- **Backend:** Supabase (Postgres, Auth, Storage, RLS)
- **Deploy:** Vercel

## Estrutura

```
supabase/migrations/
  0001_schema.sql        # tabelas, índices, RLS, storage e trigger de novo usuário
  0002_seed.sql          # restrições, catálogo de exercícios e contraindicações
  0003_gerar_treino.sql  # função atômica de geração/regeneração de treino
src/
  lib/         # supabase client, tipos, cálculos corporais, gerador, progressão
  context/     # autenticação
  components/  # UI (shadcn) e layout
  pages/       # telas
```

## Setup do Supabase

1. Crie um projeto em <https://supabase.com>.
2. Em **SQL Editor**, execute na ordem o conteúdo de:
   - `supabase/migrations/0001_schema.sql`
   - `supabase/migrations/0002_seed.sql`
   - `supabase/migrations/0003_gerar_treino.sql`
   - `supabase/migrations/0004_permissoes_storage.sql` (idempotente)
   - `supabase/migrations/0005_divisao_por_dias_e_cardio.sql` (idempotente)
   - `supabase/migrations/0006_fix_validacao_divisao.sql` (idempotente)
   - `supabase/migrations/0007_sessao_exercicio_ativo.sql` (idempotente)
   - `supabase/migrations/0008_mais_exercicios_casa.sql` (idempotente)
   - `supabase/migrations/0009_balanca_inteligente.sql` (idempotente)
   - `supabase/migrations/0010_imagens_exercicios.sql` (idempotente)
   - `supabase/migrations/0011_mais_exercicios_por_grupo.sql` (idempotente)
   - `supabase/migrations/0012_termos.sql` (idempotente)
   - `supabase/migrations/0013_roles_admin.sql` (idempotente)
   - `supabase/migrations/0014_apagar_conta.sql` (idempotente)
   - `supabase/migrations/0015_pagamentos_prep.sql` (idempotente, preparação pagamentos)

   (ou use o CLI: `supabase db push` com os arquivos em `supabase/migrations`)

   > **Importante:** o Supabase não concede mais privilégios automaticamente a
   > `anon`/`authenticated` para objetos criados via SQL. Sem os `GRANT` do
   > `0004`, o PostgREST responde `permission denied for table ...`. O `0004`
   > pode ser reexecutado sem efeitos colaterais.
   >
   > Se a criação do bucket `avatares` via SQL falhar (linha de aviso no SQL
   > Editor), crie-o manualmente em **Storage → New bucket**: nome `avatares`,
   > **Public bucket = ON**.
3. Em **Authentication → Providers → Email**, defina o que preferir. Com confirmação de e-mail ligada, o usuário confirma o link e depois faz login para concluir o wizard (os dados ficam salvos no navegador).
4. Copie a URL do projeto e a `anon key` (Project Settings → API) para o `.env`:

```
VITE_SUPABASE_URL=https://SEU_PROJETO.supabase.co
VITE_SUPABASE_ANON_KEY=SUA_ANON_KEY
VITE_APP_ACCESS_PASSWORD=SUA_SENHA_DE_ACESSO
VITE_TURNSTILE_SITEKEY=SUA_SITE_KEY_TURNSTILE
```

> O bucket `avatares` e suas policies são criados na migration `0001`.
>
> `VITE_APP_ACCESS_PASSWORD` habilita o portão de acesso inicial (tela de senha).
> Se ficar em branco, o portão é desativado. É apenas uma barreira de entrada —
> a proteção real dos dados continua sendo o Supabase Auth + RLS.

## Rodando localmente

```bash
npm install
cp .env.example .env   # preencha com suas credenciais
npm run dev
```

Build de produção: `npm run build` · Lint: `npm run lint`.

## Deploy na Vercel

1. Importe o repositório na Vercel (framework **Vite**).
2. Defina as variáveis `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_APP_ACCESS_PASSWORD` e `VITE_TURNSTILE_SITEKEY` em **Settings → Environment Variables**.
3. Build command `npm run build`, output `dist`.

## Páginas legais (LGPD)

Rotas públicas no app:

- `/termos` — Termos de Uso (versão 1.0)
- `/privacidade` — Política de Privacidade (versão 1.0)
- `/aviso-saude` — Aviso de Saúde (versão 1.0)

O aceite (data/hora + versão) é registrado no cadastro (`usuario.termos_aceitos_em`, `usuario.versao_termos`, `usuario.privacidade_aceita_em`).

## Suporte / Ajuda

- Página `/ajuda` com FAQ.
- Botão flutuante de suporte (WhatsApp) e links de suporte em **Perfil**.
- Configuração por env (Vercel / `.env`): `VITE_SUPORTE_EMAIL` e `VITE_SUPORTE_WHATSAPP` (somente dígitos com DDI, ex.: `5511999999999`).

## Anti-bot (Cloudflare Turnstile)

- Integração no **Login** e **Cadastro** via `VITE_TURNSTILE_SITEKEY` (widget Cloudflare Turnstile).
- Se `VITE_TURNSTILE_SITEKEY` não estiver definida, o widget não aparece e o fluxo **não trava** (padrão do `AccessGate`, bom para dev local).
- **Configuração:**
  1. Crie uma conta em <https://dash.cloudflare.com/> → **Turnstile** → “Add widget”.
  2. Domínios: `treinos-app-eight.vercel.app` (e `localhost` para dev).
  3. Copie a **Site Key** para `VITE_TURNSTILE_SITEKEY` (no `.env` local e nas Environment Variables da Vercel).
  4. Guarde a **Secret Key** apenas no backend (nunca no frontend/Git).
- **Limitação:** a validação atual é de frontend (token presente). A validação completa/segura deve ser feita no backend (ex.: Supabase Edge Function) verificando o token com a Secret Key antes de aceitar cadastro/login.

## Planos / Pagamentos (preparação)

- Página `/planos` criada (estrutura com Free/Premium e botão "Assinar" desabilitado / "Em breve"). **Sem integração de gateway nesta fase.**
- Tabela `public.assinatura` criada (preparação) com RLS de leitura apenas pelo próprio usuário; escrita prevista para backend/webhook com service role.
- **Gateway pretendido (a definir):** AbacatePay (Pix/cartão no Brasil) ou Stripe (cartão internacional). Decisão final na fase de monetização.
- **Fluxo futuro (resumo):** usuário clica "Assinar" → backend cria checkout no gateway → gateway confirma via webhook → backend atualiza `assinatura` e `usuario.role/plano` → app libera recursos premium. Até lá, nenhum recurso é bloqueado.

## Privacidade e dados (LGPD)

- Em **Perfil → Privacidade e dados**, o usuário pode **exportar** seus dados (JSON) e **apagar** a conta.
- A exclusão remove os dados do app no banco (`execucao`, `medida`, `dobra_cutanea`, `sessao_exercicio`, `sessao_treino`, `treino`, `preferencia_treino`, `exercicio_sugestao`, `usuario`) via RPC `apagar_minha_conta()`.
- **Limitação:** sem chave `service_role` no backend, a RPC não remove o usuário do **Supabase Auth** (`auth.users`). O app faz sign-out e os dados pessoais ficam apagados; para exclusão completa do registro de autenticação, usar o painel do Supabase ou uma função server-side com service role.

## Redefinição de senha (Supabase Auth)

No painel do Supabase (**Authentication → URL Configuration**), configure:

- **Site URL:** `https://treinos-app-eight.vercel.app`
- **Redirect URLs:** inclua `https://treinos-app-eight.vercel.app/**` (e `http://localhost:5173/**` para desenvolvimento)

O fluxo do app usa `/redefinir-senha` como destino do link (`redirectTo = window.location.origin + '/redefinir-senha'`).

## Regras implementadas (Fase 1 / MVP)

- **Cadastro wizard multi-step:** dados pessoais → medidas → objetivo → dias → nível → equipamentos → restrições.
- **Divisão automática por dias** (tabela `SPLIT_POR_DIAS` em `constants.ts`): 1=Full Body · 2=Superiores/Inferiores · 3=ABC · 4=ABCD · 5=ABCDE (costas+bíceps / posterior / peito+tríceps / quadríceps / braços+ombro) · 6=ABCDEF (+ abdômen+cardio) · 7=ABCDEFG (+ recuperação ativa, só mobilidade/cardio leve). `treino.divisao` guarda o resultado calculado.
- **Parâmetros por objetivo:** séries, reps e descanso conforme a tabela de hipertrofia/definição/força/resistência.
- **Aquecimento fixo (5–8 min):** mobilidade + estabilidade + ativação específica do grupo do dia (sem imagens de terceiros).
- **Filtro de contraindicação:** exercícios marcados como `evitar` são excluídos; `cautela` entram com aviso.
- **Métodos de progressão:** linear (iniciante), double progression (intermediário) e RPE/autorregulação (avançado), com sugestão de próxima carga na tela de execução.
- **Cálculos:** IMC, %G por US Navy, %G por Pollock 3 dobras (Jackson & Pollock + Siri), massa gorda/magra, RCQ e CMB.
- **Execução ao vivo:** séries, reps, carga, RPE, observações e histórico por exercício.
- **Evolução:** cards de métricas, gráfico de linha, radar de perímetros, tabela de progressão de carga e badges.
- **Troca de exercício:** durante a sessão, o usuário pode substituir um exercício por outra alternativa do mesmo grupo muscular, compatível com seus equipamentos e restrições. A linha antiga é desativada (`sessao_exercicio.ativo = false`), preservando o histórico de execução.
- **Portão de acesso:** tela de senha (`VITE_APP_ACCESS_PASSWORD`) antes do app; liberação por sessão do navegador.

## Sobre o campo `plano`

O campo `usuario.plano` existe desde já (`'pago'` por enquanto, com valores futuros `'basico' | 'premium'`), mas **nenhuma tela ou regra bloqueia acesso com base nele**. A segmentação de recursos por nível de assinatura fica para uma fase futura, decidida depois de observar o uso real dos primeiros usuários.
