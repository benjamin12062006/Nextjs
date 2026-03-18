"use client";

import { useEffect,startTransition, } from "react";
import { useRouter } from "next/navigation";

// app/about/Projects/error.tsx


type ErrorProps = {
    error: Error;
    reset: () => void;
};

export default function Error({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error("Error en Projects:", error);
    }, [error]);
    
    const router = useRouter();
    return (
        <div style={{ padding: "2rem", textAlign: "center" }}>
            <h1>Ha ocurrido un error.</h1>
            <p>{error.message}</p>
            <button
                onClick={
                    ()=>{
                        startTransition(()=>{
                            router.refresh();// Recargar la página
                            reset();
                        })
                    }
                }
                style={{
                    marginTop: "1rem",
                    padding: "0.5rem 1rem",
                    background: "#0070f3",
                    color: "#fff",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                }}
            >
                Reintentar
            </button>
        </div>
    );
}