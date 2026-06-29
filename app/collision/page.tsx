import Link from 'next/link'
import TrustStrip from '@/components/trust-strip'
import { shop } from '@/lib/shop'

export default function CollisionPage() {
  const { collision } = shop.services

  return (
    <main>
      <section className="border-b border-shop-border bg-shop-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-shop-accent">Service</p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase text-shop-text md:text-5xl">
            {collision.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-shop-muted">{collision.summary}</p>
          <a
            href={shop.phoneHref}
            className="mt-8 inline-flex bg-shop-accent px-6 py-3.5 text-sm font-bold text-black hover:bg-shop-accent-dark"
          >
            Call after an accident · {shop.phone}
          </a>
        </div>
      </section>

      <TrustStrip />

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-bold uppercase text-shop-text">
              How it works
            </h2>
            <ol className="mt-6 space-y-4">
              {collision.points.map((point, i) => (
                <li key={point} className="flex gap-4 text-sm text-shop-muted">
                  <span className="font-display text-lg font-bold text-shop-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {point}
                </li>
              ))}
            </ol>
          </div>
          <div className="border border-shop-border bg-shop-raised p-6">
            <h2 className="font-display text-lg font-bold uppercase text-shop-text">
              Need a rental?
            </h2>
            <p className="mt-3 text-sm text-shop-muted">
              {collision.rentalNote}
            </p>
            <Link
              href="/rentals"
              className="mt-4 inline-block text-sm font-semibold text-shop-accent hover:underline"
            >
              View rental options →
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
