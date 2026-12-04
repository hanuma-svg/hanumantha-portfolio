import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { profile } from '@/data/portfolio';
import './globals.css';

const siteTitle = `${profile.name} — ${profile.headline}`;
const siteDescription =
  'Portfolio of Hanumantha L., a third-year Computer Science student at PES University building full-stack web apps, database-backed APIs, and AI workflow prototypes.';

export const metadata: Metadata = {
  metadataBase: new URL(profile.links.portfolio),
  title: siteTitle,
  description: siteDescription,
  authors: [{ name: profile.name, url: profile.links.github }],
  creator: profile.name,
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Hanumantha L',
    'Full-Stack Developer',
    'Backend Engineering',
    'AI Engineering',
    'PES University',
    'Next.js',
    'TypeScript',
    'Python',
    'PostgreSQL',
    'Supabase',
    'Bengaluru',
  ],
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: profile.links.portfolio,
    siteName: 'Hanumantha L. Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafafa' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable} scroll-smooth`}
    >
      <body className="font-sans min-h-screen bg-[#fafafa] text-zinc-900 dark:bg-[#09090b] dark:text-zinc-100 antialiased transition-colors duration-150">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-3 focus:py-2 focus:rounded-md focus:bg-zinc-900 focus:text-zinc-50 dark:focus:bg-zinc-100 dark:focus:text-zinc-950 focus:text-xs focus:font-mono"
          >
            Skip to content
          </a>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main id="main-content" className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-6">
              {children}
            </main>
            <div className="max-w-4xl w-full mx-auto px-5 sm:px-6">
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
