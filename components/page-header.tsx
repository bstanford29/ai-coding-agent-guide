import { ProductBadge } from '@/components/product-badge';
import { ReviewDate } from '@/components/review-date';
import type { Tier, Product } from '@/lib/nav';
import { TierBadge } from '@/components/tier-badge';

export function PageHeader({
  tier,
  product,
  title,
  subtitle,
  lastValidated,
}: {
  tier: Tier;
  product?: Product;
  title: string;
  subtitle?: string;
  lastValidated?: string;
}) {
  return (
    <header className="mb-10 pb-8 border-b border-[var(--color-border)]">
      <div className="flex items-center gap-3 mb-4 flex-wrap">
        <TierBadge tier={tier} />
        {product && product !== 'shared' && <ProductBadge product={product} />}
        {lastValidated && <ReviewDate date={lastValidated} />}
      </div>
      <h1 className="font-[family-name:var(--font-display)] font-extrabold text-[clamp(2rem,4vw,2.75rem)] leading-[1.05] tracking-[-0.03em] text-white">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-3 font-[family-name:var(--font-body)] text-base text-[var(--color-text-secondary)] leading-relaxed max-w-[680px]">
          {subtitle}
        </p>
      )}
    </header>
  );
}
