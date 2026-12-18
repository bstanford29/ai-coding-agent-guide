import { CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { draftPrompt, filePrompt, inspectPrompt, editPrompt } from '@/lib/practice';

export const metadata = {
  title: 'Your first Codex session',
  description:
    'Split inspection and editing into separate requests. Your pause between them is where you decide whether the plan is right.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/first-session"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Codex best practices',
        'Prompting',
        'Codex permission modes',
        'Codex approvals and sandbox',
        'Codex environments',
        'Codex code review',
      ]}
      next={['/codex/app', 'Find the folder and review changes in the app']}
    >
      <section>
        <h2>1. Ask for a draft</h2>
        <CloseUp tool="codex" scene="prompt" title="Paste the five notes">
          Choose <b>This computer</b> and the empty <b>Agent practice</b> folder. Paste the prompt below and
          send it.{' '}
          <Link className="guide-link" href="/codex/app">
            Watch from the start
          </Link>
        </CloseUp>
        <p>
          Check <Link href="/codex/approvals-sandbox">permissions</Link> first. Codex can edit files inside
          the folder without asking.
        </p>
        <CodeBlock title="Inspect the supplied notes">{draftPrompt}</CodeBlock>
        <p>
          Check that line [5] stayed open and that the booking has no owner. Ask for a correction in the
          conversation if needed. Stop if Codex already changed anything.
        </p>
      </section>
      <section>
        <h2>2. Create one file</h2>
        <CloseUp tool="codex" scene="write" title="Inspect what changed">
          Look for <b>brief.html</b>. Local edits may already be on disk. A new file may have no Git
          comparison.
        </CloseUp>
        <p>
          Check the draft first. This step needs a writable practice folder. If you switch chats, bring the
          draft and notes with you.
        </p>
        <CodeBlock title="Make the brief">{filePrompt}</CodeBlock>
        <p>
          Open the file. Check the <Link href="/day-1-wins#answer">three actions</Link> and unresolved launch
          date. If anything else changed, stop and inspect it.
        </p>
      </section>
      <section>
        <h2>3. Try a small code edit when ready</h2>
        <p>
          Use a trusted project that already has an empty-list message and a test. Review pre-existing changes
          first.
        </p>
        <CodeBlock title="Inspect the existing behavior">{inspectPrompt}</CodeBlock>
        <p>Read the file path and the proposed check. Only send this if both match your intention.</p>
        <CodeBlock title="Change the message">{editPrompt}</CodeBlock>
        <p>
          A passing test proves only what it covered. Look at the empty list too. Save recurring project
          instructions for later.
        </p>
      </section>
    </Lesson>
  );
}
