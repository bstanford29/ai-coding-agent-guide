'use client';

import Link from 'next/link';
import { useRef, useState } from 'react';
import { notes } from '@/lib/practice';
import { Icon } from './icon';
import { BriefTable } from './brief-table';

const lines = notes.split('\n').map((line) => line.replace(/^\[\d+\] /, ''));

export function BriefPreview({ inLesson = false }: { inLesson?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reader = useRef<HTMLDivElement>(null);
  const notesTab = useRef<HTMLButtonElement>(null);
  const [source, setSource] = useState(false);
  const [active, select] = useState(0);

  function showNotes(show: boolean) {
    setSource(show);
    reader.current?.scrollTo(0, 0);
  }

  function checkLine(line: number) {
    select(line);
    // On a phone the source replaces the brief. On a wide screen they sit side by side.
    if (notesTab.current?.offsetWidth) {
      showNotes(true);
      notesTab.current.focus({ preventScroll: true });
    }
    requestAnimationFrame(() => {
      reader.current?.querySelector('.cited')?.scrollIntoView({ block: 'nearest' });
    });
  }

  function citation(line: number) {
    return (
      <button
        className="citation"
        type="button"
        aria-label={'Check source line ' + line}
        aria-pressed={line === active}
        onClick={() => checkLine(line)}
      >
        [{line}]
      </button>
    );
  }

  return (
    <>
      <button
        className={inLesson ? 'compare-notes text-action' : 'preview-action'}
        type="button"
        aria-haspopup="dialog"
        onClick={(event) => {
          event.currentTarget.focus({ preventScroll: true });
          select(0);
          showNotes(false);
          dialog.current?.showModal();
        }}
      >
        <Icon name="eye" size={19} />{' '}
        {inLesson ? 'Compare the brief with all five notes' : 'Preview the brief'}
      </button>
      <dialog
        className="modal preview-modal"
        ref={dialog}
        aria-labelledby="brief-title"
        aria-describedby="brief-help"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="modal-inner">
          <div className="modal-head">
            <div>
              <h2 id="brief-title">Intake form pilot</h2>
              <p id="brief-help">Select a line number to check the original note.</p>
            </div>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close preview"
              onClick={() => dialog.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <div className="filter-strip" role="group" aria-label="Compare the brief with the notes">
            <button type="button" className="filter" aria-pressed={!source} onClick={() => showNotes(false)}>
              Finished brief
            </button>
            <button
              type="button"
              ref={notesTab}
              className="filter"
              aria-pressed={source}
              onClick={() => showNotes(true)}
            >
              Original notes
            </button>
          </div>
          <span className="sr-only" role="status">
            {active > 0 ? 'Line ' + active + '. ' + lines[active - 1] : ''}
          </span>
          <div
            className="brief-inner"
            ref={reader}
            tabIndex={0}
            role="region"
            aria-label="Brief and original notes"
          >
            <div className={source ? 'selected' : ''}>
              <h3 className="eyebrow">Original notes</h3>
              <ol className="source-lines">
                {lines.map((line, i) => (
                  <li key={i} className={i + 1 === active ? 'cited' : ''}>
                    <span>[{i + 1}]</span>
                    {line}
                  </li>
                ))}
              </ol>
            </div>
            <div className={!source ? 'selected' : ''}>
              <h3 className="eyebrow">Finished brief</h3>
              <p>
                <strong>Decision</strong> · The team agreed to test the new intake form in two offices.{' '}
                {citation(1)}
              </p>
              <BriefTable renderLine={citation} />
              <p>
                <strong>Still open</strong> · The team discussed launching on 15 January. The date needs
                approval. {citation(5)}
              </p>
            </div>
          </div>
          <div className="modal-base">
            <p>Fictional exercise</p>
            {inLesson ? (
              <button className="text-action" type="button" onClick={() => dialog.current?.close()}>
                Back to lesson <Icon name="arrow" />
              </button>
            ) : (
              <Link href="/day-1-wins" className="text-action" onClick={() => dialog.current?.close()}>
                Make your own <Icon name="arrow" />
              </Link>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
