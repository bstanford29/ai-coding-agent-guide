import { TourShelf, PracticeFrame } from './tours';
import Link from 'next/link';
import { draftPrompt, filePrompt, reviewPrompt } from '@/lib/practice';
import { CodeBlock } from './code-block';
import { DocLink } from './lesson';
import { BriefTable } from './brief-table';
import { BriefPreview } from './brief-preview';

export function AnswerKey() {
  return (
    <>
      <BriefTable />
      <BriefPreview inLesson />
    </>
  );
}

export function PracticeFolder() {
  return (
    <>
      <p>
        Make an empty folder called <b>Agent practice</b>. Pick one app and watch how to open just that
        folder.
      </p>
      <TourShelf lesson />
      <p>
        In Claude, use <Link href="/desktop-app">Code → Local → Manual</Link>. In ChatGPT, choose{' '}
        <Link href="/codex/app">Codex → This computer</Link>. Even with Ask for approval, Codex can edit files
        inside the folder.
      </p>
      <details>
        <summary>Don’t see the right option?</summary>
        <p>
          Check the workspace or ask whoever gave you access. See{' '}
          <DocLink name="Claude Desktop setup">Claude setup</DocLink> or{' '}
          <DocLink name="ChatGPT desktop quickstart">ChatGPT setup</DocLink>. You can try the first prompt in
          an ordinary chat.
        </p>
        <p>
          Local work can send relevant content to the service. Use the fictional data here and leave email,
          shared drives and add-ons disconnected.
        </p>
      </details>
    </>
  );
}

export function ReviewPractice() {
  return (
    <>
      <p>
        Wait until the writer finishes. Open a fresh conversation in the other tool, or in the same one. Use
        the finished file from the same folder or attach it. Only share material approved for that service.
      </p>
      <CodeBlock title="Check the finished file">{reviewPrompt}</CodeBlock>
      <p>
        Open the cited lines yourself. A confident answer from a second tool can still miss the same mistake.
      </p>
    </>
  );
}

export function Practice() {
  return (
    <>
      <section>
        <div className="step-time">
          <span className="step-number">01</span> 0 to 2 minutes
        </div>
        <h2>Open one empty folder</h2>
        <PracticeFolder />
      </section>
      <section id="draft">
        <div className="step-time">
          <span className="step-number">02</span> 2 to 4 minutes
        </div>
        <h2>Ask for a draft in the conversation</h2>
        <p>
          Copy the whole prompt. It includes the five notes. Read the reply before letting the tool create a
          file.
        </p>
        <CodeBlock title="Draft in chat">{draftPrompt}</CodeBlock>
        <PracticeFrame scene="reply" title="Check the reply">
          Expect one decision, three actions and one open question. If a fact is wrong, quote the source line
          and ask for a correction.
        </PracticeFrame>
      </section>
      <section id="file">
        <div className="step-time">
          <span className="step-number">03</span> 4 to 7 minutes
        </div>
        <h2>Make one file</h2>
        <p>
          Once the draft matches the notes, send this in the same conversation. Check that the active folder
          is still <strong>Agent practice</strong>.
        </p>
        <CodeBlock title="Create the brief">{filePrompt}</CodeBlock>
        <PracticeFrame scene="write" title="Check the file list">
          Expect only <b>brief.html</b>. Review any request before approving it. Decline installs, account
          connections or edits elsewhere.
        </PracticeFrame>
      </section>
      <section id="answer">
        <div className="step-time">
          <span className="step-number">04</span> 7 to 10 minutes
        </div>
        <h2>Check the actual brief</h2>
        <PracticeFrame scene="brief" title="Open the saved file">
          Double-click <b>brief.html</b> in the practice folder. Narrow the browser window. Can you read every
          row?
        </PracticeFrame>
        <p>
          <strong>Quick check.</strong> A draft says “We will launch on 15 January.” Do the notes support that
          sentence?
        </p>
        <details>
          <summary>Check your answer</summary>
          <p>
            No. Line [5] says the date needs approval. Write “15 January was proposed. The launch date is
            still open.” The one decision was to pilot the form in two offices [1].
          </p>
        </details>
        <AnswerKey />
        <p>
          One owner and two dates are missing. If the brief invents any of them, ask for a correction and
          reopen the file. Stop if anything unrelated changed.
        </p>
        <details>
          <summary>Optional · Try the other tool as a reviewer</summary>
          <ReviewPractice />
        </details>
      </section>
    </>
  );
}
