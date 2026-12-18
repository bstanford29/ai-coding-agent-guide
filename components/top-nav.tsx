'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTours } from './tours';
import { Icon } from './icon';
import { Browse } from './sidebar';

function changeTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
  try {
    localStorage.setItem('field-guide-theme', root.dataset.theme);
  } catch {
    /* The current page can still change theme in a private window. */
  }
}

export function TopNav() {
  const path = usePathname();
  const { os } = useTours();
  return (
    <header className="masthead">
      <div className="nav-wrap">
        <Link href="/" className="wordmark">
          <span className="book-art" aria-hidden />
          Agent Field Guide
        </Link>
        <nav aria-label="Main" className="primary">
          <Link href="/day-1-wins" aria-current={path === '/day-1-wins' ? 'page' : undefined}>
            First lesson
          </Link>
          <Link href="/install" aria-current={path === '/install' ? 'page' : undefined}>
            <span className="nav-pixel claude" aria-hidden />
            Claude Code
          </Link>
          <Link href="/codex" aria-current={path === '/codex' ? 'page' : undefined}>
            <span className="nav-pixel codex" aria-hidden />
            Codex
          </Link>
          <Link className="video-link" href="/#tours">
            <Icon name="play" size={15} /> Videos
          </Link>
          <Browse className="all-link">
            All lessons <Icon name="down" size={15} />
          </Browse>
        </nav>
        <div className="nav-tools">
          <Browse search className="find" label="Search lessons">
            <Icon name="search" size={17} />
            <span>Search</span>
            <kbd>{os === 'windows' ? 'Ctrl K' : '⌘ K'}</kbd>
          </Browse>
          <button className="icon-btn night-switch" type="button" onClick={changeTheme}>
            <span className="in-day">
              <Icon name="moon" size={20} />
              <span className="sr-only">Use night theme</span>
            </span>
            <span className="in-night">
              <Icon name="sun" size={20} />
              <span className="sr-only">Use day theme</span>
            </span>
          </button>
          <Browse className="icon-btn menu-toggle" label="All lessons">
            <Icon name="menu" size={21} />
          </Browse>
        </div>
      </div>
    </header>
  );
}
