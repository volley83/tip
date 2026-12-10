-- =====================================================================
--  TIP — Inscriptions des clubs directement sur le site (remplace le Google Form)
--  Supabase › SQL Editor › New query › coller tout le fichier › Run.
--  Le script peut être relancé sans risque (il ne supprime aucune donnée).
-- =====================================================================

-- Une ligne par équipe. Les équipes envoyées ensemble partagent le même « envoi ».
create table if not exists tip_equipes (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  edition       int not null,
  envoi         uuid not null,
  type_equipe   text not null default 'Club',      -- Club · Sélection / regroupement
  club          text not null,
  club_cle      text not null,                     -- nom simplifié, pour reconnaître le club
  ville         text,
  pays          text,
  club_mail     text not null,
  genre         text not null check (genre in ('f','m')),
  numero        int not null default 1,            -- 1re, 2e… équipe du club dans ce tableau
  nb_joueurs    int,
  entraineur    text,
  ent_mail      text,
  ent_tel       text,
  commentaire   text,
  statut        text not null default 'Inscrite' check (statut in ('Inscrite','Liste d''attente','Annulée')),
  paye          boolean not null default false,
  note_admin    text,
  nom_equipe    text                               -- nom affiché dans le tournoi (ex. « Draguignan Var VB II »)
);
create index if not exists tip_equipes_ed on tip_equipes (edition, genre);
-- date de validation du paiement : ordre des équipes validées dans la liste publique
alter table tip_equipes add column if not exists paye_le timestamptz;
update tip_equipes set paye_le = created_at where paye and paye_le is null;
alter table tip_equipes enable row level security;
revoke all on tip_equipes from anon, authenticated;

-- Clé de reconnaissance d'un club : minuscules, sans accents ni ponctuation
create or replace function tip_cle(t text) returns text language sql immutable as $$
  select regexp_replace(lower(translate(coalesce(t,''),
    'ÀÁÂÃÄÅàáâãäåÇçÈÉÊËèéêëÌÍÎÏìíîïÑñÒÓÔÕÖòóôõöÙÚÛÜùúûüÝýÿ',
    'AAAAAAaaaaaaCcEEEEeeeeIIIIiiiiNnOOOOOoooooUUUUuuuuYyy')), '[^a-z0-9]+', '', 'g');
$$;

-- Réglages : nombre de places par tableau et date de fin de la règle « 1 équipe par club »
insert into site_settings (key, value) values
  ('insc_places', '{"f": 40, "m": 40}'),
  ('insc_limite_2e', '"2027-02-15"')
on conflict (key) do nothing;

-- Envoi du formulaire public
create or replace function tip_inscrire(p jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  ed int := (p->>'edition')::int;
  cle text := tip_cle(p->>'club');
  env uuid := gen_random_uuid();
  places jsonb := coalesce((select value from site_settings where key = 'insc_places'), '{"f":40,"m":40}');
  lim date := coalesce((select (value #>> '{}')::date from site_settings where key = 'insc_limite_2e'), date '2027-02-15');
  g text; n int; i int; num int; nb_ins int; st text; res jsonb := '[]'::jsonb;
  t jsonb;
  sel boolean := coalesce(nullif(p->>'type_equipe',''), 'Club') <> 'Club';
  cand candidatures;
begin
  if ed is null or length(trim(coalesce(p->>'club',''))) < 2 or cle = ''
     or coalesce(p->>'club_mail','') !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Formulaire incomplet';
  end if;
  if coalesce((select value #>> '{}' from site_settings where key = 'inscriptions_clubs'), 'auto') = 'fermees' then
    raise exception 'INSCRIPTIONS_FERMEES';
  end if;
  if (select count(*) from tip_equipes where created_at > now() - interval '1 hour') >= 60 then
    raise exception 'Trop d''inscriptions en peu de temps, réessayez dans un moment';
  end if;
  -- Sélections / regroupements : seulement si la candidature a été acceptée (même mail que la candidature)
  if sel then
    select * into cand from candidatures
      where edition = ed and statut = 'Acceptée' and lower(trim(contact_mail)) = lower(trim(coalesce(p->>'cand_mail','')))
      order by id desc limit 1;
    if cand.id is null then raise exception 'SELECTION_NON_VALIDEE'; end if;
    cle := 'sel' || cand.id;
  end if;
  foreach g in array array['f','m'] loop
    t := p->g;
    n := greatest(coalesce((t->>'equipes')::int, 0), 0);
    if sel then
      select count(*) into num from tip_equipes where edition = ed and genre = g and club_cle = cle and statut <> 'Annulée';
      if n > 0 and num + n > (case g when 'f' then cand.nb_equipes_f else cand.nb_equipes_g end) then
        raise exception 'SELECTION_TROP_EQUIPES';
      end if;
    else
      n := least(n, 2);
    end if;
    for i in 1..n loop
      select count(*) + 1 into num from tip_equipes
        where edition = ed and genre = g and club_cle = cle and statut <> 'Annulée';
      select count(*) into nb_ins from tip_equipes
        where edition = ed and genre = g and statut = 'Inscrite';
      if nb_ins >= coalesce((places->>g)::int, 40) then st := 'Liste d''attente';
      elsif num >= 2 and current_date < lim and not sel then st := 'Liste d''attente';
      else st := 'Inscrite'; end if;
      insert into tip_equipes (edition, envoi, type_equipe, club, club_cle, ville, pays, club_mail, genre, numero,
                               nb_joueurs, entraineur, ent_mail, ent_tel, commentaire, statut)
      values (ed, env, coalesce(nullif(p->>'type_equipe',''), 'Club'), left(trim(p->>'club'), 150), cle,
              left(nullif(trim(p->>'ville'),''), 100), left(nullif(trim(p->>'pays'),''), 60),
              left(trim(p->>'club_mail'), 150), g, num,
              nullif(t->>'joueurs','')::int, left(nullif(trim(t->>'entraineur'),''), 120),
              left(nullif(trim(t->>'ent_mail'),''), 150), left(nullif(trim(t->>'ent_tel'),''), 30),
              left(nullif(trim(p->>'commentaire'),''), 2000), st);
      res := res || jsonb_build_object('genre', g, 'numero', num, 'statut', st);
    end loop;
  end loop;
  if jsonb_array_length(res) = 0 then raise exception 'Aucune équipe'; end if;
  return res;
end $$;
grant execute on function tip_inscrire(jsonb) to anon;

-- Compteurs publics (sans aucune donnée personnelle) : places restantes par tableau
create or replace function tip_places(ed int)
returns jsonb
language sql
security definer
set search_path = public
as $$
  select jsonb_build_object(
    'places', coalesce((select value from site_settings where key = 'insc_places'), '{"f":40,"m":40}'),
    'f', (select count(*) from tip_equipes where edition = ed and genre = 'f' and statut = 'Inscrite'),
    'm', (select count(*) from tip_equipes where edition = ed and genre = 'm' and statut = 'Inscrite'));
$$;
grant execute on function tip_places(int) to anon;

-- Administration (mot de passe « accès complet »)
create or replace function tip_admin_equipes(pwd text, ed int)
returns setof tip_equipes
language plpgsql security definer set search_path = public as $$
begin
  if not check_admin(pwd) then raise exception 'Accès refusé'; end if;
  return query select * from tip_equipes where edition = ed order by genre, created_at, id;
end $$;
grant execute on function tip_admin_equipes(text, int) to anon;

-- Modification d'une équipe : seuls les champs présents dans p sont changés
create or replace function tip_admin_equipe(pwd text, eid bigint, p jsonb)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if not check_admin(pwd) then raise exception 'Accès refusé'; end if;
  if p ? 'supprimer' then delete from tip_equipes where id = eid; return; end if;
  update tip_equipes set
    statut      = coalesce(p->>'statut', statut),
    paye_le     = case when (p->>'paye')::boolean is true and not paye then now()
                       when (p->>'paye')::boolean is false then null else paye_le end,
    paye        = coalesce((p->>'paye')::boolean, paye),
    note_admin  = case when p ? 'note_admin' then nullif(p->>'note_admin','') else note_admin end,
    nom_equipe  = case when p ? 'nom_equipe' then nullif(p->>'nom_equipe','') else nom_equipe end,
    club        = coalesce(nullif(p->>'club',''), club),
    club_cle    = case when nullif(p->>'club','') is not null then tip_cle(p->>'club') else club_cle end,
    club_mail   = coalesce(nullif(p->>'club_mail',''), club_mail),
    entraineur  = case when p ? 'entraineur' then nullif(p->>'entraineur','') else entraineur end,
    ent_mail    = case when p ? 'ent_mail' then nullif(p->>'ent_mail','') else ent_mail end,
    ent_tel     = case when p ? 'ent_tel' then nullif(p->>'ent_tel','') else ent_tel end
  where id = eid;
end $$;
grant execute on function tip_admin_equipe(text, bigint, jsonb) to anon;

-- Liste publique des équipes (page d'accueil) : nom du club, ville, pays et statut seulement
--   validee = inscrite et payée · attente = inscrite, paiement pas encore validé · liste = liste d'attente
create or replace function tip_liste_publique(ed int)
returns table (genre text, club text, numero int, nb_club int, nom_equipe text, ville text, pays text, statut text, ordre timestamptz)
language sql security definer set search_path = public as $$
  select e.genre, e.club, e.numero,
         (select count(*)::int from tip_equipes x where x.edition = e.edition and x.genre = e.genre and x.club_cle = e.club_cle and x.statut <> 'Annulée'),
         e.nom_equipe, e.ville, e.pays,
         case when e.statut = 'Liste d''attente' then 'liste' when e.paye then 'validee' else 'attente' end,
         case when e.statut = 'Inscrite' and e.paye then coalesce(e.paye_le, e.created_at) else e.created_at end
  from tip_equipes e
  where e.edition = ed and e.statut <> 'Annulée'
  order by e.genre, 8, 9;
$$;
grant execute on function tip_liste_publique(int) to anon;

-- Faire monter la liste d'attente quand des places se libèrent (accès complet).
-- Avant la date de fin de la règle « 1 équipe par club » : seules les 1res équipes montent, dans l'ordre d'inscription.
-- À partir de cette date : tout le monde dans l'ordre d'inscription (les 2es équipes en attente
-- prennent les places libres, une 1re équipe arrivée après passe derrière).
create or replace function tip_promouvoir(pwd text, ed int)
returns setof tip_equipes
language plpgsql security definer set search_path = public as $$
declare
  places jsonb := coalesce((select value from site_settings where key = 'insc_places'), '{"f":40,"m":40}');
  lim date := coalesce((select (value #>> '{}')::date from site_settings where key = 'insc_limite_2e'), date '2027-02-15');
  g text; nxt tip_equipes;
begin
  if not check_admin(pwd) then raise exception 'Accès refusé'; end if;
  foreach g in array array['f','m'] loop
    loop
      exit when (select count(*) from tip_equipes where edition = ed and genre = g and statut = 'Inscrite') >= coalesce((places->>g)::int, 40);
      select * into nxt from tip_equipes
        where edition = ed and genre = g and statut = 'Liste d''attente' and (numero = 1 or current_date >= lim)
        order by (current_date < lim and numero > 1), created_at, id limit 1;
      exit when nxt.id is null;
      update tip_equipes set statut = 'Inscrite' where id = nxt.id;
      nxt.statut := 'Inscrite';
      return next nxt;
      nxt := null;
    end loop;
  end loop;
end $$;
grant execute on function tip_promouvoir(text, int) to anon;
