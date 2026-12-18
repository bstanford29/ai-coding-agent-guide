'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { pairedLesson, productLabel, type Product } from '@/lib/nav';
import { Browse } from './sidebar';
import { Icon } from './icon';

export function Contents({ path, product }: { path: string; product: Product }) {
  const [items, setItems] = useState<{ id: string; title: string }[]>([]);
  const [current, select] = useState('');
  const [expanded, toggle] = useState(false);
  const progress = useRef<HTMLDivElement>(null);
  const pair = pairedLesson(path);

  useEffect(() => {
    // Use the rendered headings, including steps provided by the reusable practice lesson.
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.lesson-body > section'));
    const outline = sections.map((node, index) => {
      node.id ||= 'section-' + (index + 1);
      return { id: node.id, title: node.querySelector('h2')?.textContent ?? '' };
    });
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let active = sections[0];
      for (const s of sections) if (atEnd || s.getBoundingClientRect().top <= 150) active = s;
      select(active?.id ?? '');
      if (progress.current)
        progress.current.style.transform =
          'scaleX(' +
          Math.min(
            1,
            window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
          ) +
          ')';
    };
    function reveal() {
      const id = window.location.hash.split('#').pop();
      if (!id || id.startsWith('/')) return;
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) target.open = true;
      if (target && (id.startsWith('section-') || target instanceof HTMLDetailsElement))
        target.scrollIntoView({ block: 'start' });
    }
    const frame = requestAnimationFrame(() => {
      setItems(outline);
      reveal();
      onScroll();
    });
    document.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('hashchange', reveal);
    document.addEventListener('toggle', onScroll, true);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', reveal);
      document.removeEventListener('toggle', onScroll, true);
    };
  }, [path]);

  return (
    <div className="chapter-side">
      <div className="read-progress" ref={progress} aria-hidden="true" />
      <nav aria-label="On this page" className="lesson-outline">
        <button
          type="button"
          className="outline-toggle"
          aria-controls="chapter-links"
          aria-expanded={expanded}
          onClick={() => toggle(!expanded)}
        >
          <Icon name="list" /> On this page <Icon name="down" />
        </button>
        <div id="chapter-links" className={expanded ? 'is-open' : ''}>
          <h2 className="eyebrow">On this page</h2>
          <ol>
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={path + '#' + item.id}
                  aria-current={current === item.id ? 'location' : undefined}
                  onClick={() => toggle(false)}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ol>
          {pair && (
            <Link href={pair.href} className="companion" data-tool={pair.product}>
              <Icon name="flip" size={18} />
              <span>
                Switch to {productLabel(pair.product)}
                <small>{pair.label}</small>
              </span>
            </Link>
          )}
          <Browse filter={product} className="outline-all">
            <Icon name="grid" size={16} />
            {product === 'shared' ? 'More for both tools' : 'All ' + productLabel(product) + ' lessons'}
          </Browse>
        </div>
      </nav>
    </div>
  );
}
