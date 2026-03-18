# Componentes, hooks y lib

## components/
- page-header.js: header, avatar, login/logout y dark mode.
- transaction-item.js: fila de transaccion con editar/borrar.
- transaction-summary-item.js: total diario por fecha.
- transaction-list-wraper.js: carga inicial (server) y delega al cliente.
- range.js + range-select.js: selector de rango y sync con URL.
- avatar.js: obtiene signed URL y renderiza imagen.
- button, input, select, submit-button: UI base.

## hooks/
- use-server-dark-mode.js: lee cookie theme en server.
- use-dark-mode.js: alterna theme y persiste cookie en cliente.
- use-fomat-currency.js: formatea montos (USD).

## lib/
- actions.js: frontera de datos (CRUD, auth, storage).
- validation.js: zod schemas (settings y transaction).
- consts.js: tipos, categorias, rangos.
- variants.js: estilos base para botones.
- utlis.js: agrupacion por fecha y suma por dia.
- supabase/: clientes server y browser.

## Mapa rapido
```mermaid
flowchart TD
  UI["components/"] --> Actions["lib/actions"]
  UI --> Hooks["hooks/"]
  Actions --> Supa["lib/supabase"]
  Actions --> Validation["lib/validation"]
```
