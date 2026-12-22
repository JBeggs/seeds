import type { Metadata, Viewport } from 'next'
import { cookies } from 'next/headers'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import { AuthProvider } from '@/contexts/AuthContext'
import { ToastProvider } from '@/contexts/ToastContext'
import { CartProvider } from '@/contexts/CartContext'
import { CompanyProvider } from '@/contexts/CompanyContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import {
  DEFAULT_THEME,
  THEMES,
  THEME_BOOTSTRAP_SCRIPT,
  type Theme,
} from '@/contexts/theme-config'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { CookieConsentBanner } from '@/components/layout/CookieConsentBanner'
import { getCompany } from '@/lib/company'
import { resolveLocale } from '@/lib/locale'
import { themeFontClasses } from '@/lib/theme-fonts'
import { resolveMetadataBaseUrl } from '@/lib/site-url'
import { SITE_SEO } from '@/lib/storefront-copy'


/** Default Greenhouse — `--color-bg` / `--color-text` (see PLAN-07-SEEDS.md) */
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F3FAF4' },
    { media: '(prefers-color-scheme: dark)', color: '#1A2E1F' },
  ],
}

export async function generateMetadata(): Promise<Metadata> {
  const metadataBase = resolveMetadataBaseUrl()
  const ogImagePath = '/api/og-default'
  const openGraphImages = [{ url: ogImagePath }]

  return {
    metadataBase,
    alternates: {
      canonical: './',
    },
    title: SITE_SEO.title,
    description: SITE_SEO.description,
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: '/apple-touch-icon.png',
    },
    openGraph: {
      title: SITE_SEO.openGraph.title,
      description: SITE_SEO.openGraph.description,
      type: SITE_SEO.openGraph.type,
      locale: SITE_SEO.openGraph.locale,
      images: openGraphImages,
    },
    twitter: {
      card: 'summary_large_image',
      title: SITE_SEO.openGraph.title,
      description: SITE_SEO.openGraph.description,
      images: [ogImagePath],
    },
  }
}

function readThemeCookie(value: string | undefined): Theme {
  if (value && (THEMES as readonly string[]).includes(value)) return value as Theme
  return DEFAULT_THEME
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [cookieStore, company] = await Promise.all([cookies(), getCompany()])
  const initialTheme = readThemeCookie(cookieStore.get('site_theme')?.value)
  const { htmlVariables, bodyClassName } = themeFontClasses(initialTheme)

  return (
    <html
      lang={resolveLocale(company)}
      data-theme={initialTheme}
      className={htmlVariables}
      data-scroll-behavior="smooth"
    >
      <head>
        <meta name="format-detection" content="telephone=no" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* No-flash theme bootstrap: runs synchronously before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }} />
      </head>
      <body className={`${bodyClassName} antialiased bg-bg`}>
        <ThemeProvider initialTheme={initialTheme}>
          <CompanyProvider company={company}>
            <ToastProvider>
              <AuthProvider>
                <CartProvider>
                  <div className="min-h-screen flex flex-col">
                    <Header />
                    <main className="flex-1">{children}</main>
                    <Footer />
                  </div>
                  <CookieConsentBanner />
                </CartProvider>
              </AuthProvider>
            </ToastProvider>
          </CompanyProvider>
        </ThemeProvider>
        <SpeedInsights />
      </body>
    </html>
  )
}
