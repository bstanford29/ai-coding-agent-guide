'use client';

import { useSyncExternalStore } from 'react';

// A static page may stay deployed well beyond its review date. Check again in
// the reader's browser after hydration, and when they return to the tab.
function onReturn(refresh: () => void) {
  window.addEventListener('focus', refresh);
  return () => window.removeEventListener('focus', refresh);
}

export function ReviewDate({ date }: { date: string }) {
  const stale = useSyncExternalStore(
    onReturn,
    () => Date.now() - Date.parse(date) > 30 * 86400000,
    () => false
  );
  return (
    <span className={stale ? 'review-date stale' : 'review-date'}>
      Docs checked{' '}
      <time dateTime={date}>
        {new Date(date).toLocaleDateString('en-GB', {
          timeZone: 'UTC',
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })}
      </time>
      {stale && ' · Over 30 days ago. Check the official links for changes.'}
    </span>
  );
}
