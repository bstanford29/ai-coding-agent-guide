import { Sequence } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { MistakeCard } from '@/components/mistake-card';

export const metadata = {
  title: 'Practical habits for Claude Code',
  description:
    'Make the task small enough to check. Ask for more planning when the work is ambiguous, expensive or difficult to reverse.',
};

export default function Page() {
  return (
    <Lesson
      path="/tips-mistakes"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude Code best practices', 'Claude commands', 'Checkpoints', 'Claude permission modes']}
      next={['/demo', 'Practice the habits in the two-tool demo']}
    >
      <Sequence
        steps={[
          ['chat', 'Ask for one result'],
          ['note', 'Open the result'],
          ['proof', 'Check it against the source'],
        ]}
      />
      <section>
        <h2>Start with one observable result</h2>
        <div className="space-y-3">
          <MistakeCard
            dont="“Clean up this whole folder.”"
            doThis="“Inspect these three reports. List duplicates with evidence. Wait before changing anything.”"
          />
          <MistakeCard
            dont="“Improve this screen.”"
            doThis="“Check the saved brief at phone width. Keep all three rows visible. Show the result at both widths.”"
          />
          <MistakeCard
            dont="“Remember everything from this meeting.”"
            doThis="“Keep the approval status with the source notes. Use a project rule for how to mark missing dates.”"
          />
        </div>
      </section>
      <section>
        <h2>Use the right amount of planning</h2>
        <p>
          For a typo, give the exact location and correction. For a change affecting several teams or live
          data, ask for the scope, alternatives, checks and recovery plan before editing. The consequences
          matter more than the file count.
        </p>
        <CodeBlock title="Get an approach before acting">{`Read the current workflow. Show which inputs, people and outputs would be affected by the proposed change. Name the smallest test and a recovery path. List uncertainties. Stop for review before editing or contacting anyone.`}</CodeBlock>
      </section>
      <section>
        <h2>Know when to start fresh</h2>
        <p>
          After finishing the meeting brief, start a new chat for an unrelated spreadsheet. Carry over only
          the relevant source and check. Use <code>/clear</code> for an unrelated terminal task,{' '}
          <code>/compact</code> to continue a long one or <code>/resume</code> to return to an earlier one.
          Check loaded rules again.
        </p>
        <p>
          If a mistake repeats, ask why. Missing evidence calls for a better input. A stable team convention
          may belong in <Link href="/agent-files">project instructions</Link>. A repeatable procedure can
          become a <Link href="/skills">skill</Link>. A one-off deadline stays in the task.
        </p>
      </section>
      <section>
        <h2>Check the work independently</h2>
        <p>
          Ask for the change, the actual check and anything still uncertain. Open the file, rerun the relevant
          check or compare with a source line. When visual evidence matters, supply a redacted screenshot.
          When a mistaken action could be costly, inspect and approve it yourself.
        </p>
        <CodeBlock title="Stop and inspect">{`Stop here. List only what changed, which checks ran and what remains unverified. Separate local changes from any external actions. Do not undo anything or continue until I review the evidence.`}</CodeBlock>
      </section>
    </Lesson>
  );
}
