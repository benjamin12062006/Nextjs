import { useState, useEffect } from "react"
import { useCookies } from "react-cookie";

export default function useDarkMode(defaultTheme = 'dark') {
    // useCookies retorna un array: [cookies, setCookie, removeCookie]
    // Desestructuramos para obtener el objeto cookies y la función setCookie
    const [cookies, setCookie] = useCookies(['theme']);
    
    // useState inicializa con el valor de la cookie si existe, sino usa defaultTheme
    // Esta es la hidratación inicial del estado del cliente
    const [theme, setTheme] = useState(cookies.theme || defaultTheme);
    
    // useEffect para sincronización entre cookies y estado local
    // Se ejecuta cuando cambia cookies.theme o defaultTheme
    useEffect(() => {
        // Obtener el tema guardado en cookies o usar el defaultTheme
        const savedTheme = cookies.theme || defaultTheme;
        
        // Actualizar el estado local de React
        setTheme(savedTheme);
        
        // Manipulación directa del DOM para aplicar clases CSS
        // Removemos cualquier clase de tema existente para evitar conflictos
        document.documentElement.classList.remove('light', 'dark');
        
        // Agregamos la clase del tema actual al elemento <html>
        // Esto permite que Tailwind CSS aplique los estilos dark: correctamente
        document.documentElement.classList.add(savedTheme);
    }, [cookies.theme, defaultTheme]); // Dependencias del useEffect
    
    // Función para actualizar tema tanto en estado local como en cookies
    const setAnsSave = (newTheme) => {
        // Actualizar estado local de React (trigger re-render)
        setTheme(newTheme);
        
        // Manipulación directa del DOM para cambio inmediato
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(newTheme);
        
        // Persistir en cookies para mantener estado entre sesiones
        // react-cookie se encarga de la serialización y envío al servidor
        setCookie('theme', newTheme);
    }
    
    // Log para debugging - ver estado actual del tema
    console.log('Current theme:', theme)
    
    // Función toggle que alterna entre 'dark' y 'light'
    // Usa operador ternario para lógica condicional simple
    const toggleDarkMode = () => {
        setAnsSave(theme === 'dark' ? 'light' : 'dark');
    };
    
    // Retorna objeto con estado y funciones para consumo por componentes
    // Patrón común en hooks personalizados de React
    return { theme, toggleDarkMode}
}