// Browser navigation for the single-file edition. Every lesson still renders
// its regular page component, including search, copy, and theme controls.
import { useLayoutEffect, useSyncExternalStore, type ComponentProps, type ComponentType } from 'react';
import { createRoot } from 'react-dom/client';
import { SiteChrome } from '@/components/site-chrome';
import { ALL_ROUTES } from '@/lib/nav';

type Page = { default: ComponentType; metadata?: { title: string } };
type LinkProps = ComponentProps<'a'> & { href: string; prefetch?: boolean };

function subscribe(refresh: () => void) {
  window.addEventListener('hashchange', refresh);
  return () => window.removeEventListener('hashchange', refresh);
}

function address() {
  const hash = location.hash.slice(1);
  // Support bookmarks saved from the original standalone edition.
  if (hash.startsWith('lesson-')) {
    const [name, anchor] = hash.slice(7).split('--');
    const route = ALL_ROUTES.find((r) => r.href.slice(1).replaceAll('/', '-') === name);
    return (route?.href ?? '/') + (anchor ? '#' + anchor : '');
  }
  return hash.startsWith('/') ? hash : '/';
}

export function usePathname() {
  return useSyncExternalStore(subscribe, address).split('#')[0];
}

function scrollToAnchor(anchor?: string) {
  const destination = anchor && document.getElementById(anchor);
  if (destination) {
    if (destination instanceof HTMLDetailsElement) destination.open = true;
    destination.scrollIntoView({ block: 'start' });
    return;
  }
  if (!anchor) {
    window.scrollTo(0, 0);
    document.getElementById('content')?.focus({ preventScroll: true });
  }
}

// Only internal Next links need translation. Ordinary web and download links
// in the lessons pass through the browser unchanged.
export default function GuideLink({ href, onClick, ...props }: LinkProps) {
  delete props.prefetch;
  return (
    <a
      {...props}
      href={'#' + href}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !event.metaKey && !event.ctrlKey && href === address()) {
          event.preventDefault();
          requestAnimationFrame(() => scrollToAnchor(href.split('#')[1]));
        }
      }}
    />
  );
}

export function start(pages: Record<string, Page>) {
  const homeTitle = document.title;
  const mount = document.getElementById('guide')!;
  // Keep the skip link on the current lesson.
  mount.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('.skip-link')) {
      event.preventDefault();
      document.getElementById('content')?.focus();
      window.scrollTo(0, 0);
    }
  });
  function Guide() {
    const [route, anchor] = useSyncExternalStore(subscribe, address).split('#');
    const current = pages[route] ?? pages['/'];
    const Lesson = current.default;
    useLayoutEffect(() => {
      document.title = current.metadata?.title ? current.metadata.title + ' | Agent Field Guide' : homeTitle;
      scrollToAnchor(anchor);
    }, [current, anchor]);
    return (
      <SiteChrome>
        <Lesson key={route} />
      </SiteChrome>
    );
  }
  createRoot(mount).render(<Guide />);
}
