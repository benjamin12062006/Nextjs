import { cookies } from 'next/headers'

export const getServerDarkMode = async (defaultTheme = 'dark') => {
  const cookieStore = await cookies()
  return cookieStore.get('theme')?.value ?? defaultTheme
}

export default getServerDarkMode