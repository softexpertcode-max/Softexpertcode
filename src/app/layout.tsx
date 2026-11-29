import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { SplashScreen } from '@/components/ui/SplashScreen';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: { default: 'SoftExpertCode | Professional Software House Pakistan', template: '%s | SoftExpertCode' },
  description: 'SoftExpertCode — Pakistan ka premier software house. Web Development, AI Automation, SQA, Digital Marketing, aur Digital Growth services. Expert team, modern tech, real results.',
  keywords: ['software house pakistan', 'web development pakistan', 'AI automation', 'SQA testing', 'digital marketing pakistan', 'Next.js developer pakistan', 'softexpertcode'],
  authors: [{ name: 'SoftExpertCode' }],
  creator: 'SoftExpertCode',
  metadataBase: new URL('https://softexpertcode.com'),
  openGraph: {
    type: 'website', locale: 'en_US', url: 'https://softexpertcode.com',
    title: 'SoftExpertCode | Professional Software House Pakistan',
    description: 'We build digital products that actually work for your business. Web Dev, AI, SQA, Digital Marketing — based in Pakistan.',
    siteName: 'SoftExpertCode',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', title: 'SoftExpertCode | Software House Pakistan', description: 'Professional software house based in Pakistan.', images: ['/og-image.jpg'] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#185DFE" />
      </head>
      <body className={inter.variable}>
        <Providers>
          <SplashScreen />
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
