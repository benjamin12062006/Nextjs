import Pagination from '@/components/pagination';
import { getPost, getPosts } from '@/lib/posts';
import Link from 'next/link';
import H1 from '@/components/h1';

export default async function BlogPostPage(
    {searchParams}
    //http://localhost:3000/blog?tags=javascript,type
){
    const tags = searchParams.tags?.split(',')
    const order = searchParams.order ?? 'newest'
    const page = searchParams.page ?? 1
    const limit = searchParams.limit ?? 3
    const {posts, pageCount} = await getPosts({
        tags,
        newest: order === 'newest',
        page,
        limit
    });
    return (
        <>
        <H1>Recent Posts</H1>
        <div className='text-lg text-gray-600 dark:text-gray-400 mb-8' > Stay post to date with most recent posts</div>
        <hr />
        <div className='mb-8'>
            Display&nbsp; {/* &nbsp sirve para: agregar un espacio en blanco */}
            { order === 'newest' && 
                <Link href="/blog?order=oldest" className='underline'>oldest</Link>
            }
            { order === 'oldest' && 
                <Link href="/blog?order=newest" className='underline'>newest</Link>
            }

        </div>
        <div className=''>
            <ul className='h-96 overflow-auto grid grid-cols-1 md:grid-cols-2 gap-4 mt-8'>
                {posts.map(post => (
                    <li key={post.slug}>
                        <Link
                            href={`/blog/${post.slug}`}
                            className='text-2xl font-semibold text-gray-800 dark:text-gray-200'
                        >
                            {post.frontmatter.title}
                        </Link>
                        <div className='text-gray-400 text-sm mt-2'>
                            {post.frontmatter.date}
                        </div>
                    </li>
                ))}
            </ul>
        </div>

            <div className='mt-8 fixed-bottom'>
                <Pagination
                    pageCount={pageCount}
                />
            </div>
        </>
    )
}