# Leitura da Bíblia

App de plano de leitura da Bíblia: acompanhe os livros do Antigo e do Novo Testamento e marque os capítulos lidos, com o progresso salvo na sua conta e sincronizado entre aparelhos.

**No ar:** https://bible-reading-gold.vercel.app/

## O que já funciona (v0.1.0)

- Lista dos livros do Antigo e do Novo Testamento, em português, com o número de capítulos de cada um
- Marcação de capítulos lidos, livro a livro
- Conta com e-mail e senha, com confirmação de e-mail ao criar a conta
- Progresso salvo no banco e sincronizado entre aparelhos — marcou no celular, aparece no computador
- Menu de perfil com avatar do usuário

## Stack

- [Next.js](https://nextjs.org) (App Router) + React + TypeScript
- Tailwind CSS + componentes shadcn/Radix
- [Supabase](https://supabase.com) para autenticação e banco de dados (tabela `reading_progress`, uma linha por capítulo lido, com Row Level Security)
- Deploy na [Vercel](https://vercel.com)

O front-end e a integração com o Supabase vivem no mesmo projeto Next.js — não há um servidor de backend separado para manter.

## Rodando localmente

Pré-requisitos: Node.js 26 LTS e um projeto no Supabase com a tabela `reading_progress` criada.

```bash
npm install
```

Crie um arquivo `.env.local` na raiz do projeto:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sua-chave-publicavel
```

Depois:

```bash
npm run dev
```

Abra http://localhost:3000 no navegador.

## Deploy

O deploy é feito na Vercel a partir deste repositório. As mesmas variáveis de ambiente (`NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`) precisam estar cadastradas no ambiente Production da Vercel, e qualquer alteração nelas exige um novo deploy para entrar no site publicado.

No Supabase, configure a Site URL e as Redirect URLs de autenticação para o domínio publicado, para que o link de confirmação de conta nova volte para o site (e não para `localhost`).

## Próximos passos

- Login com Google
- Estatísticas de leitura
