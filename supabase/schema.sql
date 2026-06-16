-- Run this in Supabase SQL Editor (Dashboard -> SQL -> New query)

create table if not exists posts (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  description text not null,
  content text not null,
  image_url text not null,
  image_shape text not null default 'square',
  created_at timestamptz default now() not null
);

alter table posts enable row level security;

drop policy if exists "Posts are publicly readable" on posts;
create policy "Posts are publicly readable"
  on posts for select
  using (true);

insert into storage.buckets (id, name, public)
values ('note-images', 'note-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public image access" on storage.objects;
create policy "Public image access"
  on storage.objects for select
  using (bucket_id = 'note-images');
