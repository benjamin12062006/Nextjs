# Arquitectura React (RSC + Client)

Nota: interpreto "ECS" como la separacion entre componentes de servidor (RSC) y componentes cliente, mas Server Actions.

## Capas y responsabilidades
- Server Components: usan datos del servidor y renderizan HTML en el servidor.
  - Ejemplos: app/dashboard/page.js, app/dashboard/api/trend.js.
- Client Components: interaccion, estado local y eventos del usuario.
  - Ejemplos: app/dashboard/api/transaction-list.js, app/dashboard/api/transaction-form.js.
- Server Actions: funciones en lib/actions.js para leer/escribir datos.
- Middleware: middleware.js + lib/supabase/middleware.js para validar sesion.

## Nota sobre app/dashboard/api
La carpeta app/dashboard/api contiene componentes de UI (server y client). No son API routes de Next.js.

## Flujo de request principal
```mermaid
sequenceDiagram
  participant Browser
  participant Middleware
  participant RSC as "Server Components"
  participant Actions as "Server Actions"
  participant Supabase

  Browser->>Middleware: GET /dashboard
  Middleware->>Supabase: auth.getUser()
  Supabase-->>Middleware: session ok / null
  Middleware-->>Browser: allow or redirect
  Browser->>RSC: render /dashboard
  RSC->>Supabase: fetch data (rpc, select)
  Supabase-->>RSC: data
  RSC-->>Browser: HTML

  Browser->>Actions: submit form / action
  Actions->>Supabase: insert/update/delete
  Supabase-->>Actions: ok/error
  Actions-->>Browser: result + revalidate
```

## Suspense y ErrorBoundary
- El dashboard usa Suspense para cargar trends y lista sin bloquear toda la pagina.
- ErrorBoundary evita que un fallo puntual rompa todo el layout.

## Cache y revalidacion
- lib/actions.js usa revalidateTag y revalidatePath para refrescar el dashboard luego de mutaciones.
- Esto separa la logica de datos de la UI y permite cambiar el backend sin tocar los componentes.
