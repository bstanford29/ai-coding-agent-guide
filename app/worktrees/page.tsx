import { SplitWork } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Give parallel work separate folders',
  description:
    'A Git worktree is a second working folder for a repository. It can keep two edits apart. It cannot isolate shared accounts, services or databases.',
};

export default function Page() {
  return (
    <Lesson
      path="/worktrees"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude worktrees', 'Claude Desktop']}
      next={['/automation', 'Test a repeatable task before scheduling it']}
    >
      <SplitWork source="One Git project" first="Folder A · Checklist" second="Folder B · Help text" />
      <section>
        <h2>Do you need a second copy?</h2>
        <p>
          For one person writing a brief, use a single folder. For a second opinion, wait for the writer and
          give the reviewer the actual output. Consider a worktree when two independent code changes need
          different copies of the same project.
        </p>
        <CompareTable
          heading="If you want to…"
          leftHeader="Choose"
          rightHeader="Verify"
          rows={[
            {
              label: 'Change two unrelated pages',
              left: 'One worktree per writer.',
              right: 'Both copies start from the intended revision and each writer owns different files.',
            },
            {
              label: 'Review uncommitted edits',
              left: 'A read-only review of the changed folder or an exact diff including new files.',
              right: 'The reviewer can see all the changes. A fresh checkout can miss them.',
            },
            {
              label: 'Compare two approaches',
              left: 'Separate working copies with the same starting point.',
              right: 'Run the same check in both copies. Keep the results until you choose.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Start from the right version</h2>
        <p>
          In Claude Desktop, open a local Git project. <strong>Worktree is off by default.</strong> Turn it on
          before starting the session when you need a separate copy. Check the branch selector. A new tab by
          itself can share files.
        </p>
        <p>
          In the CLI, use a unique name in a trusted practice repository. This command creates a working copy
          and starts a session. It may fetch the default branch.
        </p>
        <CodeBlock
          kind="terminal"
          title="Optional new worktree"
        >{`claude --worktree checklist-copy`}</CodeBlock>
        <p>
          The default starting point is normally the repository’s default branch. Settings such as{' '}
          <code>worktree.baseRef</code> and local fallback behavior can change it. A base of <code>head</code>{' '}
          uses the current commit. Do not assume unsaved or uncommitted edits came with it.
        </p>
        <p>
          In a terminal opened in the new folder, check the path, branch, current commit and changed files
          before assigning work.
        </p>
        <CodeBlock kind="terminal" title="Read-only checks in the new folder">{`git rev-parse --show-toplevel
git status --short --branch
git rev-parse HEAD`}</CodeBlock>
      </section>
      <section>
        <h2>Only bring the inputs you need</h2>
        <p>
          Imagine a harmless, fictional test file already ignored by Git. If every new practice worktree needs
          it, this single path in a project’s <code>.worktreeinclude</code> can request a copy. Inspect the
          existing file and agree on the change first.
        </p>
        <CodeBlock
          kind="file"
          title="Optional .worktreeinclude example"
        >{`fixtures/example-orders.csv`}</CodeBlock>
        <p>
          Keep secrets, private configuration and customer data out. Check which tools and ports are shared. A
          second folder may still talk to the same external service.
        </p>
      </section>
      <section>
        <h2>Before cleanup</h2>
        <p>
          Save editor buffers. Inspect modified, new and ignored files. Preserve work you need on a named
          branch or in an approved backup. Verify the reviewer received the intended diff or commit. Some
          clean worktrees can be removed on exit, and ignored files may not count as changes. Choose to keep
          the copy when unsure.
        </p>
      </section>
    </Lesson>
  );
}
