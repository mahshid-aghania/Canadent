-- ─────────────────────────────────────────────────────────────────────────
-- Checkout upsell campaigns + conversion events
-- Safe to re-run. Until this is applied, the site falls back to the campaign
-- defaults in src/lib/upsell.ts (admin edits and event tracking need it).
-- ─────────────────────────────────────────────────────────────────────────

create table if not exists public.upsell_campaigns (
  id                    text primary key,              -- stable slug, e.g. "invest-2027-mindful-leader"
  name                  text not null,
  enabled               boolean not null default false,
  trigger_slug          text not null,                 -- course in the cart that triggers the offer
  recommended_slug      text not null,                 -- course recommended in the modal
  recommended_option    text,                          -- attendance option label; null = first option
  discount_type         text not null default 'percent' check (discount_type in ('percent', 'fixed')),
  discount_value        numeric(10, 2) not null default 20,
  allow_promo_codes     boolean not null default false, -- stack with a promo code on the trigger course
  starts_at             timestamptz,
  ends_at               timestamptz,
  badge                 text,
  headline              text,
  message               text,
  recommendation_label  text,
  savings_headline      text,
  benefits              jsonb not null default '[]'::jsonb,
  confirmation_title    text,
  confirmation_subtitle text,
  updated_at            timestamptz not null default now()
);

-- One row per funnel event. No personal data: only the campaign, course slugs,
-- an anonymous per-checkout attempt id and (for purchases) amounts.
create table if not exists public.upsell_events (
  id                  uuid primary key default gen_random_uuid(),
  created_at          timestamptz not null default now(),
  campaign_id         text not null,
  event               text not null check (event in ('displayed', 'accepted', 'declined', 'removed', 'purchased')),
  attempt_id          text,
  trigger_slug        text,
  recommended_slug    text,
  addon_revenue_cents integer,                          -- add-on course revenue, tax-exclusive
  discount_cents      integer,                          -- bundle discount awarded, tax-exclusive
  order_total_cents   integer,                          -- amount charged incl. HST
  stripe_session_id   text
);

create index if not exists upsell_events_campaign_idx on public.upsell_events (campaign_id, event);
-- A Stripe webhook retry must not count a purchase twice.
create unique index if not exists upsell_events_purchase_once
  on public.upsell_events (stripe_session_id) where event = 'purchased';

-- Server-only tables: RLS on, no public policies (service role bypasses RLS).
alter table public.upsell_campaigns enable row level security;
alter table public.upsell_events enable row level security;
