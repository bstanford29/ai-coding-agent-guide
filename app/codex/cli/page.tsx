import { FolderCheck } from '@/components/folder-check';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CodexCliMockup } from '@/components/codex-mockups';
import { editPrompt } from '@/lib/practice';

export const metadata = {
  title: 'Codex in the terminal',
  description:
    'Use the command line for a small local task with a clear check. Start by identifying the folder and reviewing permissions.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/cli"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Codex commands',
        'Codex best practices',
        'Codex permission modes',
        'Codex CLI',
        'Codex approvals and sandbox',
        'Codex code review',
      ]}
      next={['/codex/ide', 'Use Codex beside your code']}
    >
      <section>
        <h2>Inspect a trusted project</h2>
        <FolderCheck project="sample-guide" />
        <p>
          Follow the <Link href="/codex/install">terminal setup</Link>. Open a trusted sample project with
          tests. Run the command above and check the path before starting Codex.
        </p>
        <CodeBlock
          kind="terminal"
          title="Start an inspection session"
        >{`codex --sandbox read-only --ask-for-approval on-request`}</CodeBlock>
        <p>
          Inside Codex, use <code>/status</code> to inspect your session and <code>/permissions</code> to
          check access. Decline requests for extra access while inspecting. Type <code>/</code> to see
          commands available here.
        </p>
        <CodeBlock title="Find the test">{`Read the project instructions and test configuration. Which existing check covers the empty list? Cite the file and explain what the test checks. Do not run commands that change files. Stop before making edits.`}</CodeBlock>
        <p>
          Read the cited file. If the target is unclear, use <code>/plan</code> to narrow it. If there is no
          test, decide what evidence you need first.
        </p>
      </section>
      <section>
        <h2>Allow one change and inspect the proof</h2>
        <p>
          Once you understand the task, use a writable practice session for the intended project. Recheck the
          folder and any existing changes. Send the prompt only if the message and test exist.
        </p>
        <CodeBlock title="Make one text change">{editPrompt}</CodeBlock>
        <p>
          Open the changed file. Use <code>/review</code> to check the right set of changes. Compare the test
          command with the file it exercised. Open the running app when possible.
        </p>
        <details>
          <summary>Worked example · One failing test</summary>
          <CodexCliMockup />
          <p>
            The same test file appears in the edit and the passing result. One successful run alone cannot
            rule out an intermittent failure. Repeat the relevant check under the conditions that exposed it.
          </p>
        </details>
      </section>
      <section>
        <h2>Return to the right conversation</h2>
        <p>
          After exiting, <code>codex resume</code> can reopen a previous chat. Check which folder and changes
          still exist before resuming. <code>--search</code> requests live web search. Skip it when your
          evidence is already in the project. No external connector is needed here.
        </p>
      </section>
    </Lesson>
  );
}
