import {Inter, Roboto} from "next/font/google";
import React from "react";
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Chatbot from "@/components/Chatbot";
import Providers from "@/components/providers";
import getServerDarkMode from "@/hooks/use-server-dark-mode";

export const metadata: Metadata = {
  title: {
    template: '%s ',
    default: 'Aprendiendo Next',
  },
  // description: "mi descripcion",
};

const roboto = Roboto({
  weight: ['400', '600'],
  subsets: ['latin'],
});

// Función async porque necesita leer cookies del servidor
// En Next.js App Router, los Server Components pueden ser async
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  // await es necesario porque getServerDarkMode retorna una Promise
  // Esto se ejecuta en el servidor antes de enviar HTML al cliente
  const theme = await getServerDarkMode();

  return (
    <>
      {/* Providers envuelve la app para dar contexto de cookies a Client Components */}
      <Providers>
        {/* className={theme} en <html> aplica tema desde el servidor */}
        {/* Esto previene el "flash" de tema incorrecto en carga inicial */}
        <html lang="es" className={theme}>
          <body className={roboto.className}>
              {/* Header y resto de componentes heredan el contexto de Providers */}
              <Header />
              <main>
                {children}
              </main>
              <Chatbot />
          </body>
        </html>
      </Providers>
    </>
  );
}
