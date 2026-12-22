# Leitura da Bíblia

App de check de leitura da Bíblia: acompanhe os livros do Antigo e do Novo Testamento, marque os capítulos lidos e veja seu progresso, suas medalhas e a leitura dos seus amigos — tudo salvo na sua conta e sincronizado entre aparelhos.

**No ar:** https://bible-reading-gold.vercel.app/

## O que já funciona (v1.0.0)

- **Check de leitura** — livros do Antigo e do Novo Testamento em português, com estado visual de concluído/em andamento e marcação de capítulos lidos
- **Conta** — e-mail e senha (com confirmação de e-mail) ou login com Google; progresso salvo no banco e sincronizado entre aparelhos
- **Estatísticas** — % da Bíblia lida, capítulos por testamento, livros concluídos e sequência de dias seguidos
- **Medalhas** — 24 medalhas por livros e conjuntos concluídos, com detalhe em modal e aviso ao desbloquear uma nova
- **Amigos** — código de amigo estilo ID (ex.: `#E7C21`) gerado automaticamente; adicionar pelo código, aceitar/recusar pedidos e acompanhar % , capítulos, livros e medalhas de cada amigo
- **Perfil e personalização** — foto, código de amigo com copiar, cor de destaque do app (índigo, verde, âmbar ou rosa) e modo escuro
- **Sobre** — informações do app, página de privacidade e doação via Pix para apoiar o desenvolvimento

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Tailwind CSS + componentes shadcn/Radix e ícones HugeIcons
- [Supabase](https://supabase.com) para autenticação e banco de dados, com Row Level Security:
  - `reading_progress` — uma linha por capítulo lido
  - `profiles` — nome, foto e código de amigo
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
