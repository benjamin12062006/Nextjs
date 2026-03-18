# UI del Dashboard

## Que muestra
- Summary: tarjetas por tipo (Income, Expense, Investment, Saving).
- Filtro de rango: selecciona el periodo (last24hours, last7days, last30days, last12months).
- Lista de transacciones: agrupadas por fecha, con total diario.
- Acciones: agregar, editar, borrar y cargar mas.

## Flujo de datos principal
```mermaid
flowchart TD
  Range["Range select (cliente)"] --> URL["query param: range"]
  URL --> Dashboard["app/dashboard/page.js (RSC)"]
  Dashboard --> Trend["app/dashboard/api/trend.js (RSC)"]
  Trend --> RPC1["rpc calculate_total"]
  Dashboard --> ListWrap["TransactionListWrapper (RSC)"]
  ListWrap --> RPC2["rpc fetch_transactions"]
```

## Cargar mas (cliente)
```mermaid
sequenceDiagram
  participant UI as "TransactionList (client)"
  participant Actions as "fetchTransactions (server action)"
  participant Supabase

  UI->>Actions: request next page
  Actions->>Supabase: rpc fetch_transactions
  Supabase-->>Actions: rows
  Actions-->>UI: rows
  UI->>UI: merge en estado
```

## Puntos clave
- app/dashboard/page.js decide el rango en base a searchParams y settings del usuario.
- app/dashboard/api/trend.js usa la funcion SQL calculate_total para tendencias.
- components/transaction-list-wraper.js obtiene la primera pagina (server) y luego el cliente hace paginacion.
- components/transaction-item.js mantiene UI y delega acciones a lib/actions.
