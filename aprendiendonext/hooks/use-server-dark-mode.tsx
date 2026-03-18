// Importamos cookies de Next.js - API específica para Server Components
import { cookies } from 'next/headers';

// Función async para leer cookies en el servidor (Server Components)
// No es un hook porque no usa useState/useEffect - solo lee datos
const getServerDarkMode = async (defaultTheme = 'dark') => {
    try {
        // cookies() retorna una Promise en Next.js 15+
        // await es necesario para resolver la Promise
        const cookieStore = await cookies();
        
        // .get() retorna un objeto con name, value, etc. o undefined
        // Accedemos a .value para obtener el string del tema
        const themeCookie = cookieStore.get('theme');
        
        // Operator de encadenamiento opcional (?.) para evitar errores
        // Si themeCookie es undefined, no intenta acceder a .value
        return themeCookie?.value || defaultTheme;
    } catch {
        // Manejo de errores con try/catch
        // Si falla la lectura de cookies, retorna tema por defecto
        // Esto evita que la aplicación se rompa si hay problemas de cookies
        return defaultTheme;
    }
}

export default getServerDarkMode;