-- Codigo de amigo estilo ID: #E7C21, gerado automaticamente.
alter table public.profiles
  add column if not exists friend_code text
  check (friend_code ~ '^[A-Z0-9]{5}$');
create unique index if not exists profiles_friend_code_key
  on public.profiles (friend_code) where friend_code is not null;
