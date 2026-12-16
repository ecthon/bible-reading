-- Progresso de leitura: uma linha por capítulo lido, por usuário.
create table if not exists public.reading_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  book text not null check (char_length(book) between 1 and 10),
  chapter integer not null check (chapter between 1 and 150),
  read_at timestamptz not null default now(),
  primary key (user_id, book, chapter)
);

alter table public.reading_progress enable row level security;

-- Cada usuário só enxerga e altera o próprio progresso.
create policy "ler o próprio progresso"
  on public.reading_progress
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "marcar capítulo como lido"
  on public.reading_progress
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "desmarcar capítulo"
  on public.reading_progress
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

grant select, insert, delete on public.reading_progress to authenticated;
