import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { CafeLogoLoaderOverlay } from '@/components/ui/cafe-logo-loader-overlay';
import { LanguageProvider } from '@/components/language-provider';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ORANGE CAFÉ',
  description:
    'Order your favorite coffee, cold brew, tea, and pastries for pickup or delivery.',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'ORANGE CAFÉ',
    description:
      'Order your favorite coffee, cold brew, tea, and pastries for pickup or delivery.',
  },
};

export const viewport: Viewport = {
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
      dir="ltr"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body className="font-sans antialiased">
        <LanguageProvider>
          {children}
          <CafeLogoLoaderOverlay />
        </LanguageProvider>
      </body>
    </html>
  );
}
