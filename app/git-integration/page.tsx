import { EditorPicture } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Review a change before publishing',
  description:
    'Git tracks versions of files. GitHub hosts shared repositories and reviews. Inspect the change locally and decide exactly which step you want to authorize.',
};

export default function Page() {
  return (
    <Lesson
      path="/git-integration"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Checkpoints', 'Claude reviews', 'Claude permission modes', 'Claude commands']}
      next={['/cost-plans', 'Check usage and cost']}
    >
      <EditorPicture diff />
      <section>
        <h2>Start with a draft</h2>
        <p>
          In a trusted Git project with an existing change, ask Claude to show the diff, a comparison of file
          versions. Check for new files as well as staged and unstaged edits. A new untracked file may be
          absent from a normal diff.
        </p>
        <CodeBlock title="Review without publishing">{`Inspect the current changes and list new files separately. Explain the user-visible effect. Separate unrelated changes and suggest one test. Draft a commit message in chat. Do not edit, stage, commit, push, post or open a pull request.`}</CodeBlock>
        <p>
          Use <code>/diff</code> to inspect changes and <code>/code-review</code> for a local review in a
          supported Claude Code terminal. Read the finding and verify it. Use the existing test, then inspect
          the actual output.
        </p>
        <CodeBlock kind="terminal" title="Inspect the current Git project">{`git status --short --branch
git diff --stat
git diff --cached --stat`}</CodeBlock>
        <p>
          These commands show file names and counts. They cannot prove the change behaves correctly. Inspect
          the relevant lines in your editor.
        </p>
      </section>
      <section>
        <h2>Four separate decisions</h2>
        <CompareTable
          heading="Action"
          leftHeader="What changes"
          rightHeader="Before you authorize it"
          rows={[
            {
              label: 'Commit',
              left: 'Records selected content in local history.',
              right: 'Inspect staged files. Exclude unrelated work, credentials and personal records.',
            },
            {
              label: 'Push',
              left: 'Transfers commits to the remote repository.',
              right: 'Check destination and branch. A push may trigger jobs or deployments.',
            },
            {
              label: 'Pull request',
              left: 'Opens a shared review. A PR can be a draft or ready for review.',
              right: 'Check visibility, included changes and notification effects.',
            },
            {
              label: 'Merge',
              left: 'Integrates changes into the target branch.',
              right: 'Check review, tests, current revision and any release consequences.',
            },
          ]}
        />
        <p>
          An agent with access can perform some of these steps without another prompt. State the stopping
          point and check the access available before starting.
        </p>
      </section>
      <section>
        <h2>Choose a recovery path</h2>
        <p>
          Claude’s <code>/rewind</code> menu can restore tracked edits. Files changed only by shell commands
          may be absent. Git history covers saved commits, and a backup can protect other work. Ask what would
          be restored before acting.
        </p>
        <CodeBlock title="Understand the recovery options">{`Stop. Which files changed during this task? Identify any earlier edits you cannot distinguish. Propose a way to restore only this task’s changes. Do not restore, delete or publish anything.`}</CodeBlock>
      </section>
    </Lesson>
  );
}
