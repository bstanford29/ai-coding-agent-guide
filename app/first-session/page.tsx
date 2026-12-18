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
        <h2>1. Name the boundary</h2>
        <p>
          Open an empty <strong>Agent practice</strong> folder. Check{' '}
          <Link href="/permissions">permissions</Link> first. Choose <strong>Manual</strong> if you want to
          review proposed edits. In the terminal, cycle available modes with <kbd>Shift + Tab</kbd> and read
          the displayed label.
        </p>
        <p>Use the notes in this prompt. You do not need access to a real meeting, inbox or repository.</p>
        <CodeBlock title="Get the draft">{draftPrompt}</CodeBlock>
        <p>
          Expect one decision and three actions. Maya has a deadline. Leo does not. Nobody owns the booking.
          The launch date still needs approval. Ask Claude to fix any mistake in chat first.
        </p>
      </section>
      <section>
        <h2>2. Approve the intended change</h2>
        <p>Only after you agree with the draft, send the second prompt in the same conversation.</p>
        <CodeBlock title="Make one local file">{filePrompt}</CodeBlock>
        <p>
          Read the path and proposed change. A diff shows additions and removals. Reject any unrelated write,
          request for a connected service or broad permission. If the file already exists, start in another
          empty practice folder.
        </p>
        <p>
          Double-click the saved file. Compare it with the <Link href="/day-1-wins#answer">answer key</Link>.
          Check the narrow layout and the date. A summary of a file cannot show you a clipped row.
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
