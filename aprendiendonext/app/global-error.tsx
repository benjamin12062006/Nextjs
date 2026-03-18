'use client';

export default function GlobalError({ error, reset }: { 
    error: Error & { digest?: string }; 
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                    <h1>¡Algo salió muy mal!</h1>
                    <p>Ha ocurrido un error global en la aplicación.</p>
                    <details style={{ marginTop: '1rem', textAlign: 'left' }}>
                        <summary>Detalles del error</summary>
                        <pre style={{ background: '#f5f5f5', padding: '1rem', margin: '1rem 0' }}>
                            {error.message}
                        </pre>
                    </details>
                    <button 
                        onClick={reset}
                        style={{
                            marginTop: '1rem',
                            padding: '0.5rem 1rem',
                            background: '#0070f3',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        Intentar de nuevo
                    </button>
                </div>
            </body>
        </html>
    );
}