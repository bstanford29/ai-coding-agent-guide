import { Icon } from './icon';

type Variant = 'info' | 'warn' | 'tip';
const labels = { info: 'Note', warn: 'Heads up', tip: 'Tip' };

export function Callout({
  variant = 'info',
  title,
  children,
}: {
  variant?: Variant;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={'callout ' + variant}>
      <Icon name={variant === 'warn' ? 'warning' : variant === 'tip' ? 'circle' : 'info'} size={20} />
      <div>
        <strong>{title ?? labels[variant]}</strong>
        <div>{children}</div>
      </div>
    </div>
  );
}
