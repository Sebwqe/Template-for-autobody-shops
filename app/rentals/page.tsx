import Link from 'next/link'
import { shop } from '@/lib/shop'

export default function RentalsPage() {
  const { rentals } = shop.services

  return (
    <main>
      <section className="border-b border-shop-border bg-shop-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-shop-accent">On-site</p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase text-shop-text md:text-5xl">
            {rentals.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-shop-muted">{rentals.summary}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {rentals.items.map((item) => (
            <article key={item.title} className="border border-shop-border bg-shop-raised p-8">
              <h2 className="font-display text-2xl font-bold uppercase text-shop-text">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-shop-muted">{item.desc}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm text-shop-muted">
          Getting collision work done?{' '}
          <Link href="/collision" className="font-semibold text-shop-accent">
            See collision repair →
          </Link>
        </p>
      </section>
    </main>
  )
}
