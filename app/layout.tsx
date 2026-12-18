import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SiteChrome } from '@/components/site-chrome';

const inter = Inter({
  variable: '--font-body',
  subsets: ['latin'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

const description =
  'Turn meeting notes into a one-page brief with Claude Code or Codex. Learn what to approve, how to check the result and when to use each tool.';
const image = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'AI Coding Agent Guide. Your first ten minutes with Claude Code or Codex.',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://claude-code-guide-pied.vercel.app'),
  title: {
    default: 'AI Coding Agent Guide',
    template: '%s - AI Coding Agent Guide',
  },
  description,
  openGraph: {
    title: 'AI Coding Agent Guide',
    description,
    type: 'website',
    images: [image],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Coding Agent Guide',
    description,
    images: [image],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="bg-[#0a0a0a] text-white antialiased min-h-full">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
