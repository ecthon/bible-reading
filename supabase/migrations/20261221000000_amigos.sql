-- Fase Amigos: perfis publicos com tag estilo Discord + amizades
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique
    check (username ~ '^[a-z0-9_.]{2,32}$'),
  display_name text,
  avatar_url text,
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
create policy "perfis visiveis para logados"
  on public.profiles for select to authenticated using (true);
create policy "cria o proprio perfil"
  on public.profiles for insert to authenticated
  with check (auth.uid() = id);
create policy "edita o proprio perfil"
  on public.profiles for update to authenticated
  using (auth.uid() = id) with check (auth.uid() = id);

create table if not exists public.friendships (
  requester_id uuid not null references auth.users (id) on delete cascade,
  addressee_id uuid not null references auth.users (id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','accepted')),
  created_at timestamptz not null default now(),
  primary key (requester_id, addressee_id),
  check (requester_id <> addressee_id)
);
alter table public.friendships enable row level security;
create policy "ve as proprias amizades"
  on public.friendships for select to authenticated
  using (auth.uid() in (requester_id, addressee_id));
create policy "envia pedido"
  on public.friendships for insert to authenticated
  with check (auth.uid() = requester_id and status = 'pending');
create policy "aceita pedido recebido"
  on public.friendships for update to authenticated
  using (auth.uid() = addressee_id) with check (status = 'accepted');
create policy "remove amizade ou cancela pedido"
  on public.friendships for delete to authenticated
  using (auth.uid() in (requester_id, addressee_id));
