# Backend – Express + Supabase (PostgreSQL)

## Requisitos
- Node 18+ e npm

## Instalação
```bash
npm i
```

## Configuração
1. Copie `.env.example` para `.env` e preencha `DATABASE_URL` com sua connection string do Supabase.
2. No Supabase SQL Editor, rode o arquivo `./sql/schema.sql` para criar a tabela `products`.

## Execução
```bash
npm run dev
# API: http://localhost:3000
```

## Endpoints
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` – body: `{ "name": "Teclado", "price": 199.9, "stock": 5 }`
- `PUT /api/products/:id` – campos parciais aceitos
- `DELETE /api/products/:id`
