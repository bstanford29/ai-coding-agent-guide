import Link from 'next/link';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CodexAppProjectMockup } from '@/components/codex-mockups';

export const metadata = {
  title: 'Codex in ChatGPT desktop',
  description:
    'Choose Codex, select the working location and inspect the permissions. The important part of a chat is the file it changes.',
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
      <section>
        <h2>Open one project</h2>
        <ol>
          <li>
            Use{' '}
            <DocLink name="ChatGPT desktop">
              ChatGPT desktop for macOS, Windows or supported Linux distributions
            </DocLink>
            . Check the account and workspace. Select <strong>Codex</strong> in the product menu.
          </li>
          <li>
            Start one chat. Under <strong>Work in</strong>, choose <strong>This computer</strong> and the
            intended folder. For an isolated copy of a Git project, check the separate Worktree control and
            starting branch.
          </li>
          <li>
            Open permissions below the message box. Check who reviews requests and what can run inside the
            workspace. <Link href="/codex/approvals-sandbox">Ask for approval</Link> can still permit
            in-folder writes.
          </li>
        </ol>
        <p>
          Some workspaces show a separate Work option. Others put those capabilities in ChatGPT. For this
          walkthrough choose Codex. If it is missing, check the workspace before you change anything.
        </p>
        <CodexAppProjectMockup />
      </section>
      <section>
        <h2>Find the result</h2>
        <p>
          Open the file list and changes after the task. Local edits may already be on disk. Inspect the
          relevant file and compare its visible behavior with the request. For the sample brief, open it in a
          browser and check all three actions.
        </p>
        <CodeBlock title="Check what happened">{`Stop making changes. List the files you created or modified in this task, which checks you ran and which checks you skipped. Did you actually open the final file? Give me its location.`}</CodeBlock>
        <p>
          Use the answer to find the result. Check the file directly. A writer can overlook a missing row or
          an unrelated change.
        </p>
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
