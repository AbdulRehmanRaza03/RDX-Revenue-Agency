-- RDX Revenue Agency — agency_leads schema (Section 12.1)
-- Applied ahead of the code that depends on it (Section 10.7).

create extension if not exists "pgcrypto";

create table if not exists public.agency_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  full_name text not null,
  work_email text not null,
  company_name text,
  company_website text,
  revenue_stage text,
  industry_sales_motion text,
  selected_challenges jsonb not null default '[]'::jsonb,
  recommended_roadmap jsonb not null default '[]'::jsonb,
  lead_source text not null default 'diagnostic_quiz'
    check (lead_source in ('diagnostic_quiz','contact_form')),
  project_notes text,
  status text not null default 'new'
    check (status in ('new','contacted','qualified','disqualified')),
  ip_hash text,
  consent_given boolean not null default false,
  consent_timestamp timestamptz
);

-- Indexes (Section 12.3)
create index if not exists agency_leads_created_at_idx on public.agency_leads (created_at desc);
create index if not exists agency_leads_work_email_idx on public.agency_leads (work_email);
create index if not exists agency_leads_lead_source_idx on public.agency_leads (lead_source);

-- Row Level Security (Section 12.4)
-- No public SELECT / UPDATE / DELETE / unrestricted INSERT policies.
-- Inserts are server-mediated via the service role only.
alter table public.agency_leads enable row level security;

-- Explicitly ensure there are no permissive public policies.
drop policy if exists "public insert" on public.agency_leads;
drop policy if exists "public select" on public.agency_leads;
drop policy if exists "public update" on public.agency_leads;
drop policy if exists "public delete" on public.agency_leads;

-- Revoke public table privileges (SEC-004): anon/authenticated roles get
-- no direct table access; only the service role (used server-side) can insert.
revoke all on public.agency_leads from anon, authenticated;
revoke all on public.agency_leads from public;
