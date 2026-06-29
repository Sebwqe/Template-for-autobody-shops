import type { Metadata } from 'next'
import { Barlow_Condensed, Source_Sans_3 } from 'next/font/google'
import Nav from '@/components/nav'
import Footer from '@/components/footer'
import CallBar from '@/components/call-bar'
import { shop } from '@/lib/shop'
import './globals.css'

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  variable: '--font-barlow',
  weight: ['500', '600', '700'],
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  variable: '--font-source-sans',
  weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: `${shop.name} | Collision Repair ${shop.address.city} ${shop.address.state}`,
  description: shop.description,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoRepair',
    name: shop.name,
    telephone: shop.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: shop.address.street,
      addressLocality: shop.address.city,
      addressRegion: shop.address.state,
      postalCode: shop.address.zip,
      addressCountry: 'US',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '18:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: 'Saturday',
        opens: '09:00',
        closes: '12:00',
      },
    ],
  }

  return (
    <html lang="en" className={`${barlow.variable} ${sourceSans.variable}`}>
      <body>
        <div className="shop-site min-h-screen pb-16 font-body text-shop-text md:pb-0">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          />
          <Nav />
          {children}
          <Footer />
          <CallBar />
        </div>
      </body>
    </html>
  )
}
