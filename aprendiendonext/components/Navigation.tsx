import Link from 'next/link';
import styles from './Navigation.module.css';

export default function Navigation() {
  return (
    <nav className="container mx-auto flex gap-1 mt-4">
      <Link href="/" className={`text-white hover:underline ${styles.linkCustom}`}>Home</Link>
      <Link href="/about" className={`text-white hover:underline ${styles.linkCustom}`}>About</Link>
      <Link href="/about/Projects" className={`text-white hover:underline ${styles.linkCustom}`}>Projects</Link>
      <Link href="/photos" className={`text-white hover:underline ${styles.linkCustom}`}>Photos</Link>
      <Link href="/blog" className={`text-white hover:underline ${styles.linkCustom}`}>Blog</Link>
    </nav>
  );
}
