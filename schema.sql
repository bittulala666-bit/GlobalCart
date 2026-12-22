-- Run in Supabase SQL Editor. Review policies with your security team before production.
create extension if not exists pgcrypto;

create type public.account_role as enum ('buyer','seller','admin');
create type public.seller_status as enum ('pending','approved','rejected','suspended');
create type public.product_status as enum ('draft','pending_review','active','rejected','archived');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  country text,
  role public.account_role not null default 'buyer',
  created_at timestamptz not null default now()
);

create table public.seller_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  country text not null,
  business text not null,
  status public.seller_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.sellers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  store_name text not null,
  country text not null,
  status public.seller_status not null default 'pending',
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.sellers(id) on delete cascade,
  title text not null check (char_length(title) between 3 and 160),
  description text not null default '',
  category text not null,
  price numeric(12,2) not null check (price > 0),
  currency char(3) not null default 'INR',
  country text not null,
  status public.product_status not null default 'pending_review',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references public.profiles(id),
  currency char(3) not null,
  subtotal numeric(12,2) not null check (subtotal >= 0),
  status text not null default 'pending_payment'
    check (status in ('pending_payment','paid','processing','shipped','delivered','cancelled','refunded')),
  payment_provider text,
  provider_reference text,
  created_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid not null references public.products(id),
  seller_id uuid not null references public.sellers(id),
  quantity integer not null check (quantity > 0),
  unit_price numeric(12,2) not null check (unit_price > 0),
  currency char(3) not null
);

alter table public.profiles enable row level security;
alter table public.seller_applications enable row level security;
alter table public.sellers enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy "profiles read own" on public.profiles for select to authenticated using (id=auth.uid());
create policy "profiles update own" on public.profiles for update to authenticated using (id=auth.uid()) with check (id=auth.uid());

-- Public seller applications are inserted through the validated server API only.
-- No public select/update/delete policies are granted on applications.
create policy "approved sellers public" on public.sellers for select using (status='approved');
create policy "active products public" on public.products for select using (status='active');
create policy "seller reads own products" on public.products for select to authenticated
  using (exists(select 1 from public.sellers s where s.id=seller_id and s.user_id=auth.uid()));
create policy "seller creates own pending products" on public.products for insert to authenticated
  with check (status='pending_review' and exists(select 1 from public.sellers s where s.id=seller_id and s.user_id=auth.uid() and s.status='approved'));
create policy "seller updates own non-active products" on public.products for update to authenticated
  using (exists(select 1 from public.sellers s where s.id=seller_id and s.user_id=auth.uid()))
  with check (exists(select 1 from public.sellers s where s.id=seller_id and s.user_id=auth.uid()) and status in ('draft','pending_review'));

create policy "buyer reads own orders" on public.orders for select to authenticated using (buyer_id=auth.uid());
create policy "buyer reads own order items" on public.order_items for select to authenticated
  using (exists(select 1 from public.orders o where o.id=order_id and o.buyer_id=auth.uid()));

-- IMPORTANT: Do not expose service-role keys in browser code. Add audited admin workflows
-- and server-side payment/webhook handlers before opening checkout.
