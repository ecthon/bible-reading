-- Estilo do avatar padrao (rostinho estilo Notion) escolhido pela pessoa.
alter table public.profiles
  add column if not exists avatar_style text not null default 'neutro'
  check (avatar_style in ('masculino', 'feminino', 'neutro'));
