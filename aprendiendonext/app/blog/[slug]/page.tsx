import { notFound } from "next/navigation";
import type { Metadata } from 'next';
import  { getPost as getPostNotCached, getPosts }  from "@/lib/posts";
import {cache} from 'react';
import Link from "next/link";

export const dynamic = 'force-dynamic'; // Esto forzará la regeneración en cada solicitud es decir: siempre obtendremos la versión más reciente del post

const getPost = cache(
  async (slug: string) =>await getPostNotCached(slug)
);

/**
 * generateStaticParams - FUNCIÓN PARA STATIC SITE GENERATION (SSG)
 * 
 * ¿QUÉ HACE?
 * - Se ejecuta en BUILD TIME (no en runtime)
 * - Le dice a Next.js qué rutas dinámicas pre-generar como HTML estático
 * - Mejora performance: páginas ya generadas = carga instantánea
 * 
 * ¿CUÁNDO USARLA?
 * - Solo en rutas dinámicas: [slug], [id], [category], etc.
 * - Cuando tienes un número conocido/limitado de páginas
 * - Para blogs, productos, perfiles de usuario, etc.
 * 
 * PROCESO TÉCNICO:
 * 1. Next.js ejecuta esta función durante `next build`
 * 2. Retorna array de objetos con los parámetros posibles
 * 3. Next.js genera HTML estático para cada combinación
 * 4. El usuario obtiene páginas pre-generadas (súper rápidas)
 */
export async function generateStaticParams() {
  // Obtener todos los posts disponibles
  const {posts} = await getPosts({limit:1000});
  
  // Mapear cada post a un objeto con el parámetro 'slug'
  // Esto le dice a Next.js: "genera /blog/post-1, /blog/post-2, etc."
  const  params = posts.map(post => ({
    slug: post.slug  // Debe coincidir con el nombre del archivo [slug]
  }));
  
  return params; // Array como: [{slug: "post-1"}, {slug: "post-2"}]
  
  /**
   * ⚠️ IMPORTANTE: Este return NO se usa en tu código
   * 
   * Next.js automáticamente:
   * 1. Ejecuta esta función durante `next build`
   * 2. Lee el array retornado
   * 3. Genera rutas estáticas basadas en estos parámetros
   * 4. Crea archivos HTML en /.next/server/app/blog/[slug]/
   * 
   * TÚ NO TIENES QUE:
   * - Importar esta función en otro lugar
   * - Llamarla manualmente
   * - Usar su return value
   * 
   * Es parte de la "magia" interna de Next.js:
   *  1. Durante `next build`:
    Next.js encuentra generateStaticParams()
      ↓
    Ejecuta la función automáticamente
      ↓  
    Lee el return: [{slug: "first"}, {slug: "example-02"}, ...]
      ↓
    Genera rutas estáticas:
      - /blog/first
      - /blog/example-02
      - /blog/example-03
      ↓
    Crea archivos HTML pre-generados

    // 2. En runtime (cuando usuario visita /blog/first):
    Next.js sirve el HTML ya generado ⚡ (súper rápido)
   */
}
// 2. Usamos el nuevo objeto para asignar la descripción correcta
export async function generateMetadata({ params }: { params: { slug: string } }) : Promise<Metadata | undefined> {

  try {
    const { frontmatter } = await getPost(params.slug as string);
    return frontmatter as Metadata;
  } catch (error) {

    console.log(error);
    // Devuelve undefined cuando no se puede generar metadata
    return undefined;
  }
}


// 3. Corregimos el tipado y la lógica del componente de la página
// `params` es un objeto, no una promesa, y la función no necesita ser `async` aquí.
export default async function BlogPage({ 
    params 
}: { 
    params: { slug: string } 
}) {

    let post;

    try {
      post = await getPost(params.slug);
    } catch (error) {
      console.log(error);
      notFound();
    }
    const { slug } = params; // Ya no se necesita `await`

    if (!slug) notFound();
    return (
      <>
        <article className="prose dark:prose-invert lg:prose-xl mx-auto my-8">
          <div className="flex space-x-2 mb-8">
            {post.frontmatter.tags.map((tag) => (
              <Link
                className="dark:text-import { compose, graphql } from 'react-apollo'
             text-gray-500 hover:text-gray-700"
                key={tag}
                href={`/blog/?tags=${tag}`}
              >
                #{tag}
              </Link>
            ))}
          </div>
          {post.content}
        </article>
      </>
    );
}
