'use client'
import {useSearchParams, usePathname} from 'next/navigation';
import Link from "next/link";

export default function Pagination({pageCount}){
    const searchParams = useSearchParams();
    const page = Number(searchParams.get('page') ?? 1);
    const pathname = usePathname();
    const pages = [];
    for(let i = 1; i <= pageCount; i++){
        pages.push(i);
    }
    return(
        <>
            <ul className="flex justify-center space-x-4 font-mono text-lg">
                {pages.map(pageNumber => {
                    const params = new URLSearchParams(searchParams.toString());
                    params.set('page', pageNumber.toString());
                    return (
                        <li key={pageNumber}>
                            <Link 
                                className={`${pageNumber === page ? 'decoration-gray-400 underline-offset-4 underline decoration-4' : ''} text-gray-500 dark:text-gray-400`} 
                                href={`${pathname}?${params.toString()}`}
                            >
                                {pageNumber}
                            
                            </Link>
                        </li>
                    )
                })}
            </ul>
        
        </>
    )
} 