import Link from 'next/link';
import { ReviewDate } from './review-date';
import { tierLabel, productLabel, type NavRoute } from '@/lib/nav';
import { Browse } from './sidebar';
import { Icon } from './icon';

export function PageHeader({
  route,
  title,
  subtitle,
  lastValidated,
}: {
  route: NavRoute;
  title: string;
  subtitle: string;
  lastValidated: string;
}) {
  const { product, tier } = route;
  return (
    <header className="chapter">
      <div className="wrap chapter-inner">
        <div className="chapter-intro">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Guide</Link>
            <Icon name="right" size={14} />
            <Browse filter={product}>{product === 'shared' ? 'Both tools' : productLabel(product)}</Browse>
            <Icon name="right" size={14} />
            <span>{tierLabel(tier)}</span>
          </nav>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <ReviewDate date={lastValidated} />
        </div>
        <div className="stamp" aria-hidden="true">
          <div className="postage">
            <div className="scene">
              <div className="postcard" />
              <span className="sprite ember" />
              <span className="sprite byte" />
              <span className="stamp-caption">
                {product === 'shared' ? 'FIELD GUIDE' : productLabel(product)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
