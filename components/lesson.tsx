import Link from 'next/link';
import type { ReactNode } from 'react';
import { docs, type Doc } from '@/lib/docs';
import { routeByHref, productLabel } from '@/lib/nav';
import { PageHeader } from './page-header';
import { Icon } from './icon';
import { Contents } from './contents';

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
      <ul>
        {names.map((name) => (
          <li key={name}>
            <DocLink name={name}>
              {name}
              <Icon name="exit" size={13} />
            </DocLink>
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
  const following = routeByHref(next[0].split('#')[0]);
  return (
    <article className="lesson" data-tool={route.product}>
      <PageHeader route={route} title={title} subtitle={description} lastValidated={reviewed} />
      <div className="wrap reading">
        <Contents key={path} path={path} product={route.product} />
        <div className="lesson-body">
          {children}
          <footer className="lesson-end">
            <Link href={next[0]} className="next-lesson">
              <div>
                <span className="eyebrow">
                  Up next
                  {following && following.product !== 'shared' ? ' · ' + productLabel(following.product) : ''}
                </span>
                <strong>{next[1]}</strong>
              </div>
              <Icon name="arrow" size={24} />
            </Link>
            <Sources names={sources} />
          </footer>
        </div>
      </div>
    </article>
  );
}
