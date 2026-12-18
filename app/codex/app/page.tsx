import { DesktopFilm, CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';

export const metadata = {
  title: 'Codex in ChatGPT desktop',
  description: 'Find Codex in ChatGPT, select a folder and check what changed on your computer.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/app"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'ChatGPT desktop',
        'Projects and chats',
        'Codex environments',
        'ChatGPT product update',
        'Codex auto-review',
        'Codex permission modes',
        'Codex code review',
      ]}
      next={['/codex/cli', 'Run a local task from the terminal']}
    >
      <section id="watch">
        <h2 className="sr-only">Desktop video</h2>
        <DesktopFilm tool="codex" />
      </section>
      <section id="controls">
        <h2>Find the controls</h2>
        <CloseUp tool="codex" scene="product" title="Select Codex in ChatGPT">
          Open the product menu at the top of the sidebar. Choose <b>Codex</b>, then <b>New chat</b>. If it’s
          missing, check your account and workspace.
        </CloseUp>
        <CloseUp tool="codex" scene="local" title="Work in → This computer">
          Choose the computer where you made <b>Agent practice</b>. Open the project picker and select just
          that folder. Cloud tasks use a different environment.
        </CloseUp>
        <CloseUp tool="codex" scene="permission" title="Select Ask for approval">
          You review approval requests. Codex can still edit files inside the workspace without asking.{' '}
          <Link className="guide-link" href="/codex/approvals-sandbox">
            Check permissions
          </Link>
        </CloseUp>
      </section>
      <section id="follow">
        <h2>Follow along with five notes</h2>
        <CloseUp tool="codex" scene="prompt" title="Paste the first prompt">
          Copy{' '}
          <Link className="guide-link" href="/day-1-wins#draft">
            Draft in chat
          </Link>
          , paste it in the message box and send. The five notes are included.
        </CloseUp>
        <CloseUp tool="codex" scene="reply" title="Check the date">
          Read line 5. The team discussed 15 January. If the draft treats that date as final, correct it in
          the same chat.
        </CloseUp>
        <CloseUp tool="codex" scene="write" title="Check the file list">
          Send{' '}
          <Link className="guide-link" href="/day-1-wins#file">
            Create the brief
          </Link>
          . Look for one new file, <b>brief.html</b>. Check the folder directly even if the response says it
          worked.
        </CloseUp>
        <CloseUp tool="codex" scene="brief" title="Open the saved brief">
          Double-click the file in Finder or File Explorer. Compare the three actions, owners and dates with
          the{' '}
          <Link className="guide-link" href="/day-1-wins#answer">
            answer key
          </Link>
          .
        </CloseUp>
        <details>
          <summary>Ask Codex what it actually checked</summary>

          <CodeBlock title="Check what happened">{`Stop making changes. List the files you created or modified in this task, which checks you ran and which checks you skipped. Did you actually open the final file? Give me its location.`}</CodeBlock>
        </details>
      </section>
      <section>
        <h2>When to start another chat</h2>
        <ul>
          <li>Stay in this chat to fix the same brief. Cite the wrong row and its source.</li>
          <li>Start a fresh review after the writer finishes. Include the input and actual output.</li>
          <li>
            For another edit in parallel, use a <Link href="/codex/worktrees">separate worktree</Link>. For
            remote work, check which files the <Link href="/codex/web-cloud">cloud environment</Link> can see.
          </li>
        </ul>
      </section>
    </Lesson>
  );
}
