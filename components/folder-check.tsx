'use client';

import { Icon } from './icon';
import { SystemPicker, useTours } from './tours';

export function FolderCheck({ project }: { project: string }) {
  const windows = useTours().os === 'windows';
  return (
    <figure className="shell-picture">
      <div className="shelf-head">
        <span>Check your folder</span>
        <SystemPicker />
      </div>
      <div className="shell-window">
        <div>
          {windows ? <Icon name="terminal" size={17} /> : <i aria-hidden="true" />}
          {windows ? 'Windows PowerShell' : 'Terminal'} · Example
        </div>
        <pre>
          <span>{windows ? 'PS> ' : '% '}</span>
          {windows ? 'Get-Location' : 'pwd'}
          {'\n'}
          {windows ? 'Path\n----\nC:\\Users\\Alex\\Documents\\' : '/Users/Alex/Documents/'}
          {project}
        </pre>
      </div>
    </figure>
  );
}
