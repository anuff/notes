-- Run in Supabase SQL Editor if you already created the posts table
alter table posts
  add column if not exists image_shape text not null default 'square';
