import { DesktopFilm, CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';

export const metadata = {
  title: 'Claude Code in the desktop app',
  description: 'See where to choose Code, open a local folder and review a proposed edit.',
};

export default function Page() {
  return (
    <Lesson
      path="/desktop-app"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude Desktop',
        'Claude Desktop setup',
        'Claude worktrees',
        'Claude permission modes',
        'Checkpoints',
      ]}
      next={['/terminal', 'Learn the terminal shortcuts']}
    >
      <section id="watch">
        <h2 className="sr-only">Desktop video</h2>
        <DesktopFilm tool="claude" />
      </section>
      <section id="controls">
        <h2>Find the controls</h2>
        <CloseUp tool="claude" scene="product" title="Choose Code in Claude">
          Open Claude Desktop and select <b>Code</b> at the top of the sidebar. Hover over a tab to see its
          name if you only see icons.
        </CloseUp>
        <CloseUp tool="claude" scene="local" title="Choose Local">
          Open the menu by the prompt. Choose <b>Local</b>, then <b>Open folder</b>. Select the empty{' '}
          <b>Agent practice</b> folder. Your version may put the folder first.
        </CloseUp>
        <CloseUp tool="claude" scene="permission" title="Select Manual">
          Check the mode near the prompt or in the + menu. <b>Manual</b> lets you review proposed edits. Some
          actions may already be allowed.{' '}
          <Link className="guide-link" href="/permissions">
            Compare modes
          </Link>
        </CloseUp>
      </section>
      <section id="follow">
        <h2>Follow along with five notes</h2>
        <CloseUp tool="claude" scene="prompt" title="Paste the first prompt">
          Copy{' '}
          <Link className="guide-link" href="/day-1-wins#draft">
            Draft in chat
          </Link>
          , paste it in the message box and send. The five notes are included.
        </CloseUp>
        <CloseUp tool="claude" scene="reply" title="Check the date">
          Read line 5. The team discussed 15 January. If the draft treats that date as final, correct it in
          the same chat.
        </CloseUp>
        <CloseUp tool="claude" scene="write" title="Review the proposed file">
          Send{' '}
          <Link className="guide-link" href="/day-1-wins#file">
            Create the brief
          </Link>
          . If Claude asks, read the path and the proposed edit. Approve only the new <b>brief.html</b>.
        </CloseUp>
        <CloseUp tool="claude" scene="brief" title="Open the saved brief">
          Double-click the file in Finder or File Explorer. Compare the three actions, owners and dates with
          the{' '}
          <Link className="guide-link" href="/day-1-wins#answer">
            answer key
          </Link>
          .
        </CloseUp>
        <details>
          <summary>Show Claude a layout issue</summary>
          <p>Attach a cropped screenshot without private data and say which screen size you tried.</p>
          <CodeBlock title="Ask for a visual check">{`Compare this screenshot with brief.html. Which action rows are visible? Does any deadline get cut off? Describe your evidence and wait before changing the file.`}</CodeBlock>
        </details>
      </section>
      <section>
        <h2>Run two sessions without losing work</h2>
        <p>
          For separate edits, start in a Git project, enable <strong>Worktree</strong> before starting a
          second writer, and verify the starting branch. See{' '}
          <Link href="/worktrees">separate working copies</Link>. For ordinary folders keep one writer and
          review the saved result afterward.
        </p>
        <p>
          When resuming an older session, recheck the current files. Review and preserve any changes before
          archiving. Desktop recovery options and terminal commands differ. Keep a backup of the original.
        </p>
      </section>
    </Lesson>
  );
}
