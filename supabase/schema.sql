-- Create profiles table
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  name text,
  avatar_url text,
  created_at timestamptz default now()
);

-- Create habits table
create table if not exists habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  description text,
  category text,
  color text,
  icon text,
  frequency text default 'daily',
  target_count integer default 1,
  reminder_time time,
  is_archived boolean default false,
  "order" integer default 0,
  active boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Create habit_completions table
create table if not exists habit_completions (
  id uuid primary key default gen_random_uuid(),
  habit_id uuid not null references habits(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  completed_date date not null,
  completed boolean default true,
  completed_at timestamptz default now(),
  unique(habit_id, completed_date)
);

-- Create daily_notes table
create table if not exists daily_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  date_key date not null,
  text text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(user_id, date_key)
);

-- Create user_settings table
create table if not exists user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  theme text default 'light',
  notifications_enabled boolean default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Enable RLS
alter table profiles enable row level security;
alter table habits enable row level security;
alter table habit_completions enable row level security;
alter table daily_notes enable row level security;
alter table user_settings enable row level security;

-- Policies for profiles
create policy "Users can view own profile" on profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = id);

-- Policies for habits
create policy "Users can view own habits" on habits for select using (auth.uid() = user_id);
create policy "Users can create own habits" on habits for insert with check (auth.uid() = user_id);
create policy "Users can update own habits" on habits for update using (auth.uid() = user_id);
create policy "Users can delete own habits" on habits for delete using (auth.uid() = user_id);

-- Policies for habit_completions
create policy "Users can view own completions" on habit_completions for select using (auth.uid() = user_id);
create policy "Users can create own completions" on habit_completions for insert with check (auth.uid() = user_id);
create policy "Users can update own completions" on habit_completions for update using (auth.uid() = user_id);
create policy "Users can delete own completions" on habit_completions for delete using (auth.uid() = user_id);

-- Policies for daily_notes
create policy "Users can view own notes" on daily_notes for select using (auth.uid() = user_id);
create policy "Users can create own notes" on daily_notes for insert with check (auth.uid() = user_id);
create policy "Users can update own notes" on daily_notes for update using (auth.uid() = user_id);
create policy "Users can delete own notes" on daily_notes for delete using (auth.uid() = user_id);

-- Policies for user_settings
create policy "Users can view own settings" on user_settings for select using (auth.uid() = user_id);
create policy "Users can create own settings" on user_settings for insert with check (auth.uid() = user_id);
create policy "Users can update own settings" on user_settings for update using (auth.uid() = user_id);
