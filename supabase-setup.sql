create table if not exists public.user_state (
  user_id uuid not null references auth.users (id) on delete cascade,
  key text not null,
  value jsonb not null,
  primary key (user_id, key)
);

alter table public.user_state enable row level security;

revoke all on table public.user_state from anon;
grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.user_state to authenticated;

drop policy if exists "Users can manage their own Fittimo data" on public.user_state;
create policy "Users can manage their own Fittimo data"
  on public.user_state
  for all
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create or replace function public.save_fittimo_state(p_rows jsonb, p_delete_keys text[])
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Anmeldung erforderlich';
  end if;

  insert into public.user_state (user_id, key, value)
  select auth.uid(), incoming.key, incoming.value
  from pg_catalog.jsonb_to_recordset(p_rows) as incoming(key text, value jsonb)
  on conflict (user_id, key)
  do update set value = excluded.value;

  delete from public.user_state
  where user_id = auth.uid()
    and key = any(coalesce(p_delete_keys, array[]::text[]));
end;
$$;

revoke all on function public.save_fittimo_state(jsonb, text[]) from public, anon;
grant execute on function public.save_fittimo_state(jsonb, text[]) to authenticated;
