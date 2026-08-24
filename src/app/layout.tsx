import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { LoadingScreen } from '@/components/LoadingScreen';
import { SanityLive } from '@/sanity/live';
import { VisualEditing } from 'next-sanity/visual-editing';
import { draftMode } from 'next/headers';
import { sanityFetch } from '@/sanity/live';
import { GET_SITE_SETTINGS } from '@/sanity/queries';

const inter = Inter({ subsets: ['latin'] });
const poppins = Poppins({ 
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['400', '500', '600', '700', '800', '900']
});

export const metadata: Metadata = {
  title: 'Jabalpur Division Cricket Association | JDCA',
  description: 'The official digital presence of Jabalpur Division Cricket Association (JDCA). Dedicated to developing and promoting cricket across the Jabalpur Division, Madhya Pradesh.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: siteSettings } = await sanityFetch({ query: GET_SITE_SETTINGS });

  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${poppins.variable} antialiased selection:bg-sky-600 selection:text-white`}>
        <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-white to-green-600 sticky top-0 z-50 shadow-sm" />
        <LoadingScreen />
        <SmoothScroll>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Footer settings={siteSettings as any} />
        </SmoothScroll>
        <SanityLive />
        {(await draftMode()).isEnabled && <VisualEditing />}
      </body>
    </html>
  );
}
