# UI de Login

## Pantallas y componentes
- app/(auth)/login/page.js: layout y copy.
- app/(auth)/login/components/login-form.js: formulario y submit.
- components/page-header.js: muestra boton de login o avatar segun sesion.

## Flujo de autenticacion
- El formulario envia email + password a lib/actions.js (login).
- login usa supabase.auth.signInWithPassword.
- middleware.js bloquea /dashboard si no hay sesion y redirige a /login.
- Si ya hay sesion y se visita /login, redirige a /dashboard.

## Diagrama del flujo
```mermaid
sequenceDiagram
  participant User
  participant UI as "LoginForm"
  participant Actions as "login (server action)"
  participant Supabase
  participant MW as "middleware"

  User->>UI: submit email + password
  UI->>Actions: form action
  Actions->>Supabase: auth.signInWithPassword
  Supabase-->>Actions: session or error
  Actions-->>UI: mensaje ok/error
  User->>MW: request /dashboard
  MW->>Supabase: auth.getUser
  Supabase-->>MW: session ok
  MW-->>User: allow
```

## Como adaptar a otro backend
- Mantener la misma firma de login en lib/actions.js.
- Reemplazar signInWithPassword por la llamada a tu API (REST/GraphQL).
- Mantener el middleware como verificador de sesion (JWT o cookie propia).
