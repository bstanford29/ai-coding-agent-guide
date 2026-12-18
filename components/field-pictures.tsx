import { Fragment, type ReactNode } from 'react';
import { Icon } from './icon';
import { SpotArt, type Spot } from './spot-art';

type Step = [art: Spot, label: string];

export function Sequence({ steps, choices = false }: { steps: [Step, Step, Step]; choices?: boolean }) {
  return (
    <figure className={'field-picture sequence' + (choices ? ' alternatives' : '')}>
      {steps.map(([art, label], i) => (
        <Fragment key={label}>
          <div>
            <SpotArt name={art} />
            <span>{label}</span>
          </div>
          {i !== 2 && !choices && <Icon name="arrow" size={20} />}
        </Fragment>
      ))}
    </figure>
  );
}

export function SplitWork({
  source,
  first,
  second,
  review = false,
}: {
  source: string;
  first: string;
  second: string;
  review?: boolean;
}) {
  return (
    <figure className="field-picture split-work">
      <div>
        <SpotArt name={review ? 'note' : 'folder'} />
        <strong>{source}</strong>
      </div>
      <svg
        viewBox="0 0 80 100"
        preserveAspectRatio="none"
        stroke="currentColor"
        fill="none"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          d="M0 50h20q15 0 15-14V17q0-14 15-14h30M20 50q15 0 15 14v19q0 14 15 14h30"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="split-ends">
        <div>
          <SpotArt name={review ? 'check' : 'folder'} />
          {first}
        </div>
        <div>
          <SpotArt name={review ? 'proof' : 'folder'} />
          {second}
        </div>
      </div>
    </figure>
  );
}

export function FilePath({
  folders,
  file,
  children,
}: {
  folders: string[];
  file: string;
  children: ReactNode;
}) {
  return (
    <figure className="field-picture file-picture">
      <div className="file-tree">
        {folders.map((folder, i) => (
          <div key={folder} style={{ paddingInlineStart: i + 'em' }}>
            <Icon name="folder" size={19} />
            {folder}
          </div>
        ))}
        <div className="file-row" style={{ paddingInlineStart: folders.length + 'em' }}>
          <Icon name="file" size={19} />
          <strong>{file}</strong>
        </div>
      </div>
      <figcaption>
        <SpotArt name="note" />
        {children}
      </figcaption>
    </figure>
  );
}

export function EditorPicture({ diff = false }: { diff?: boolean }) {
  return (
    <figure className="field-picture editor-picture">
      <div className="editor-example">
        <div className="sample-tab">
          <Icon name="file" size={15} />
          List.tsx<span>{diff ? 'Change' : 'Selection'}</span>
        </div>
        <div className="code-lines">
          {diff ? (
            <>
              <div className="minus">
                <span>−</span>
                {'return "Empty";'}
              </div>
              <div className="plus">
                <span>+</span>
                {'return "No items yet.";'}
              </div>
            </>
          ) : (
            <>
              <div>
                <span>12</span>if (!items.length) {'{'}
              </div>
              <div className="selected-code">
                <span>13</span>
                {'  return "Empty";'}
              </div>
              <div>
                <span>14</span>
                {'}'}
              </div>
            </>
          )}
        </div>
      </div>
      <div className="rendered-example">
        <span>List with 0 items</span>
        <SpotArt name="folder" />
        <strong>{diff ? 'No items yet.' : 'Empty'}</strong>
      </div>
    </figure>
  );
}
