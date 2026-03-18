import React from 'react';
import Navigation from './Navigation';
import Link from 'next/link';
import DarkModeToggle from '@/components/dark-mode';
import getServerDarkMode from '@/hooks/use-server-dark-mode';

// Componente async Server Component para leer tema del servidor
const Header: React.FC = async () => {
    // Leer tema desde cookies del servidor antes del renderizado
    // Esto asegura que el botón toggle tenga el estado correcto desde el inicio
    const theme = await getServerDarkMode();
    return (
        <header className="flex justify-between md:items-center bg-gray-800 p-4">
            <div className="flex items-center md:space-x-10">
                <div className="hidden md:block">
                    <Link href="/" className="block text-white hover:underline mb-2">
                        Piochyura
                    </Link>
                </div>
                <Navigation />
            </div>
            <div>
                {/* Pasamos theme como defaultTheme para hidratación correcta */}
                {/* El Client Component DarkModeToggle recibirá el tema del servidor */}
                <DarkModeToggle defaultTheme={theme} />
            </div>

        </header>
    );
};

export default Header;
