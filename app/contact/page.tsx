import { shop } from '@/lib/shop'

export default function ContactPage() {
  return (
    <main>
      <section className="border-b border-shop-border bg-shop-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-shop-accent">Contact</p>
          <h1 className="mt-3 font-display text-4xl font-bold uppercase text-shop-text md:text-5xl">
            Visit or call
          </h1>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2">
        <div className="space-y-8">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-shop-muted">Phone</h2>
            <a
              href={shop.phoneHref}
              className="mt-2 block font-display text-3xl font-bold text-shop-accent"
            >
              {shop.phone}
            </a>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-shop-muted">Address</h2>
            <p className="mt-2 text-shop-text">
              {shop.address.street}
              <br />
              {shop.address.city}, {shop.address.state} {shop.address.zip}
            </p>
            <p className="mt-1 text-sm text-shop-muted">{shop.address.area}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest text-shop-muted">Hours</h2>
            <p className="mt-2 text-sm text-shop-text">{shop.hours.weekdays}</p>
            <p className="text-sm text-shop-text">{shop.hours.saturday}</p>
            <p className="text-sm text-shop-muted">{shop.hours.sunday}</p>
          </div>
        </div>

        <div className="border border-shop-border bg-shop-raised p-6">
          <h2 className="font-display text-lg font-bold uppercase text-shop-text">
            Request an estimate
          </h2>
          <p className="mt-2 text-sm text-shop-muted">
            Concept form — on the live site this would email the shop or connect to their CRM.
          </p>
          <form className="mt-6 space-y-4" action="#">
            <input
              type="text"
              placeholder="Your name"
              className="w-full border border-shop-border bg-shop-bg px-3 py-2.5 text-sm text-shop-text placeholder:text-shop-muted"
            />
            <input
              type="tel"
              placeholder="Phone"
              className="w-full border border-shop-border bg-shop-bg px-3 py-2.5 text-sm text-shop-text placeholder:text-shop-muted"
            />
            <textarea
              placeholder="What happened to your vehicle?"
              rows={4}
              className="w-full border border-shop-border bg-shop-bg px-3 py-2.5 text-sm text-shop-text placeholder:text-shop-muted"
            />
            <button
              type="submit"
              className="w-full bg-shop-accent py-3 text-sm font-bold text-black hover:bg-shop-accent-dark"
            >
              Send message
            </button>
          </form>
        </div>
      </section>
    </main>
  )
}
