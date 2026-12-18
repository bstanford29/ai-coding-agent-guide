'use client';

import { useRef, useState } from 'react';
import { Icon } from './icon';

type Kind = 'prompt' | 'terminal' | 'file' | 'example';
const labels: Record<Kind, string> = {
  prompt: 'Prompt',
  terminal: 'Terminal',
  file: 'File',
  example: 'Example',
};

export function CodeBlock({
  children,
  title,
  kind = 'prompt',
}: {
  children: string;
  title?: string;
  kind?: Kind;
}) {
  const code = useRef<HTMLElement>(null);
  const [notice, setNotice] = useState('');
  const reset = useRef<ReturnType<typeof setTimeout>>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(children);
      setNotice('Copied');
    } catch {
      const selection = window.getSelection();
      if (code.current && selection) {
        const range = document.createRange();
        range.selectNodeContents(code.current);
        selection.removeAllRanges();
        selection.addRange(range);
        setNotice('Selected. Copy the text manually.');
      } else setNotice('Select and copy the text manually.');
    }
    if (reset.current) clearTimeout(reset.current);
    reset.current = setTimeout(() => setNotice(''), 3500);
  }
  return (
    <div className="sample" data-kind={kind}>
      <div className="sample-bar">
        <div>
          <span>
            <Icon name={kind === 'terminal' ? 'terminal' : kind === 'prompt' ? 'chat' : 'file'} size={15} />
            {labels[kind]}
          </span>
          {title && <strong>{title}</strong>}
        </div>
        {kind !== 'example' && (
          <button type="button" onClick={copy} aria-label={'Copy ' + (title ?? labels[kind])}>
            <Icon name={notice === 'Copied' ? 'check' : 'pages'} size={15} />
            {notice === 'Copied' ? 'Copied' : 'Copy'}
          </button>
        )}
      </div>
      <div role="status" aria-live="polite" className={notice === 'Copied' ? 'sr-only' : 'feedback'}>
        {notice}
      </div>
      <pre>
        <code ref={code} className={kind === 'prompt' ? 'prompt-text' : ''}>
          {children}
        </code>
      </pre>
    </div>
  );
}
