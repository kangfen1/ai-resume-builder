-- Create resumes table
create table if not exists resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default '未命名简历',
  template text not null default 'modern' check (template in ('modern', 'classic')),
  locale text not null default 'zh' check (locale in ('zh', 'en')),
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Index for faster user queries
create index if not exists idx_resumes_user_id on resumes(user_id);
create index if not exists idx_resumes_updated_at on resumes(updated_at desc);

-- Enable Row Level Security
alter table resumes enable row level security;

-- RLS policies
create policy "Users can view their own resumes"
  on resumes for select
  using (auth.uid() = user_id);

create policy "Users can create their own resumes"
  on resumes for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own resumes"
  on resumes for update
  using (auth.uid() = user_id);

create policy "Users can delete their own resumes"
  on resumes for delete
  using (auth.uid() = user_id);

-- Auto-update updated_at trigger
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_resumes_updated_at
  before update on resumes
  for each row
  execute function update_updated_at_column();
