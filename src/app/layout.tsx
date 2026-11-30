import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://bruno-entringer.vercel.app'),
  title: 'Product Manager & Product Designer — Bruno Entringer',
  description: '7+ anos | Churn -21% (edtech) • AOV +27% (food tech) • Base +40% (white-label) | Amplitude, BigQuery, SQL, Figma, Service Design | PT/EN/DE',
  keywords: ['Product Manager', 'Product Designer', 'Product Strategy', 'Design Systems', 'Service Design', 'Product Analytics', 'A/B Testing', 'Figma', 'Amplitude', 'BigQuery', 'SQL', 'Portfolio'],
  authors: [{ name: 'Bruno Entringer' }],
  creator: 'Bruno Entringer',
  publisher: 'Bruno Entringer',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://bruno-entringer.vercel.app',
    title: 'Product Manager & Product Designer — Bruno Entringer',
    description: '7+ anos | Churn -21% (edtech) • AOV +27% (food tech) • Base +40% (white-label) | Amplitude, BigQuery, SQL, Figma, Service Design | PT/EN/DE',
    siteName: 'Bruno Entringer — Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Bruno Entringer — Product Manager & Product Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Product Manager & Product Designer — Bruno Entringer',
    description: '7+ anos | Churn -21% • AOV +27% • Base +40% | Amplitude, BigQuery, SQL, Figma, Service Design',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  other: {
    'theme-color': '#141A24',
  },
};

export const viewport: Viewport = {
  themeColor: '#141A24',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Person',
                  name: 'Bruno Entringer',
                  url: 'https://bruno-entringer.vercel.app',
                  image: 'https://bruno-entringer.vercel.app/og-image.png',
                  sameAs: [
                    'https://www.linkedin.com/in/entringerbru',
                    'https://github.com/brunoentringer',
                  ],
                  jobTitle: ['Product Manager', 'Product Designer'],
                  knowsAbout: [
                    'Product Strategy',
                    'Product Discovery',
                    'Design Systems',
                    'Service Design',
                    'Product Analytics',
                    'A/B Testing',
                    'SQL',
                    'Figma',
                    'Amplitude',
                    'BigQuery',
                  ],
                  worksFor: {
                    '@type': 'Organization',
                    name: 'Freelance / Consulting',
                  },
                },
                {
                  '@type': 'WebSite',
                  url: 'https://bruno-entringer.vercel.app',
                  name: 'Bruno Entringer — Portfolio',
                  potentialAction: {
                    '@type': 'SearchAction',
                    target: 'https://bruno-entringer.vercel.app/search?q={search_term_string}',
                    'query-input': 'required name=search_term_string',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-semantic-background text-semantic-text-primary font-body antialiased">
        {children}
      </body>
    </html>
  );
}