import path from 'path';
import fs from 'fs';
import { compileMDX } from 'next-mdx-remote/rsc';
import H1 from '@/components/h1';


function loadPost(slug: string){

    const filename = slug.endsWith('.mdx') ? slug : `${slug}.mdx`;

    return fs.readFileSync(path.join(process.cwd(), 'content', filename), 'utf-8');

}

async function getPost(slug:string) { // Obtiene un solo post
    const source = loadPost(slug);
    return await compileMDX({
        source,
        components:{
            h1: (props) => <H1 {...props} />
        },
        options: {
            parseFrontmatter: true
        }
    })
}

export async function getPosts({
    newest = true,sortByDate = false, page = 1, limit = 3, tags
}= {}) {
    const files = fs.readdirSync(path.join(process.cwd(), 'content')) // Lee todos los archivos en el directorio 'content';

    const posts = await Promise.all(files.map(async (file) => { // Mapea todos los archivos y obtiene su contenido
        const {frontmatter} = await getPost(file); // Obtiene el frontmatter de cada archivo
        return {
            frontmatter,
            slug: file.replace('.mdx', '') // Elimina la extensión del archivo para obtener el slug
        }
    }))
    let filteredPosts = posts;
    if (tags){
        filteredPosts = posts.filter(
            post => post.frontmatter.tags?.some( // some permite que al menos una etiqueta coincida
                tag => tags.includes(tag)  // Verifica si la etiqueta está en los tags proporcionados
            )
        )
    }
    if(newest){ 
        filteredPosts.sort(
            // El método sort() es síncrono (no se ejecuta en paralelo) y ordena los elementos de un array.
            // Para ello, itera sobre el array, tomando su orden inicial como punto de partida.
            // En cada paso, pasa dos elementos ('a' y 'b') a esta función de comparación para decidir su orden.
            (a, b) => {
                // 1. Se crean objetos Date para poder comparar las fechas de forma nativa.
                const dateA = new Date(a.frontmatter.date)
                const dateB = new Date(b.frontmatter.date)

                // 2. El método .getTime() devuelve los milisegundos desde 1970 para cada fecha.
                //    Es un timestamp numérico que permite hacer cálculos.
                const timeA = dateA.getTime();
                const timeB = dateB.getTime();

                // 3. Se restan los timestamps. El número resultante (positivo, negativo o cero)
                //    determina el orden. Este proceso se repite hasta que todo el array está ordenado.
                //
                //    EJEMPLO de una comparación (orden descendente B - A):
                //    dateB = 2023-07-01 (más reciente) => timeB = 1688169600000
                //    dateA = 2023-05-12 (más antiguo)  => timeA = 1683849600000
                //    Resultado: 1688169600000 - 1683849600000 = 4320000000 (un número POSITIVO)
                //
                //    Al devolver un número positivo, el algoritmo `sort` entiende que 'b'
                //    debe ir ANTES que 'a', logrando así el ordenamiento de más nuevo a más viejo.
                return timeB - timeA;
            }
        )
    }else{
        // Este bloque se ejecuta si `newest` es false.
        filteredPosts.sort(
            (a, b) => {
                const dateA = new Date(a.frontmatter.date)
                const dateB = new Date(b.frontmatter.date)

                // La lógica aquí se invierte (A - B) para lograr un orden ASCENDENTE (más antiguo a más nuevo).
                //
                // EJEMPLO (orden ascendente A - B):
                // dateA = 2023-05-12 (más antiguo)
                // dateB = 2023-07-01 (más reciente)
                // Resultado: timeA - timeB = -4320000000 (un número NEGATIVO)
                //
                // Al devolver un número negativo, `sort` entiende que 'a' debe ir ANTES que 'b'.
                return dateA.getTime() - dateB.getTime();
            }
        )
    }
    // --- Paginación ---
    // El objetivo es devolver solo una porción del array de posts,
    // correspondiente a la página (`page`) y el límite (`limit`) solicitados.

    // 1. Calcular el índice de inicio.
    // Se resta 1 a la página porque los arrays son base-cero.
    // Ej: Para la página 1, empezamos en el índice 0. Para la página 2, en el índice 10 (si limit=10).
    const startIndex = (page - 1) * limit;

    // 2. Calcular el índice final.
    // Esto es el índice de inicio más el número de elementos por página.
    const endIndex = startIndex + limit;

    // 3. Cortar el array y devolver el resultado.
    // .slice(inicio, fin) devuelve una nueva copia del array desde el índice de
    // inicio en 0 y itera hasta la posición de endIndex en el array.
    return {
        posts: filteredPosts.slice(startIndex, endIndex),
        pageCount: Math.ceil(filteredPosts.length / limit) // ceil: redondea hacia arriba divide el tamaño por el límite
    }

}

export default loadPost;

export {
    getPost
}