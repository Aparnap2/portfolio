import './globals.css';
import { instrumentSerif, inter, jetBrainsMono } from './fonts';
import SiteHeader from './component/layout/SiteHeader';
import { Footer } from './component/footer';

const SITE_URL = 'https://aparnapradhanportfolio.netlify.app';
const SITE_NAME = 'Aparna Pradhan';
const SITE_TITLE = 'Aparna Pradhan — Document-to-Outcome & Agentic Data Systems';
const SITE_DESCRIPTION =
  'End-to-end intelligent business systems that turn messy inputs — documents, emails, WhatsApp photos, APIs, and events — into verified, completed business outcomes.';
const SOCIAL_IMAGE_ALT = 'Aparna Pradhan — Document-to-Outcome Automation';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s · Aparna Pradhan',
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'AI workflow systems',
    'AI engineer',
    'applied AI',
    'agentic AI',
    'LangGraph',
    'workflow automation',
    'AI architecture',
    'human-in-the-loop',
    'auditable AI',
  ],
  authors: [
    {
      name: 'Aparna Pradhan',
      url: 'https://www.linkedin.com/in/aparna-pradhan-06b882215/',
    },
  ],
  creator: 'Aparna Pradhan',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: SOCIAL_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon.ico'],
  },
  manifest: '/manifest.webmanifest',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#f7f5f0',
  colorScheme: 'light',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable} ${jetBrainsMono.variable}`}>
      <body className={`${inter.className} antialiased`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <a className="mobile-floating-cta btn btn-primary btn-sm" href="/#contact">
          Discuss your AI project →
        </a>
        <Footer />
      </body>
    </html>
  );
}
