import { Sequence } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Get a Codex task back on track',
  description:
    'If the result is unclear, stop additional changes. Verify the working folder and the actual output before deciding how to continue.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/tips-mistakes"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex best practices', 'Long-running work', 'Codex scheduled tasks', 'Codex worktrees']}
      next={['/codex/demo', 'Try the Codex demo']}
    >
      <Sequence
        steps={[
          ['alert', 'Pause the task'],
          ['folder', 'Check changed files'],
          ['check', 'Confirm the next step'],
        ]}
      />
      <section>
        <h2>Stop before making the problem bigger</h2>
        <CodeBlock title="Recovery prompt">{`Stop here. List the files you changed, checks you actually ran and anything still uncertain. Do not undo unrelated work. Identify which changes are local and whether anything reached another service. Make no further changes.`}</CodeBlock>
        <p>
          Use the stop control for an active task. Read the folder and change list. Look at the destination
          before retrying an external action. Never discard a whole working copy just to remove one unwanted
          change.
        </p>
      </section>
      <section>
        <h2>Diagnose the mismatch</h2>
        <CompareTable
          heading="What happened"
          leftHeader="Check first"
          rightHeader="Next useful request"
          rows={[
            {
              label: 'The file is missing',
              left: 'Local folder, worktree or cloud environment.',
              right: '“Show the saved path and the part of the file that answers the request.”',
            },
            {
              label: 'The test passed but the page looks wrong',
              left: 'Which test ran, which revision was open and the actual viewport.',
              right: '“Open the saved result at both widths and point out anything you could not inspect.”',
            },
            {
              label: 'A reviewer found no problems',
              left: 'Whether it saw the finished changes and the original input.',
              right: '“Cite one source line for each date in the output.”',
            },
            {
              label: 'A scheduled task missed its data',
              left: 'Latest run, input location and whether the computer and app were running.',
              right: '“Prepare a private report of missing inputs. Do not retry or post it.”',
            },
          ]}
        />
      </section>
      <section>
        <h2>Give longer jobs a finish line</h2>
        <p>
          On supported models and versions, <code>/persistent</code> or <code>/goal</code> can start
          Persistent mode. Availability varies. A long run can use substantially more allowance. Normal
          permissions still apply.
        </p>
        <CodeBlock title="Define completion without expanding access">{`In the sample project, check the empty-list message at desktop and phone widths. Finish when both views show “No items yet.” and the existing targeted test passes. Stop early if the project is missing, you need new access or the test would touch a live service. Do not commit, push or deploy. Show the evidence for each check.`}</CodeBlock>
        <p>
          For a short question, use a normal chat. Before repeating a longer job, run it once and check the
          actual result. Keep permanent <Link href="/codex/agents-md">project rules</Link> short. Include
          temporary deadlines in the request.
        </p>
      </section>
    </Lesson>
  );
}
