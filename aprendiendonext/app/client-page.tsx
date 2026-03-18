/**
 * CLIENT COMPONENT - Maneja toda la interactividad y estado del lado cliente
 * 
 * TÉCNICAS JAVASCRIPT/REACT APLICADAS:
 * - useState: Manejo de estado local reactivo
 * - useSearchParams: Hook de Next.js para leer query parameters (solo cliente)
 * - Event Handlers: onClick para interactividad
 * - Conditional Rendering: isVisible && componentes
 * - Props Interface: Tipado TypeScript para props del servidor
 * - Suspense: Loading states para componentes asíncronos
 * - Array Methods: map() para renderizado de listas
 * - Spread Operator: ...names para inmutabilidad en setState
 */

"use client";

import { ReactNode, useState, Suspense } from "react";
import { useSearchParams } from 'next/navigation';
import Card from '@/components/Card';

// Componente para manejar parámetros de búsqueda (requiere cliente)
function SearchParamsHandler() {
  const searchParams = useSearchParams();
  
  // Check for error parameter
  const errorParam = searchParams.get('error');
  if (errorParam === '1') {
    throw new Error('Error activado desde URL parameter: error=1');
  }
  
  return null; // Componente vacío, solo para manejar los parámetros de búsqueda
}

// Componente cliente que maneja el estado interactivo
interface ClientPageProps {
  initialPosts: any[]; // Los posts vienen del servidor
}

export default function ClientPage({ initialPosts }: ClientPageProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [names, setNames] = useState<ReactNode[]>(['John', 'Jane', 'Doe']);
  
  const cards = isVisible 
      && names.map((name, index)=> <Card key={index}>{name} </Card>)

  const handleClick = () => {
    setIsVisible(!isVisible);
  };

  const handleAdd = ()=>{
    const newName = prompt("Enter a name:");
    if(newName){
      setNames([...names,newName])
    }
  };

  return (
    <>
      <Suspense fallback={<div>Cargando...</div>}>
        <SearchParamsHandler />
      </Suspense>
      <div className="p-20 space-y-4">
        {cards}
        <div className="flex space-x-4">
          <button onClick={handleClick}>
            {isVisible ? 'hide' : 'show'}
          </button>
          <button onClick={handleAdd}>Add</button>
        </div>
        
        {/* Mostrar posts del servidor si los necesitas */}
        <div className="mt-8">
          <h2>Posts del servidor:</h2>
          {initialPosts.map((post, index) => (
            <div key={index} className="border p-4 m-2">
              <h3>{post.frontmatter.title}</h3>
              <p>{post.frontmatter.date}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
