import { CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { draftPrompt, filePrompt } from '@/lib/practice';

export const metadata = {
  title: 'Your first Claude Code session',
  description:
    'Start with a reply in chat. Check the draft. Then ask Claude to create one file you can open yourself.',
};

export default function Page() {
  return (
    <Lesson
      path="/first-session"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude Desktop setup',
        'How Claude works',
        'Claude permission modes',
        'Checkpoints',
        'Terminal keys',
        'First day with Claude Code',
        'Claude Code best practices',
        'Claude commands',
      ]}
      next={['/desktop-app', 'See the desktop controls and a sample change']}
    >
      <section>
        <h2>1. Ask for a draft</h2>
        <CloseUp tool="claude" scene="prompt" title="Paste the five notes">
          Check that <b>Agent practice</b> is empty. Choose{' '}
          <Link className="guide-link" href="/permissions">
            Manual
          </Link>{' '}
          to review edits. Paste the prompt below and send it.{' '}
          <Link className="guide-link" href="/desktop-app">
            Watch from the start
          </Link>
        </CloseUp>
        <CodeBlock title="Get the draft">{draftPrompt}</CodeBlock>
        <p>
          Expect three actions. Only Maya has a deadline. Nobody owns the booking. The launch needs approval.
          Correct errors in chat.
        </p>
      </section>
      <section>
        <h2>2. Create one file</h2>
        <CloseUp tool="claude" scene="write" title="Read the proposed change">
          If a request appears, approve only <b>brief.html</b> in the practice folder. If it exists already,
          start in another empty folder.
        </CloseUp>
        <p>Only after you agree with the draft, send the second prompt in the same conversation.</p>
        <CodeBlock title="Make one local file">{filePrompt}</CodeBlock>
        <p>
          Decline unrelated edits or extra access. Open the saved file and check each row against the{' '}
          <Link href="/day-1-wins#answer">answer key</Link>. Try a narrow window too.
        </p>
      </section>
      <section>
        <h2>3. Give useful feedback</h2>
        <p>
          In a supporting client, type <code>@</code> and select <code>brief.html</code> to name the exact
          file. For a layout issue, attach a cropped, non-sensitive screenshot and confirm the attachment
          appears before sending it.
        </p>
        <CodeBlock title="Investigate a possible display issue">{`Look at brief.html and the attached screenshot. Can you see the full owner column at this width? Point to the evidence, state what you cannot verify and suggest the smallest fix. Wait before editing.`}</CodeBlock>
      </section>
      <section>
        <h2>Stop and recover</h2>
        <p>
          Use the visible stop button, or interrupt the terminal operation. Inspect what already ran. In a
          supported terminal session, <code>/rewind</code> offers options for the conversation, files or both.
          Read the affected list before restoring.
        </p>
        <Callout variant="warn" title="Know what a checkpoint covers">
          A file changed only by shell commands may be absent from the checkpoint. A file Claude already
          edited with its editing tools can be tracked. Keep backups or Git history. Restoring a file cannot
          recall a message or undo a remote operation.
        </Callout>
      </section>
    </Lesson>
  );
}
