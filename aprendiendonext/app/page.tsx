import { getPosts } from "@/lib/posts";
import ClientPage from './client-page';

/**
 * SOLUCIÓN AL ERROR "Module not found: Can't resolve 'fs'"
 * 
 * PROBLEMA TÉCNICO:
 * - 'fs' (File System) es un módulo de Node.js que solo existe en el servidor
 * - Los Client Components ("use client") se ejecutan en el navegador
 * - Webpack intenta bundlear 'fs' para el cliente y falla porque no existe en browsers
 * 
 * SOLUCIÓN APLICADA:
 * - page.tsx ahora es un Server Component (sin "use client")
 * - Puede usar APIs de Node.js como fs, path, etc.
 * - La lógica interactiva se movió a client-page.tsx (Client Component)
 * - Patrón: Server Component fetch data → Client Component handle interactions
 */

// Server Component que puede usar fs y Node.js APIs
export default async function Home() {
  // Esta llamada se ejecuta en el servidor donde fs está disponible
  // getPosts() usa fs.readFileSync() internamente sin problemas
  const {posts} = await getPosts({
    newest: true, limit: 5
  });

  // Pasamos los datos al Client Component para que maneje la interactividad
  // Patrón común: Server Components obtienen datos, Client Components manejan UI
  return <ClientPage initialPosts={posts} />;
}
