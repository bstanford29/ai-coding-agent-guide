'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_GROUPS, productLabel, tierColor } from '@/lib/nav';
import type { NavRoute, Product, Tier } from '@/lib/nav';

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <>
      <aside
        id="mobile-navigation"
        aria-label="Mobile primary navigation"
        aria-hidden={!isOpen}
        className={[
          'fixed z-40 top-[56px] left-0 bottom-0 w-[280px] overflow-y-auto',
          'bg-[#0b0b0b] border-r border-[var(--color-border)]',
          'transition-transform duration-200 ease-out md:hidden',
          isOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        {isOpen && <NavContent key={pathname} pathname={pathname} onClose={onClose} />}
      </aside>

      <aside
        aria-label="Primary navigation"
        className="hidden md:block fixed z-40 top-[56px] left-0 bottom-0 w-[280px] overflow-y-auto bg-[#0b0b0b] border-r border-[var(--color-border)]"
      >
        <NavContent key={pathname} pathname={pathname} onClose={onClose} />
      </aside>
    </>
  );
}

function searchText(route: NavRoute) {
  return [productLabel(route.product), route.label, route.subtitle, route.href, route.keywords]
    .join(' ')
    .toLowerCase();
}

function NavContent({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const current = useRef<HTMLAnchorElement>(null);
  const [query, setQuery] = useState('');
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const groups = NAV_GROUPS.map((group) => ({
    ...group,
    routes: group.routes.filter((route) => terms.every((term) => searchText(route).includes(term))),
  })).filter((group) => group.routes.length);
  const count = groups.reduce((n, group) => n + group.routes.length, 0);

  useEffect(() => {
    const link = current.current;
    const drawer = link?.closest('aside');
    if (!link || !drawer || !drawer.clientHeight) return;
    // Move only the lesson list, so the article keeps its scroll position.
    if (
      link.offsetTop < drawer.scrollTop + 76 ||
      link.offsetTop + link.offsetHeight > drawer.scrollTop + drawer.clientHeight
    ) {
      drawer.scrollTop = link.offsetTop - drawer.clientHeight / 2;
    }
    if (drawer.id === 'mobile-navigation') link.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <nav aria-label="Lessons" className="px-5 pb-6">
      <div className="sticky top-0 z-10 bg-[#0b0b0b] py-4">
        <input
          type="search"
          aria-label="Find a lesson"
          placeholder="Find a lesson"
          autoComplete="off"
          className="w-full rounded-md bg-[#151515] border border-[#383838] px-3 py-2.5 text-base md:text-sm text-white placeholder:text-[#aaa] [color-scheme:dark]"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            e.currentTarget.closest('aside')?.scrollTo(0, 0);
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && query) {
              e.stopPropagation();
              setQuery('');
            }
          }}
        />
        <div role="status" className="text-xs text-[#bbb] not-empty:pt-2">
          {terms.length > 0 &&
            (count ? count + (count === 1 ? ' lesson' : ' lessons') : 'No matches. Try a shorter term.')}
        </div>
      </div>
      {groups.map((group) => (
        <div className="mb-6" key={`${group.product}-${group.title}`}>
          <GroupHeader product={group.product} tier={group.tier} title={group.title} kicker={group.kicker} />
          <ul className="mt-2 space-y-0.5">
            {group.routes.map((route) => {
              const active = pathname === route.href;
              const dim = route.status === 'coming-soon';
              return (
                <li key={route.href} data-search={searchText(route)}>
                  <Link
                    ref={active ? current : undefined}
                    href={dim ? '#' : route.href}
                    onClick={(e) => {
                      if (dim) e.preventDefault();
                      else {
                        setQuery('');
                        onClose();
                      }
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={[
                      'block scroll-mt-28 px-3 py-2 rounded text-[13px] border-l-2 transition-colors',
                      active
                        ? 'text-white bg-[#161616] border-l-[color:var(--color-primary)]'
                        : 'text-[#bbbbbb] border-l-transparent hover:text-white hover:bg-[#121212]',
                      dim ? 'opacity-40 cursor-not-allowed' : '',
                    ].join(' ')}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{route.label}</span>
                      {dim && (
                        <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-wider text-[#949494] shrink-0">
                          soon
                        </span>
                      )}
                    </div>
                    {route.subtitle && (
                      <div className="text-[11px] text-[#949494] mt-0.5">{route.subtitle}</div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function GroupHeader({
  product,
  tier,
  title,
  kicker,
}: {
  product: Product;
  tier: Tier;
  title: string;
  kicker: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-2 px-2">
      <div className="flex items-center gap-2">
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: tierColor(tier) }}
          aria-hidden
        />
        <h3 className="font-[family-name:var(--font-display)] text-[10px] font-bold uppercase tracking-[0.15em] text-[#aaa]">
          {title}
        </h3>
      </div>
      <span className="font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.1em] text-[#919191]">
        {product === 'shared' ? kicker : productLabel(product)}
      </span>
    </div>
  );
}
