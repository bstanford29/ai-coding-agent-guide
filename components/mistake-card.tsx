import { Icon } from './icon';
export function MistakeCard({ dont, doThis }: { dont: string; doThis: string }) {
  return (
    <div className="revision">
      <p>
        <Icon name="close" />
        <span>
          <b>Too vague</b> {dont}
        </span>
      </p>
      <p>
        <Icon name="check" />
        <span>
          <b>Try this</b> {doThis}
        </span>
      </p>
    </div>
  );
}
