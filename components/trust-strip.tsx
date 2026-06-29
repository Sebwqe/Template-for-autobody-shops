import { shop } from '@/lib/shop'

export default function TrustStrip() {
  return (
    <div className="border-y border-shop-border bg-shop-raised">
      <ul className="mx-auto flex max-w-6xl gap-x-6 gap-y-2 overflow-x-auto px-4 py-4 text-[11px] font-medium uppercase tracking-wide text-shop-muted md:flex-wrap md:justify-center">
        {shop.certifications.map((item) => (
          <li key={item} className="flex shrink-0 items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-shop-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
