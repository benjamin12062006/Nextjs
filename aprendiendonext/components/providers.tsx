// Directiva 'use client' marca este componente como Client Component
// Necesario porque CookiesProvider usa React Context que requiere JavaScript en el cliente
'use client'

import { CookiesProvider } from 'react-cookie'
import { ReactNode } from 'react'

// Interface TypeScript para tipado estricto de props
interface ProvidersProps {
  children: ReactNode  // ReactNode acepta cualquier elemento válido de React
}

// Componente wrapper que provee contexto de cookies a toda la aplicación
export default function Providers({ children }: ProvidersProps) {
  return (
    // CookiesProvider crea un Context que permite a componentes hijos
    // acceder a cookies mediante useCookies hook
    <CookiesProvider>
      {children}
    </CookiesProvider>
  )
}
