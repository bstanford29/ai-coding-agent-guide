import type { Metadata } from 'next';
import './globals.css';
import { SiteChrome } from '@/components/site-chrome';
import { initTheme } from '@/lib/appearance';

const title = 'Claude Code & Codex | Agent Field Guide';
const description =
  'Learn Claude Code and Codex with a ten-minute exercise, practical examples, and a guide to checking your work.';
const image = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Agent Field Guide. Claude Code and Codex on opposite shores of a mountain lake.',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://claude-code-guide-pied.vercel.app'),
  title: { default: title, template: '%s | Agent Field Guide' },
  description,
  openGraph: { title, description, type: 'website', images: [image] },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script id="field-guide-theme" dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
