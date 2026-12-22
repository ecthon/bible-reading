-- Ciclos de leitura: terminar a Biblia e comecar de novo sem apagar nada.
alter table public.profiles
  add column if not exists current_cycle integer not null default 1
  check (current_cycle >= 1);

alter table public.reading_progress
  add column if not exists cycle integer not null default 1
  check (cycle >= 1);

alter table public.reading_progress
  drop constraint if exists reading_progress_pkey;
alter table public.reading_progress
  add primary key (user_id, cycle, book, chapter);

-- Amigos veem so o ciclo atual.
create or replace function public.friend_progress(friend_id uuid)
returns table (book text, chapter integer)
language sql
security definer
set search_path = public
as $$
  select rp.book, rp.chapter
  from public.reading_progress rp
  join public.profiles p on p.id = rp.user_id
  where rp.user_id = friend_id
    and rp.cycle = p.current_cycle
    and exists (
      select 1 from public.friendships f
      where f.status = 'accepted'
        and ((f.requester_id = auth.uid() and f.addressee_id = friend_id)
          or (f.addressee_id = auth.uid() and f.requester_id = friend_id))
    );
$$;
grant execute on function public.friend_progress(uuid) to authenticated;
