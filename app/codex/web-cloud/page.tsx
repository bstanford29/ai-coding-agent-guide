import { Sequence } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CodexCloudTaskMockup } from '@/components/codex-mockups';

export const metadata = {
  title: 'Work in the cloud',
  description:
    'A cloud task runs in a remote environment. It can work while your computer is away, as long as the job has the inputs, tools and access it needs.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/web-cloud"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Codex Cloud',
        'Codex environments',
        'Codex sign-in',
        'ChatGPT desktop quickstart',
        'Codex mobile',
        'Codex code review',
      ]}
      next={['/codex/agents-md', 'Check the AGENTS.md rules for this task']}
    >
      <Sequence
        steps={[
          ['note', 'Three input rows'],
          ['cloud', 'North 30 · South 15'],
          ['check', 'Total 45'],
        ]}
      />
      <section>
        <h2>Try a task without a repository</h2>
        <ol>
          <li>
            Sign in to ChatGPT on the web or desktop. Start a chat and look for{' '}
            <strong>Work in → Cloud</strong>. On mobile, open Codex where available.
          </li>
          <li>
            Choose the default environment if offered. You can start without a repository. Enterprise
            workspaces can require a published environment you can access.
          </li>
          <li>
            Give the task a self-contained fictional input. Keep connected accounts out of the first trial.
          </li>
        </ol>
        <CodeBlock title="Check the hosted environment">{`Using only these fictional rows, group the amounts by office. Report the input count, output count and grand total. Return a table in chat only. No external tools, edits or messages.
North,20
South,15
North,10`}</CodeBlock>
        <p>
          <strong>Expected</strong> · Three input rows, two offices. North totals 30, South totals 15 and the
          grand total is 45. Verify the chat actually ran in the environment you chose.
        </p>
      </section>
      <section>
        <h2>For a code task, identify the starting point</h2>
        <p>
          Use an approved published environment or a repository the workspace can access through GitHub or
          GitLab. Check the branch, setup steps, network permissions and test command. An uncommitted local
          file, browser sign-in or local process does not travel automatically.
        </p>
        <CodeBlock title="Request a reviewable patch">{`In the selected sample project, report the starting revision and available tests. If the empty-list component or its test is missing, stop. Otherwise change only the empty-list message to “No items yet.” and adjust its matching test. Run that test. Return the patch, evidence and any gaps. Do not open a pull request, push, merge or deploy.`}</CodeBlock>
        <details>
          <summary>How to read a cloud run</summary>
          <CodexCloudTaskMockup />
          <p>
            In this different example, tests are still running. Wait for the result before treating a patch as
            verified. A timeline entry proves only the step it shows.
          </p>
        </details>
      </section>
      <section>
        <h2>Check before bringing changes back</h2>
        <p>
          Read the actual diff and test output. Check the result against your local starting point. Preserve
          local edits before applying anything. If setup failed, ask which prerequisite was missing. Use a{' '}
          <Link href="/codex/app">local session</Link> for tasks that depend on your current desktop.
        </p>
      </section>
    </Lesson>
  );
}
