-- Toki: anonyme Nutzungsstatistik (einmal im Supabase SQL Editor ausführen).
-- Zählt ungefähr, wie viele verschiedene Geräte Toki pro Tag/Woche/Monat öffnen – ohne Cookies, ohne Geräte-ID.
-- Aus IP + Browserkennung + einem Zufallswert, der nur für den laufenden Tag bzw. Monat existiert, wird ein Hash gebildet.
-- Die IP selbst wird nie gespeichert; alte Zufallswerte werden gelöscht, danach ist keine Zuordnung mehr möglich.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.toki_besuche (
  tag date not null,
  geraet text not null,        -- Tages-Hash
  geraet_monat text not null,  -- Monats-Hash (für „verschiedene Geräte im Monat“)
  version text,
  aufrufe int not null default 1,
  primary key (tag, geraet)
);
alter table public.toki_besuche enable row level security;

create table if not exists public.toki_salz (periode text primary key, salz text not null);
alter table public.toki_salz enable row level security;

create table if not exists public.toki_admin (id int primary key default 1, key_hash text not null);
alter table public.toki_admin enable row level security;
-- bewusst keine Policies: Zugriff nur über die Funktionen unten

create or replace function public.toki_ping(p_version text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  h json := coalesce(nullif(current_setting('request.headers', true), '')::json, '{}'::json);
  ip text := coalesce(h->>'cf-connecting-ip', h->>'x-real-ip', split_part(coalesce(h->>'x-forwarded-for', ''), ',', 1), '');
  ua text := coalesce(h->>'user-agent', '');
  d date := (now() at time zone 'Europe/Berlin')::date;
  m text := to_char(d, 'YYYY-MM');
  s_tag text; s_mon text;
begin
  insert into public.toki_salz values (d::text, encode(extensions.gen_random_bytes(16), 'hex')) on conflict do nothing;
  insert into public.toki_salz values (m, encode(extensions.gen_random_bytes(16), 'hex')) on conflict do nothing;
  delete from public.toki_salz where periode <> d::text and periode <> m; -- Vergangenes ist danach nicht mehr zuordenbar
  select salz into s_tag from public.toki_salz where periode = d::text;
  select salz into s_mon from public.toki_salz where periode = m;
  insert into public.toki_besuche (tag, geraet, geraet_monat, version)
  values (d,
          encode(extensions.digest(ip || '|' || ua || '|' || s_tag, 'sha256'), 'hex'),
          encode(extensions.digest(ip || '|' || ua || '|' || s_mon, 'sha256'), 'hex'),
          left(coalesce(p_version, ''), 12))
  on conflict (tag, geraet) do update
    set aufrufe = public.toki_besuche.aufrufe + 1, version = excluded.version;
end;
$$;

create or replace function public.toki_statistik(p_key text)
returns json
language sql
security definer
set search_path = ''
as $$
  with heute as (select (now() at time zone 'Europe/Berlin')::date d)
  select case when exists (select 1 from public.toki_admin a where a.key_hash = encode(extensions.digest(p_key, 'sha256'), 'hex')) then
    json_build_object(
      'heute', (select count(*) from public.toki_besuche b, heute where b.tag = heute.d),
      'aufrufe_heute', (select coalesce(sum(aufrufe), 0) from public.toki_besuche b, heute where b.tag = heute.d),
      'woche', (select count(distinct geraet_monat) from public.toki_besuche b, heute where b.tag > heute.d - 7),
      'monat', (select count(distinct geraet_monat) from public.toki_besuche b, heute where to_char(b.tag, 'YYYY-MM') = to_char(heute.d, 'YYYY-MM')),
      'tage', (select coalesce(json_agg(t order by t.tag), '[]'::json) from (
                 select b.tag, count(*) as geraete, sum(b.aufrufe) as aufrufe
                 from public.toki_besuche b, heute where b.tag > heute.d - 30 group by b.tag) t),
      'versionen', (select coalesce(json_object_agg(v.version, v.n), '{}'::json) from (
                 select b.version, count(*) as n from public.toki_besuche b, heute where b.tag > heute.d - 7 group by b.version) v),
      'sync', (select count(*) from public.toki_sync),
      'sync_aktiv', (select count(*) from public.toki_sync where aktualisiert > now() - interval '7 days')
    )
  else null end;
$$;

revoke all on function public.toki_ping(text) from public;
revoke all on function public.toki_statistik(text) from public;
grant execute on function public.toki_ping(text) to anon, authenticated;
grant execute on function public.toki_statistik(text) to anon, authenticated;

-- Dein persönlicher Statistik-Schlüssel (eigenes Passwort einsetzen und diese Zeile ausführen):
-- insert into public.toki_admin (id, key_hash) values (1, encode(extensions.digest('HIER-DEIN-PASSWORT', 'sha256'), 'hex'))
--   on conflict (id) do update set key_hash = excluded.key_hash;
