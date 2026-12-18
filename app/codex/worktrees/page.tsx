import { SplitWork } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Use a Codex worktree',
  description:
    'A worktree gives a chat its own Git working folder. Use it for an independent edit when you want to protect the files you are currently changing.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/worktrees"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex worktrees', 'Codex environments']}
      next={['/codex/automations', 'Try a repeatable task safely']}
    >
      <SplitWork source="One Git project" first="Folder A · Homepage" second="Folder B · Help text" />
      <section>
        <h2>Set up two independent changes</h2>
        <p>
          Suppose you are changing a homepage and want Codex to revise the help text. A local worktree needs a
          Git repository. For an ordinary folder like the first exercise, keep a single writer.
        </p>
        <ol>
          <li>Save existing edits. Check the current branch, commit and local file changes.</li>
          <li>
            In ChatGPT desktop, start a Codex chat in the project. Choose <strong>This computer</strong> and
            enable <strong>Worktree</strong>. Select the intended starting branch.
          </li>
          <li>
            Confirm which changes arrived. Codex can carry uncommitted changes from the chosen branch. The
            worktree normally starts on a specific commit without a named branch, called a detached HEAD.
          </li>
        </ol>
        <CodeBlock
          kind="terminal"
          title="Optional Git checks in the new folder"
        >{`git rev-parse --show-toplevel
git rev-parse HEAD
git status --short --branch`}</CodeBlock>
        <CodeBlock title="Confirm the starting point">{`Before you edit, tell me the folder, starting commit and any existing file changes. Locate the help text and its nearest check. Do not modify files. Stop if the homepage edits are in the proposed scope.`}</CodeBlock>
      </section>
      <section>
        <h2>Review the right copy</h2>
        <CompareTable
          heading="Need"
          leftHeader="What to do"
          rightHeader="Watch for"
          rows={[
            {
              label: 'Separate writers',
              left: 'One writer per set of files. Check both working paths.',
              right: 'Settings, services or development ports may still be shared.',
            },
            {
              label: 'Independent review',
              left: 'Wait for the writer. Give the reviewer the actual working copy, complete diff or exact commit.',
              right: 'A different branch can contain none of the proposed edits.',
            },
            {
              label: 'Bring work back',
              left: 'Review the diff and preserve local changes. Use an approved handoff or branch workflow.',
              right: 'Handoff uses Git operations. Ignored files may be absent. Check the destination.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Before archiving or cleanup</h2>
        <p>
          Save unsaved files and inspect untracked and ignored material. Preserve important changes in your
          team’s normal workflow. Check the destination contains the intended files and rerun the relevant
          test. Codex can clean up managed worktrees automatically. Do not rely on chat history as your only
          backup.
        </p>
      </section>
    </Lesson>
  );
}
