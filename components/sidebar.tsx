'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { ALL_ROUTES, NAV_GROUPS, productLabel, type Product, type NavRoute } from '@/lib/nav';
import { Icon } from './icon';

type Filter = Product | 'all';
type Request = { filter: Filter; search: boolean };
const OpenLibrary = createContext<(r: Request) => void>(() => {});
export function Browse({
  children,
  filter = 'all',
  label,
  search = false,
  className,
}: {
  children: ReactNode;
  filter?: Filter;
  label?: string;
  search?: boolean;
  className?: string;
}) {
  const open = useContext(OpenLibrary);
  return (
    <button
      type="button"
      className={className}
      aria-label={label}
      aria-haspopup="dialog"
      onClick={(event) => {
        // Pointer clicks in WebKit don't always focus a button before showModal.
        event.currentTarget.focus({ preventScroll: true });
        open({ filter, search });
      }}
    >
      {children}
    </button>
  );
}

export function LibraryProvider({ children }: { children: ReactNode }) {
  const [request, open] = useState<Request | null>(null);
  useEffect(() => {
    function hotkey(e: KeyboardEvent) {
      if (
        e.defaultPrevented ||
        e.altKey ||
        document.querySelector('dialog[open]') ||
        (e.target instanceof HTMLElement && e.target.closest('input,textarea,select,[contenteditable]'))
      )
        return;
      if ((e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        e.preventDefault();
        open({ filter: 'all', search: true });
      }
    }
    document.addEventListener('keydown', hotkey);
    return () => document.removeEventListener('keydown', hotkey);
  }, []);
  return (
    <OpenLibrary.Provider value={open}>
      {children}
      {request && <Library {...request} dismiss={() => open(null)} />}
    </OpenLibrary.Provider>
  );
}

const filters = ['all', 'claude', 'codex', 'shared'] as const;
function match(route: NavRoute, terms: string[]) {
  const value = [productLabel(route.product), route.label, route.subtitle, route.href, route.keywords]
    .join(' ')
    .toLowerCase();
  return terms.every((t) => value.includes(t));
}

function Library({ filter: initial, search, dismiss }: Request & { dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null),
    field = useRef<HTMLInputElement>(null),
    list = useRef<HTMLElement>(null);
  const [query, setQuery] = useState(''),
    [filter, setFilter] = useState<Filter>(initial);
  const pathname = usePathname();
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const groups = NAV_GROUPS.map((g) => ({
    ...g,
    routes: g.routes.filter((r) => (filter === 'all' || r.product === filter) && match(r, terms)),
  })).filter((g) => g.routes.length);
  const count = groups.reduce((n, g) => n + g.routes.length, 0);
  useEffect(() => {
    const modal = dialog.current!;
    modal.showModal();
    if (search) field.current?.focus();
    else {
      modal.querySelector<HTMLButtonElement>('[aria-pressed=true]')?.focus();
      list.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' });
    }
    return () => modal.close();
  }, [search]);
  function close() {
    // Consume the request now. The native close event may arrive after the next shortcut.
    dialog.current?.close();
    dismiss();
  }
  function change(text: string, f: Filter) {
    setQuery(text);
    setFilter(f);
    list.current?.scrollTo(0, 0);
  }
  return (
    <dialog
      ref={dialog}
      className="library modal"
      aria-labelledby="library-title"
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && query) {
          e.preventDefault();
          change('', filter);
          field.current?.focus();
          return;
        }
        const rows = Array.from(list.current?.querySelectorAll<HTMLAnchorElement>('a') ?? []);
        if (e.key === 'Enter' && e.target === field.current) {
          // Closing the dialog restores focus. Enter must not click the opener again.
          e.preventDefault();
          rows[0]?.click();
          return;
        }
        const index = rows.indexOf(document.activeElement as HTMLAnchorElement);
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && (index >= 0 || e.target === field.current)) {
          e.preventDefault();
          const next = index + (e.key === 'ArrowDown' ? 1 : -1);
          if (next < 0) field.current?.focus();
          else rows[next]?.focus();
        }
      }}
    >
      <div className="modal-inner">
        <div className="modal-head">
          <h2 id="library-title">Lesson library</h2>
          <button type="button" className="icon-btn" aria-label="Close lesson library" onClick={close}>
            <Icon name="close" />
          </button>
        </div>
        <label className="filter-field">
          <Icon name="search" size={20} />
          <input
            ref={field}
            type="search"
            placeholder="Try permissions or skills"
            aria-label="Find a lesson"
            autoComplete="off"
            value={query}
            onChange={(e) => change(e.target.value, filter)}
          />
        </label>
        <div className="filter-strip" role="group" aria-label="Filter by tool">
          {filters.map((f) => (
            <button
              type="button"
              className="filter"
              key={f}
              data-tool={f}
              aria-pressed={f === filter}
              onClick={() => change(query, f)}
            >
              {f === 'all' ? 'All' : f === 'shared' ? 'Both tools' : productLabel(f)}
            </button>
          ))}
          <span role="status">
            {count} of {ALL_ROUTES.length}
            <span className="sr-only"> pages</span>
          </span>
        </div>
        <nav className="results" aria-label="Lessons" ref={list}>
          {groups.map((g) => (
            <div key={g.product + g.title}>
              <h3>{g.title}</h3>
              {g.routes.map((r) => (
                <Link
                  key={r.href}
                  data-tool={r.product}
                  href={r.href}
                  prefetch={false}
                  aria-current={pathname === r.href ? 'page' : undefined}
                  onClick={close}
                >
                  <span className="result-glyph" aria-hidden />
                  <span>
                    <strong>{r.label}</strong>
                    {r.subtitle && <small>{r.subtitle}</small>}
                  </span>
                  <Icon name={r.href === pathname ? 'check' : 'arrow'} size={17} />
                </Link>
              ))}
            </div>
          ))}
          {!count && (
            <div className="no-results">
              <h3>No matching lessons</h3>
              <p>Try fewer words or check both tools.</p>
              <button
                className="text-action"
                type="button"
                onClick={() => {
                  change('', 'all');
                  field.current?.focus();
                }}
              >
                Show all lessons <Icon name="arrow" />
              </button>
            </div>
          )}
        </nav>
      </div>
    </dialog>
  );
}
