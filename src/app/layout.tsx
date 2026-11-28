import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'SoftExpertCode | Professional Software House Pakistan',
    template: '%s | SoftExpertCode',
  },
  description: 'SoftExpertCode is a premier software house in Pakistan offering Web Development, AI Automation, SQA, Digital Marketing, Social Media Management, and Digital Growth services.',
  keywords: ['software house pakistan', 'web development', 'AI automation', 'SQA testing', 'digital marketing', 'Next.js development', 'softexpertcode'],
  authors: [{ name: 'SoftExpertCode' }],
  creator: 'SoftExpertCode',
  publisher: 'SoftExpertCode',
  metadataBase: new URL('https://softexpertcode.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://softexpertcode.com',
    title: 'SoftExpertCode | Professional Software House Pakistan',
    description: 'Premier software house delivering cutting-edge web development, AI automation, SQA, and digital marketing solutions.',
    siteName: 'SoftExpertCode',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'SoftExpertCode' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SoftExpertCode | Professional Software House Pakistan',
    description: 'Premier software house delivering cutting-edge solutions.',
    images: ['/og-image.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#3B5BFF" />
      </head>
      <body className={inter.className}>
        <Providers>
          <CustomCursor />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
