-- Progresso de amigo: so devolve se houver amizade aceita entre os dois.
create or replace function public.friend_progress(friend_id uuid)
returns table (book text, chapter integer)
language sql
security definer
set search_path = public
as $$
  select rp.book, rp.chapter
  from public.reading_progress rp
  where rp.user_id = friend_id
    and exists (
      select 1 from public.friendships f
      where f.status = 'accepted'
        and ((f.requester_id = auth.uid() and f.addressee_id = friend_id)
          or (f.addressee_id = auth.uid() and f.requester_id = friend_id))
    );
$$;
grant execute on function public.friend_progress(uuid) to authenticated;
