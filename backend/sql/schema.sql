create extension if not exists "uuid-ossp";
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric(10,2) not null check (price >= 0),
  stock integer not null default 0 check (stock >= 0),
  created_at timestamptz not null default now()
);

insert into products (name, price, stock) values
('Teclado Mecânico', 349.90, 12),
('Mouse Gamer', 199.00, 20);
