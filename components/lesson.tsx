import Link from 'next/link';
import type { ReactNode } from 'react';
import { docs, type Doc } from '@/lib/docs';
import { routeByHref } from '@/lib/nav';
import { PageHeader } from './page-header';

export function DocLink({ name, children }: { name: Doc; children?: ReactNode }) {
  return (
    <a href={docs[name]} className="guide-link">
      {children ?? name}
    </a>
  );
}

export function Sources({ names }: { names: Doc[] }) {
  return (
    <div className="sources">
      <h2 className="eyebrow">Official guidance</h2>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {names.map((name) => (
          <li key={name}>
            <DocLink name={name} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Lesson({
  path,
  title,
  description,
  reviewed,
  sources,
  next,
  children,
}: {
  path: string;
  title: string;
  description: string;
  reviewed: string;
  sources: Doc[];
  next: [href: string, label: string];
  children: ReactNode;
}) {
  const route = routeByHref(path);
  if (!route) throw Error('Missing lesson in navigation: ' + path);
  return (
    <article className="lesson">
      <PageHeader
        tier={route.tier}
        product={route.product}
        title={title}
        subtitle={description}
        lastValidated={reviewed}
      />
      {children}
      <footer className="mt-12 border-t border-border pt-6">
        <Sources names={sources} />
        <Link
          href={next[0]}
          className="mt-8 inline-block text-lg font-semibold text-white hover:text-primary"
        >
          {next[1]} <span aria-hidden>→</span>
        </Link>
      </footer>
    </article>
  );
}
