# Documentacion del proyecto Finance App

Este folder contiene guias separadas para entender la UI, la capa de datos y como adaptar el backend.

## Mapa rapido
- react-architecture.md: arquitectura React con RSC, Client Components y Server Actions.
- ui-dashboard.md: UI del dashboard, resumen, lista y flujo de datos.
- ui-login.md: UI de login y flujo de autenticacion.
- ui-settings-avatar.md: settings, avatar y almacenamiento de imagenes.
- backend-supabase.md: Supabase como backend (Auth, Postgres, Storage).
- backend-agnostic.md: como reemplazar Supabase por otro backend o Postgres directo.
- components-hooks-lib.md: componentes, hooks y modulos de lib.

## Vision general
- Next.js App Router con React Server Components (RSC) y Client Components.
- Server Actions en lib/actions para mutaciones y consultas.
- Supabase provee Auth, Postgres y Storage, pero la UI depende de acciones, no del proveedor.

## Diagrama alto nivel
```mermaid
flowchart LR
  UI["UI (app + components)"] --> Actions["lib/actions (server actions)"]
  UI --> Hooks["hooks + lib/utils"]
  Actions --> Supabase["Supabase (Auth + Postgres + Storage)"]
  Supabase --> DB["Postgres: transactions"]
  Supabase --> Storage["Storage: avatars"]
```
