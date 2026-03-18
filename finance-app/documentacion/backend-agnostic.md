# Backend agnostico (cambiar Supabase por otro backend)

## Idea principal
La UI no debe conocer el proveedor de datos. La frontera esta en lib/actions.js. Si reemplazas las implementaciones internas de esas funciones, la UI sigue funcionando.

## Contrato de datos
Entidad Transaction (la UI asume estas propiedades):
- id: uuid o string
- user_id: uuid o string
- type: Income | Expense | Investment | Saving
- category: string | null
- amount: number
- description: string | null
- created_at: ISO string

## Funciones que la UI consume
- createTransaction(formData)
- updateTransaction(id, formData)
- deleteTransaction(id)
- fetchTransactions(range, offset, limit)
- purgeTransactionListCache()
- updateSettings(formData)
- uploadAvatar(formData)
- handleSignOut()

## Estrategia de migracion a Postgres nativo
1) Mantener la estructura de lib/actions.js, pero cambiar Supabase por un cliente Postgres (pg/orm).
2) Implementar auth con otro proveedor (NextAuth, Auth0, etc.) y mapear user_id.
3) Reemplazar Storage por S3/GCS o un servicio propio.
4) Mantener la misma forma de respuesta para que los componentes no cambien.

## Diagrama de reemplazo
```mermaid
flowchart LR
  UI["UI + Server Components"] --> Actions["lib/actions"]
  Actions --> Adapter["Data adapter"]
  Adapter --> DB["Postgres nativo"]
  Adapter --> Auth["Auth externo"]
  Adapter --> Storage["Storage externo"]
```

## Reglas para mantener la UI estable
- No cambies la forma de Transaction sin actualizar la UI.
- Mantener valores de type y category (o mapearlos en el adapter).
- Respetar la paginacion (offset/limit) en fetchTransactions.
