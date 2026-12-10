-- =====================================================================
--  TIP — Suivi des matchs par terrain (accès organisateur)
--  Supabase › SQL Editor › New query › coller tout le fichier › Run.
--  Le script peut être relancé sans risque.
-- =====================================================================

-- État de chaque match lancé depuis les gymnases : « en_cours » ou « termine »
-- (cle = genre|tour|poule|match, ou genre|fin|numéro). Aucune donnée personnelle : lecture publique.
create table if not exists tip_terrain_etat (
  cle   text primary key,
  etat  text not null check (etat in ('en_cours','termine')),
  maj   timestamptz not null default now()
);
alter table tip_terrain_etat enable row level security;
drop policy if exists "lecture publique" on tip_terrain_etat;
create policy "lecture publique" on tip_terrain_etat for select to anon using (true);
grant select on tip_terrain_etat to anon;

-- Mot de passe « organisateur » (gymnases) : à changer dans Admin › Site
insert into private_config (key, value) values ('tip_orga_password', 'A-CHANGER-' || substr(md5(random()::text), 1, 8))
on conflict (key) do nothing;

-- Accès organisateur : mot de passe organisateur, ou n'importe quel accès admin du TIP
create or replace function tip_orga_ok(pwd text) returns boolean
language plpgsql security definer set search_path = public as $$
declare r text;
begin
  if coalesce(pwd, '') = '' then return false; end if;
  if check_admin(pwd) then return true; end if;
  if exists (select 1 from private_config where key = 'tip_orga_password' and value = pwd) then return true; end if;
  begin
    execute 'select admin_role($1)' into r using pwd;
  exception when undefined_function then r := null;
  end;
  return coalesce(r, '') <> '';
end $$;
grant execute on function tip_orga_ok(text) to anon;

-- Lancer / terminer / remettre à venir un match (etat = null pour effacer)
create or replace function tip_set_etat(pwd text, k text, e text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not tip_orga_ok(pwd) then raise exception 'Accès refusé'; end if;
  if e is null or e = '' then delete from tip_terrain_etat where cle = k;
  else
    insert into tip_terrain_etat (cle, etat, maj) values (left(k, 40), e, now())
    on conflict (cle) do update set etat = excluded.etat, maj = now();
  end if;
end $$;
grant execute on function tip_set_etat(text, text, text) to anon;

-- Remise à zéro de tous les états (accès complet uniquement), avant le tournoi
create or replace function tip_reset_etats(pwd text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not check_admin(pwd) then raise exception 'Accès refusé'; end if;
  delete from tip_terrain_etat where true;
end $$;
grant execute on function tip_reset_etats(text) to anon;

-- Changer le mot de passe organisateur (accès complet uniquement)
create or replace function tip_set_orga_pwd(pwd text, nouveau text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not check_admin(pwd) then raise exception 'Accès refusé'; end if;
  if length(coalesce(nouveau, '')) < 6 then raise exception 'Mot de passe trop court (6 caractères minimum)'; end if;
  insert into private_config (key, value) values ('tip_orga_password', nouveau)
  on conflict (key) do update set value = excluded.value;
end $$;
grant execute on function tip_set_orga_pwd(text, text) to anon;

-- Changer un match de terrain depuis l'accès organisateur (ou admin).
-- d = { "t": numéro du terrain, "avant": clé du match devant lequel le placer ou null } ; d = null : remettre à sa place.
create or replace function tip_set_deplacement(pwd text, sess text, k text, d jsonb)
returns jsonb language plpgsql security definer set search_path = public as $$
declare cur jsonb;
begin
  if not tip_orga_ok(pwd) then raise exception 'Accès refusé'; end if;
  cur := coalesce((select value from site_settings where key = 'deplacements'), '{}'::jsonb);
  if jsonb_typeof(cur) <> 'object' then cur := '{}'::jsonb; end if;
  if d is null or d = 'null'::jsonb then
    cur := jsonb_set(cur, array[sess], coalesce(cur->sess, '{}'::jsonb) - k);
  else
    cur := jsonb_set(cur, array[sess], coalesce(cur->sess, '{}'::jsonb) || jsonb_build_object(k, d));
  end if;
  insert into site_settings (key, value, updated_at) values ('deplacements', cur, now())
  on conflict (key) do update set value = excluded.value, updated_at = now();
  return cur;
end $$;
grant execute on function tip_set_deplacement(text, text, text, jsonb) to anon;
