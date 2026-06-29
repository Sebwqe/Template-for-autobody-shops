import Link from 'next/link'
import { shop } from '@/lib/shop'

const links = [
  { href: '/', label: 'Home' },
  { href: '/collision', label: 'Collision' },
  { href: '/restorations', label: 'Restorations' },
  { href: '/rentals', label: 'Rentals' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-shop-header-border bg-shop-header-bg backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:h-16">
        <Link
          href="/"
          className="font-display text-lg font-bold uppercase tracking-tight text-shop-header-text"
        >
          {shop.name}
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-shop-header-muted transition-colors duration-150 hover:text-shop-header-text"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <a
          href={shop.phoneHref}
          className="hidden bg-shop-accent px-4 py-2 text-sm font-semibold text-black transition-colors duration-150 hover:bg-shop-accent-dark md:inline-flex"
        >
          {shop.phone}
        </a>
      </nav>
    </header>
  )
}
