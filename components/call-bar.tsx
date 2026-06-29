import { shop } from '@/lib/shop'

export default function CallBar() {
  return (
    <a
      href={shop.phoneHref}
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-2 border-t border-shop-accent/30 bg-shop-accent py-3.5 text-sm font-bold text-black md:hidden"
    >
      Call now · {shop.phone}
    </a>
  )
}
