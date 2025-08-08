-- Run this in Supabase SQL editor to create the usage table
create table if not exists usage (
  id uuid default gen_random_uuid() primary key,
  user_id text not null,
  count int default 0,
  last_reset timestamptz default now()
);
