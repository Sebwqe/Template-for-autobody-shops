import Image from 'next/image'
import Link from 'next/link'
import TrustStrip from '@/components/trust-strip'
import { shop } from '@/lib/shop'

export default function HomePage() {
  const { collision, restorations, rentals } = shop.services

  return (
    <main>
      {/* Hero — billboard + intro */}
      <section className="border-b border-shop-border bg-shop-bg">
        <div className="relative w-full overflow-hidden border-b border-shop-border bg-white">
          <Image
            src="/billboard-header.png"
            alt={`${shop.name} billboard`}
            width={1200}
            height={675}
            priority
            className="mx-auto h-auto w-full max-w-6xl object-contain"
          />
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:items-center md:py-16">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-shop-muted">
              {shop.address.city} · Est. {shop.established}
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-shop-text md:text-5xl lg:text-6xl">
              In an accident?
              <span className="block text-shop-accent">We fix it right.</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-shop-muted">
              {shop.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={shop.phoneHref}
                className="inline-flex bg-shop-accent px-6 py-3.5 text-sm font-bold text-black transition-colors duration-150 hover:bg-shop-accent-dark"
              >
                Call {shop.phone}
              </a>
              <Link
                href="/contact"
                className="inline-flex border border-shop-border px-6 py-3.5 text-sm font-semibold text-shop-text transition-colors duration-150 hover:border-shop-text"
              >
                Get an estimate
              </Link>
            </div>
          </div>

          <div className="border border-shop-border bg-shop-surface p-6">
            <p className="font-display text-sm font-semibold uppercase text-shop-text">
              {rentals.title}
            </p>
            <p className="mt-2 text-sm text-shop-muted">
              {rentals.summary}
            </p>
            <p className="mt-4 text-xs text-shop-muted">
              {shop.address.area} · {shop.address.street}, {shop.address.city}
            </p>
          </div>
        </div>
      </section>

      <TrustStrip />

      {/* Services bento */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h2 className="font-display text-2xl font-bold uppercase tracking-tight text-shop-text md:text-3xl">
          What we do
        </h2>
        <div className="mt-8 grid gap-3 md:auto-rows-[minmax(10rem,auto)] md:grid-cols-12">
          <Link
            href="/collision"
            className="group flex flex-col justify-between border border-shop-border bg-shop-surface p-6 transition-colors duration-150 hover:border-shop-accent/40 md:col-span-7 md:row-span-2 md:p-8"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-shop-accent">
                Primary service
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-shop-text">
                {collision.title}
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-shop-muted">
                {collision.summary}
              </p>
            </div>
            <span className="mt-6 text-sm font-semibold text-shop-accent group-hover:underline">
              Insurance & estimates →
            </span>
          </Link>

          <Link
            href="/restorations"
            className="group border border-shop-border bg-shop-surface p-6 transition-colors duration-150 hover:border-shop-accent/40 md:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-shop-accent">
              Specialty
            </p>
            <h3 className="mt-2 font-display text-xl font-bold uppercase text-shop-text">
              {restorations.title}
            </h3>
            <p className="mt-2 text-sm text-shop-muted">{restorations.summary}</p>
          </Link>

          <Link
            href="/rentals"
            className="group border border-shop-border bg-shop-surface p-6 transition-colors duration-150 hover:border-shop-accent/40 md:col-span-5"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-shop-accent">
              On property
            </p>
            <h3 className="mt-2 font-display text-xl font-bold uppercase text-shop-text">
              {rentals.title}
            </h3>
            <p className="mt-2 text-sm text-shop-muted">{rentals.summary}</p>
          </Link>
        </div>
      </section>

      {/* Why us */}
      <section className="border-t border-shop-border bg-shop-surface">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase text-shop-text">
              Why drivers choose us
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-shop-muted">
              When you come to {shop.name}, you get a friendly, professional staff that walks you
              through the claim, the estimate, and the repair — with a lifetime warranty on the work.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {collision.points.map((point) => (
              <li key={point} className="border border-shop-border bg-shop-raised p-4 text-sm text-shop-muted">
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Location CTA */}
      <section className="border-t border-shop-border">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold uppercase text-shop-text">
              Visit the shop
            </h2>
            <p className="mt-2 text-sm text-shop-muted">
              {shop.address.area} · {shop.address.street}, {shop.address.city}
            </p>
          </div>
          <Link
            href="/contact"
            className="bg-shop-accent px-6 py-3 text-sm font-bold text-black hover:bg-shop-accent-dark"
          >
            Directions & hours
          </Link>
        </div>
      </section>
    </main>
  )
}
