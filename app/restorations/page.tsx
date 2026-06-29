import { shop } from '@/lib/shop'

export default function RestorationsPage() {
  const { restorations } = shop.services

  return (
    <main>
      <section className="border-b border-shop-border bg-shop-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-shop-accent">Specialty</p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase text-shop-text md:text-5xl">
            {restorations.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-shop-muted">{restorations.summary}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid gap-3 sm:grid-cols-2">
          {restorations.items.map((item) => (
            <article
              key={item.title}
              className="border border-shop-border bg-shop-surface p-6 transition-colors duration-150 hover:border-shop-accent/30"
            >
              <h2 className="font-display text-lg font-bold uppercase text-shop-text">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-shop-muted">{item.desc}</p>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm text-shop-muted">
          Also ask about{' '}
          <span className="text-shop-text">{shop.services.specialty.title}</span> — a local favorite.
        </p>
      </section>
    </main>
  )
}
