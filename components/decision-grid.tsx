import Link from 'next/link';
import { Icon } from './icon';
import { routeByHref } from '@/lib/nav';

export interface DecisionItem {
  title: string;
  eyebrow?: string;
  body: React.ReactNode;
  href?: string;
}
export function DecisionGrid({ items }: { items: DecisionItem[] }) {
  return (
    <div className="decisions">
      {items.map((item) => {
        const content = (
          <>
            {item.eyebrow && <div className="eyebrow">{item.eyebrow}</div>}
            <h3>{item.title}</h3>
            <div>{item.body}</div>
          </>
        );
        if (!item.href) return <div key={item.title}>{content}</div>;
        const product = routeByHref(item.href)?.product;
        return (
          <Link key={item.title} href={item.href} data-tool={product}>
            {content}
            <Icon name="arrow" />
          </Link>
        );
      })}
    </div>
  );
}
