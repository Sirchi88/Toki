-- Nachtrag v2.27 (einmal im Supabase SQL Editor ausführen): spart Datenvolumen beim Sync.
-- Toki fragt damit nur den Zeitstempel ab und lädt die Daten nur, wenn sie sich geändert haben.
create or replace function public.toki_stand(p_code text)
returns timestamptz
language sql
security definer
set search_path = ''
as $$
  select s.aktualisiert
  from public.toki_sync s
  where s.code_hash = encode(extensions.digest(p_code, 'sha256'), 'hex');
$$;
revoke all on function public.toki_stand(text) from public;
grant execute on function public.toki_stand(text) to anon, authenticated;
