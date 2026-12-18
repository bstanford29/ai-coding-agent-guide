import { CodeBlock } from './code-block';
import { Icon } from './icon';

export function DemoStep({
  step,
  timing,
  title,
  prompt,
  expected,
  branch,
  children,
}: {
  step: number;
  timing: string;
  title: string;
  prompt?: string;
  expected?: React.ReactNode;
  branch?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="demo-step">
      <div className="demo-when">
        <span className="step-number">{String(step).padStart(2, '0')}</span>
        <Icon name="time" size={16} />
        {timing}
      </div>
      <h3>{title}</h3>
      {prompt && <CodeBlock title={title}>{prompt}</CodeBlock>}
      {children && <div className="demo-child">{children}</div>}
      {expected && (
        <div className="check-example">
          <strong>What to check</strong>
          <div>{expected}</div>
        </div>
      )}
      {branch && (
        <details>
          <summary>If you get stuck</summary>
          <p>{branch}</p>
        </details>
      )}
    </div>
  );
}
