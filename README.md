Ja avisando que os README são feitos pela IA, para não ter erro de explicação do que fazer corretamente.

Assista ao vídeo de demonstração do projeto no YouTube:
https://www.youtube.com/watch?v=qd2yFm2UVlc

# Fullstack CRUD – Express + Supabase + Angular Material

Aplicação CRUD de **Produtos**:
- **Backend**: Node.js + Express + Supabase (PostgreSQL)
- **Frontend**: Angular 18 (standalone) + Angular Material

## 📦 Requisitos
- Node 18+
- Conta no [Supabase](https://supabase.com)

---

## 🗄️ Banco (Supabase)

1. Crie um projeto no Supabase.
2. Em **SQL Editor**, rode:

```sql
create extension if not exists "pgcrypto";
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) >= 2),
  price numeric(10,2) not null check (price >= 0),
  stock integer not null check (stock >= 0),
  created_at timestamptz not null default now()
);
alter table public.products enable row level security;
do $$
begin
  if not exists (select 1 from pg_policies where tablename = 'products') then
    create policy "Allow all for anon" on public.products for all using (true) with check (true);
  end if;
end$$;
"# crud-fullstack-supabase-angular" 
