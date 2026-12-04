-- ============================================================================
--  J'AIME ET COMMENTAIRES — à exécuter dans Supabase → SQL Editor → Run
-- ============================================================================
create table if not exists public.project_likes (
  slug  text primary key,
  count integer not null default 0 check (count >= 0)
);

-- Un projet = une ligne. Ajoutez une ligne quand vous créez un nouveau projet design.
insert into public.project_likes (slug) values
  ('mboa-cafe'),
  ('nene-karite'),
  ('identite-digit-nexus'),
  ('communaute-digit-nexus'),
  ('affiches-publicitaires')
on conflict (slug) do nothing;

-- Sécurité : les visiteurs peuvent LIRE les compteurs, jamais modifier la table.
alter table public.project_likes enable row level security;
drop policy if exists "lecture publique" on public.project_likes;
create policy "lecture publique" on public.project_likes for select to anon using (true);
revoke all on public.project_likes from anon;
grant select on public.project_likes to anon;

-- La seule écriture possible : +1 ou -1. Un nouveau travail est ajouté tout seul
-- au premier « J'aime » (500 lignes au maximum, pour éviter les abus).
create or replace function public.like_project(p_slug text, p_delta integer)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  total integer;
begin
  if p_slug is null or p_slug !~ '^[a-z0-9-]{3,80}$' then
    return null;
  end if;
  if (select count(*) from public.project_likes) < 500 then
    insert into public.project_likes (slug) values (p_slug) on conflict (slug) do nothing;
  end if;
  update public.project_likes
     set count = greatest(count + case when p_delta > 0 then 1 else -1 end, 0)
   where slug = p_slug
  returning count into total;
  return total;
end;
$$;

revoke all on function public.like_project(text, integer) from public;
grant execute on function public.like_project(text, integer) to anon;

-- ============================================================================
--  COMMENTAIRES
--  Ils restent CACHÉS tant que vous ne les validez pas :
--  Supabase → Table Editor → project_comments → mettez « approved » à true.
-- ============================================================================
create table if not exists public.project_comments (
  id         bigint generated always as identity primary key,
  slug       text not null check (slug ~ '^[a-z0-9-]{3,80}$'),
  name       text not null check (char_length(name) between 2 and 40),
  rating     text not null check (rating in ('J''adore', 'C''est bien', 'À améliorer')),
  message    text not null check (char_length(message) between 3 and 500),
  approved   boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists project_comments_slug_idx on public.project_comments (slug, created_at desc) where approved;

alter table public.project_comments enable row level security;
drop policy if exists "lecture des commentaires valides" on public.project_comments;
create policy "lecture des commentaires valides" on public.project_comments for select to anon using (approved);
revoke all on public.project_comments from anon;
grant select (id, slug, name, rating, message, created_at) on public.project_comments to anon;

-- Dépôt d'un commentaire : toujours non validé, 200 en attente au maximum.
create or replace function public.add_comment(p_slug text, p_name text, p_rating text, p_message text)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if (select count(*) from public.project_comments where not approved) >= 200 then
    return false;
  end if;
  insert into public.project_comments (slug, name, rating, message)
  values (p_slug, btrim(p_name), p_rating, btrim(p_message));
  return true;
end;
$$;

revoke all on function public.add_comment(text, text, text, text) from public;
grant execute on function public.add_comment(text, text, text, text) to anon;
