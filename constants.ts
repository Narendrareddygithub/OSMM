export const APP_NAME = "OSMM";

export const MOCK_DELAY_MS = 800;

export const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  month: 'short',
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
};

// SQL Schema for Supabase (For reference/documentation)
export const SUPABASE_SCHEMA_SQL = `
-- Users Profile
create table public.profiles (
  id uuid references auth.users not null,
  full_name text,
  avatar_url text,
  primary key (id)
);

-- Workspaces (Corporate vs Individual contexts)
create table public.workspaces (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references public.profiles(id) not null,
  name text not null,
  mode text check (mode in ('INDIVIDUAL', 'CORPORATE')) not null,
  created_at timestamp with time zone default now()
);

-- Connected Social Accounts
create table public.accounts (
  id uuid default uuid_generate_v4() primary key,
  workspace_id uuid references public.workspaces(id) not null,
  platform text not null,
  access_token text not null, -- Encrypted in production
  refresh_token text,
  metadata jsonb,
  last_synced_at timestamp with time zone,
  created_at timestamp with time zone default now()
);

-- Analytics History
create table public.analytics_history (
  id uuid default uuid_generate_v4() primary key,
  account_id uuid references public.accounts(id),
  snapshot_at timestamp with time zone default now(),
  views int8,
  likes int8,
  comments int8,
  shares int8,
  raw_data jsonb
);
`;