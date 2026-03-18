# Backend con Supabase

## Variables de entorno
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE (solo para seed/seed.mjs)

## Clientes Supabase
- lib/supabase/server.js: createServerClient para Server Components y Server Actions.
- lib/supabase/client.js: createBrowserClient para Client Components.
- middleware.js + lib/supabase/middleware.js: refrescan la sesion en cada request.

## Modelo de datos (Postgres)
Tabla principal: transactions
Campos usados por la app:
- id (uuid)
- user_id (uuid)
- type (Income, Expense, Investment, Saving)
- category (solo para Expense)
- amount (numeric)
- description (text)
- created_at (timestamptz)

## Funciones SQL (RPC)
- fetch_transactions: paginacion y filtro por rango.
- calculate_total: resumen actual vs periodo anterior.

## Archivos SQL en el repo
- lib/supabase/tables.sql (create table + indices)
- lib/supabase/function_filtrado.sql (fetch_transactions)
- lib/supabase/function_Estadisticas.sql (calculate_total)
- lib/supabase/delete_tranctions_uuidInsert.sql (politicas RLS)

Orden sugerido para ejecutar
1) tables.sql
2) delete_tranctions_uuidInsert.sql (solo politicas, evitar el DELETE si hay datos)
3) function_filtrado.sql
4) function_Estadisticas.sql

Nota: en delete_tranctions_uuidInsert.sql asegurate de terminar cada CREATE POLICY con punto y coma.

## Seed
- seed/seed.mjs crea usuarios y transacciones con faker.
- Requiere SUPABASE_SERVICE_ROLE y correr desde la raiz del proyecto.
