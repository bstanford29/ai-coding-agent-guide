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
        <h2>1. Look first, then stop</h2>
        <p>
          In ChatGPT desktop select <strong>Codex</strong> and <strong>This computer</strong>. Use an empty{' '}
          <strong>Agent practice</strong> folder. Read{' '}
          <Link href="/codex/approvals-sandbox">what approval requests cover</Link>. In-folder edits can
          happen without asking, so check the file list before you begin.
        </p>
        <CodeBlock title="Inspect the supplied notes">{draftPrompt}</CodeBlock>
        <p>
          Check that line [5] stayed open and that the booking has no owner. Ask for a correction in the
          conversation if needed. Stop if Codex already changed anything.
        </p>
      </section>
      <section>
        <h2>2. Authorize one output</h2>
        <p>
          Continue only after checking the draft. If you started in a read-only session, keep it read-only
          until you deliberately choose a writable practice environment. Transfer the checked draft and source
          notes if you switch chats.
        </p>
        <CodeBlock title="Make the brief">{filePrompt}</CodeBlock>
        <p>
          Review the list of changes. Local edits can already be on disk when the diff appears. A new file in
          an ordinary folder might not have a Git comparison. Open it in the browser either way.
        </p>
        <p>
          Compare the brief with the <Link href="/day-1-wins#answer">three expected actions</Link>. Check that
          no one invented a second deadline or approved the launch. If something else changed, stop and
          inspect before trying to undo anything.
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
