import { CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'What can Claude change?',
  description:
    'Check the current mode before you give Claude a task. For a first edit, choose Manual and use an empty practice folder.',
};

export default function Page() {
  return (
    <Lesson
      path="/permissions"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude permission modes',
        'Claude permissions',
        'Shell sandbox',
        'First day with Claude Code',
        'Checkpoints',
      ]}
      next={['/first-session', 'Try a first Claude Code session']}
    >
      <section>
        <h2>Find the active mode</h2>
        <CloseUp tool="claude" scene="permission" title="Select Manual in Claude Desktop">
          Open the mode menu near the prompt. Check the label again before you send.{' '}
          <Link className="guide-link" href="/desktop-app">
            Full video
          </Link>
        </CloseUp>
        <p>
          In a terminal, <kbd>Shift + Tab</kbd> cycles the available modes. Read the name that appears.
          Terminal and VS Code sessions can start in <strong>Auto</strong>.
        </p>
        <Callout variant="warn" title="Check what the tool can actually do">
          A request to “read only” helps direct the task. It cannot limit the tool’s access. File reads and
          actions covered by existing rules may happen without a prompt.
        </Callout>
        <CompareTable
          heading="Mode"
          leftHeader="What can happen"
          rightHeader="When to use it"
          rows={[
            {
              label: 'Manual',
              left: 'Claude normally asks before editing or running most commands. Reads inside working folders and pre-approved actions can proceed.',
              right: 'Review the first file change. Check the exact path and what will be replaced.',
            },
            {
              label: 'Plan',
              left: 'Claude investigates and proposes a plan. Some commands can run when automatically reviewed.',
              right: 'Explore a trusted project. Ask for a stop before implementation.',
            },
            {
              label: 'Accept edits',
              left: 'File edits and common file operations can proceed automatically.',
              right: 'Make repeated, reversible changes in a disposable copy you will inspect.',
            },
            {
              label: 'Auto',
              left: 'A separate model reviews eligible actions in the background. Routine prompts may disappear.',
              right: 'Consider it only when policy permits and you understand the possible effects.',
            },
          ]}
        />
        <p>
          Available modes and rules vary by interface and organization. Special modes for scripts or isolated
          environments are unnecessary for this exercise.
        </p>
      </section>
      <section>
        <h2>Practice an approval decision</h2>
        <ol>
          <li>
            In a fresh folder, ask for the <Link href="/day-1-wins#draft">draft in chat</Link>. It should need
            no file changes.
          </li>
          <li>
            For the <Link href="/day-1-wins#file">file step</Link>, look for{' '}
            <code>Agent practice/brief.html</code>. Read the proposed change. Decline if the path, access or
            action is wrong.
          </li>
          <li>
            If you declined, verify the folder is unchanged. If you approved, open the output. Check for
            unrelated changes even if no prompt appeared.
          </li>
        </ol>
        <p>
          Choose one-time permission for an action you understand. Avoid approving every script, file read or
          Git commit. Check <code>/permissions</code> in the CLI for rules that already apply.
        </p>
      </section>
      <section>
        <h2>Modes and sandboxing do different jobs</h2>
        <p>
          A mode controls how actions get reviewed. A shell sandbox uses operating-system restrictions to
          limit what commands can access. Use <code>/sandbox</code> to inspect those settings where supported.
          It does not cover every tool. Keep unfamiliar code out of your normal workspace.
        </p>
        <CodeBlock
          kind="terminal"
          title="Start Claude with manual review"
        >{`claude --permission-mode manual`}</CodeBlock>
        <p>
          In configuration, <code>default</code> means Manual. The CLI accepts <code>manual</code> as an
          alias. Avoid broad permission rules just to dismiss repeated requests.
        </p>
        <p>
          If you see unexpected activity, stop the task and inspect what already changed.{' '}
          <Link href="/git-integration">File recovery</Link> has limits. It cannot undo a message or an
          external action.
        </p>
      </section>
    </Lesson>
  );
}
