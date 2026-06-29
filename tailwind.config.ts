import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-barlow)', 'system-ui', 'sans-serif'],
        body: ['var(--font-source-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        shop: {
          bg: 'var(--shop-bg)',
          surface: 'var(--shop-surface)',
          raised: 'var(--shop-raised)',
          border: 'var(--shop-border)',
          accent: 'var(--shop-accent)',
          'accent-dark': 'var(--shop-accent-dark)',
          text: 'var(--shop-text)',
          muted: 'var(--shop-muted)',
          'header-bg': 'var(--shop-header-bg)',
          'header-surface': 'var(--shop-header-surface)',
          'header-border': 'var(--shop-header-border)',
          'header-text': 'var(--shop-header-text)',
          'header-muted': 'var(--shop-header-muted)',
        },
      },
    },
  },
  plugins: [],
}

export default config
