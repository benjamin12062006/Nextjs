import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Acerca de - Mi Aplicación",
  description: "Página de información sobre nosotros",
};

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="about-layout">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Acerca de</h1>
          {children}

      </div>
    </div>
  );
}
