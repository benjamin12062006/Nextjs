'use client'
import useDarkMode from "@/hooks/use-dark-mode";

const nextModeIcons = {
    'light': '🌜',
    'dark': '🌞'
} as const

export default function DarkModeToggle({defaultTheme}) {
    const { theme, toggleDarkMode } = useDarkMode(defaultTheme);

  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
      aria-label={`Cambiar a modo ${theme === 'dark' ? 'claro' : 'oscuro'}`}
    >
      {nextModeIcons[theme]}
    </button>
  );
}
