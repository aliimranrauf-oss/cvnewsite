-- Same schema as the MakeMyStore site. Run once in Supabase: SQL Editor > New query.
-- Safe to re-run (everything is "if not exists").

create or replace function update_modified_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- ---------- BLOGS ----------
create table if not exists public.blogs (
  id uuid not null default gen_random_uuid (),
  title text not null,
  slug text not null,
  excerpt text null,
  content text not null,
  image_url text null,
  author_name text null default 'MakeMyStore Team'::text,
  category text null default 'AI Development'::text,
  is_live boolean null default false,
  published_at timestamp with time zone not null default timezone ('utc'::text, now()),
  updated_at timestamp with time zone not null default timezone ('utc'::text, now()),
  image_url_2 text null,
  image_url_3 text null,
  lang text not null default 'en'::text,
  translation_of uuid null,
  constraint blogs_pkey primary key (id),
  constraint blogs_slug_key unique (slug),
  constraint blogs_translation_of_fkey foreign KEY (translation_of) references blogs (id)
) TABLESPACE pg_default;

create index if not exists blogs_is_live_published_at_idx on public.blogs using btree (is_live, published_at desc) TABLESPACE pg_default;

drop trigger if exists update_blogs_modtime on public.blogs;
create trigger update_blogs_modtime BEFORE
update on blogs for EACH row
execute FUNCTION update_modified_column ();

alter table public.blogs enable row level security;
drop policy if exists "Public can read live posts" on public.blogs;
create policy "Public can read live posts" on public.blogs for select to anon using (is_live = true);

-- ---------- REVIEWS ----------
create table if not exists public.reviews (
  id uuid not null default gen_random_uuid (),
  name text not null,
  company text null,
  country text not null,
  rating smallint not null,
  review text not null,
  avatar_url text null,
  service text null,
  status text not null default 'pending'::text,
  created_at timestamp with time zone not null default now(),
  pinned boolean not null default false,
  order_number text not null,
  contact text not null,
  constraint reviews_pkey primary key (id),
  constraint reviews_rating_check check (((rating >= 1) and (rating <= 5))),
  constraint reviews_status_check check (
    (status = any (array['pending'::text, 'approved'::text, 'rejected'::text]))
  )
) TABLESPACE pg_default;

create index if not exists reviews_status_created_at_idx on public.reviews using btree (status, created_at desc) TABLESPACE pg_default;
create index if not exists reviews_pinned_idx on public.reviews using btree (pinned) TABLESPACE pg_default where (pinned = true);

-- RLS on with no policy: the anon key cannot read reviews (order_number and
-- contact are private). The site reads/writes with the service-role key on the server.
alter table public.reviews enable row level security;

-- When adding CV posts, set author_name and category yourself, because the
-- defaults above say 'MakeMyStore Team' / 'AI Development'.
