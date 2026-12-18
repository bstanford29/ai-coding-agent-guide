import Link from 'next/link';
import type { ReactNode } from 'react';
import { TopNav } from './top-nav';
import { LibraryProvider } from './sidebar';
import { TourProvider } from './tours';
import { Icon } from './icon';

export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <TourProvider>
      <LibraryProvider>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        <TopNav />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <footer className="colophon">
          <div className="wrap">
            <div>
              <Link href="/" className="wordmark">
                <span className="book-art" aria-hidden />
                Agent Field Guide
              </Link>
              <p>
                An independent guide by{' '}
                <a href="https://brandonstanford.ai" target="_blank" rel="noopener noreferrer">
                  Brandon Stanford
                </a>
                .
              </p>
            </div>
            <nav aria-label="More in the guide">
              <Link href="/mac">Mac videos</Link>
              <Link href="/windows">Windows videos</Link>
              <Link href="/choose">Compare tools</Link>
              <Link href="/demo">Teach a colleague</Link>
              <Link href="/resources">
                Official resources <Icon name="arrow" size={15} />
              </Link>
            </nav>
          </div>
        </footer>
      </LibraryProvider>
    </TourProvider>
  );
}
