import { shop } from '@/lib/shop'

export default function Footer() {
  return (
    <footer className="border-t border-shop-border bg-shop-surface">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-lg font-bold uppercase text-shop-text">{shop.name}</p>
          <p className="mt-2 text-sm text-shop-muted">
            {shop.address.street}
            <br />
            {shop.address.city}, {shop.address.state} {shop.address.zip}
          </p>
          <a href={shop.phoneHref} className="mt-3 inline-block text-sm font-semibold text-shop-accent">
            {shop.phone}
          </a>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-shop-muted">Hours</p>
          <p className="mt-2 text-sm text-shop-text">{shop.hours.weekdays}</p>
          <p className="text-sm text-shop-text">{shop.hours.saturday}</p>
          <p className="text-sm text-shop-muted">{shop.hours.sunday}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-shop-muted">Services</p>
          <ul className="mt-2 space-y-1 text-sm text-shop-muted">
            <li><a href="/collision" className="hover:text-shop-accent">Collision repair</a></li>
            <li><a href="/restorations" className="hover:text-shop-accent">Custom & restorations</a></li>
            <li><a href="/rentals" className="hover:text-shop-accent">Car & truck rentals</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-shop-border px-4 py-4 text-center text-xs text-shop-muted">
        © {new Date().getFullYear()} {shop.name} · Concept site by Alzivo
      </div>
    </footer>
  )
}
