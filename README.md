# Biblo

**Sua jornada pela Bíblia, capítulo a capítulo.**

O Biblo é um app de check de leitura da Bíblia: você marca os capítulos que já leu e acompanha seu progresso livro a livro, com estatísticas, medalhas, amigos e ciclos de leitura — tudo salvo na sua conta e sincronizado entre aparelhos.

**No ar:** https://www.usebiblo.com

O nome vem de *biblion*, "livro" em grego — a raiz da palavra Bíblia.

## O que já funciona

- **Check de leitura** — os 66 livros do Antigo e do Novo Testamento em português, com estado visual de não iniciado, em progresso e concluído, e marcação de capítulos lidos
- **Saudação e subtítulos vivos** — o app cumprimenta pelo seu primeiro nome conforme o horário e mostra sua sequência, medalhas e amigos no cabeçalho de cada tela
- **Conta** — e-mail e senha (com confirmação de e-mail) ou login com Google; progresso salvo no banco e sincronizado entre aparelhos
- **Estatísticas** — % da Bíblia lida, capítulos por testamento, livros concluídos e sequência de dias seguidos de leitura
- **Medalhas** — 24 medalhas por livros e conjuntos concluídos, com detalhe em modal e aviso ao desbloquear uma nova
- **Amigos** — código de amigo estilo ID (ex.: `#E7C21`) gerado automaticamente; adicionar pelo código, aceitar/recusar pedidos e acompanhar %, capítulos, livros e medalhas de cada amigo
- **Ciclos de leitura** — ao fechar 100%, comemoração e a opção de começar um novo ciclo com a grade limpa, sem perder o histórico: suas jornadas anteriores ficam registradas no perfil e as medalhas podem ser reconquistadas
- **PWA instalável e offline** — instale na tela inicial do celular (iOS e Android) sem loja de aplicativos; marque capítulos sem internet e tudo sincroniza quando a conexão voltar
- **Perfil e personalização** — foto, código de amigo com copiar, cor de destaque do app (índigo, verde, âmbar ou rosa) e tema automático, claro ou escuro
- **Sobre** — informações do app, página de privacidade e doação via Pix para apoiar o desenvolvimento

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Tailwind CSS + componentes shadcn/Radix e ícones HugeIcons
- [Supabase](https://supabase.com) para autenticação e banco de dados, com Row Level Security:
  - `reading_progress` — uma linha por capítulo lido, por ciclo de leitura
  - `profiles` — nome, foto, código de amigo e ciclo atual
  - `friendships` — pedidos e amizades; o progresso de um amigo só é visível com amizade aceita
- Deploy na [Vercel](https://vercel.com)

O front-end e a integração com o Supabase vivem no mesmo projeto Next.js — não há um servidor de backend separado para manter. As medalhas são calculadas na hora a partir dos capítulos marcados, sem tabela própria.

## Rodando localmente

Pré-requisitos: Node.js e um projeto no Supabase com as migrations de `supabase/migrations/` aplicadas.

```bash
npm install
```

Crie um arquivo `.env.local` na raiz do projeto:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sua-chave-publicavel
NEXT_PUBLIC_PIX_KEY=sua-chave-pix-aleatoria # opcional, bloco de doação no Sobre
```

Depois:

```bash
npm run dev
```

Abra http://localhost:3000 no navegador.

## Deploy

O deploy é feito na Vercel a partir deste repositório. As mesmas variáveis de ambiente precisam estar cadastradas no ambiente Production da Vercel, e qualquer alteração nelas exige um novo deploy para entrar no site publicado.

No Supabase, configure a Site URL e as Redirect URLs de autenticação para o domínio publicado, para que o link de confirmação de conta nova e o retorno do login com Google voltem para o site (e não para `localhost`).

## Feedback

Achou um bug ou tem uma ideia? Abra uma [issue](https://github.com/ecthon/biblo-pwa/issues) — feedback é muito bem-vindo.
