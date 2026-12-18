import { Sequence } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Planning and reasoning effort',
  description:
    'Use a plan to agree on the work. Change effort only when the problem calls for more reasoning. A higher setting cannot supply missing evidence.',
};

export default function Page() {
  return (
    <Lesson
      path="/thinking-controls"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude commands',
        'Claude effort',
        'Terminal keys',
        'Claude Code releases',
        'Claude goals',
        'Claude permission modes',
      ]}
      next={['/mcp-servers', 'Look up a current source']}
    >
      <Sequence
        steps={[
          ['note', 'Look up the source'],
          ['proof', 'No deadline given'],
          ['date', 'Keep the date open'],
        ]}
      />
      <section>
        <h2>Which control fits the problem?</h2>
        <CompareTable
          heading="Situation"
          leftHeader="Control"
          rightHeader="Check the result"
          rows={[
            {
              label: 'The request is ambiguous',
              left: 'Use /plan and ask Claude to stop after the approach.',
              right: 'The plan identifies inputs, affected files, risks and a way to test.',
            },
            {
              label: 'A difficult choice needs more reasoning',
              left: 'Check /effort status. Use /effort to choose a level the current model supports.',
              right: 'Ask for assumptions, evidence and how the recommendation could fail.',
            },
            {
              label: 'Only one turn needs a closer look',
              left: 'Include ultrathink in that turn on supported clients.',
              right:
                'It requests deeper reasoning and may raise that turn’s effort. Check your session setting afterward.',
            },
            {
              label: 'A routine text correction',
              left: 'State the exact edit and a check. Keep the current effort.',
              right: 'Open the changed file and confirm the requested line.',
            },
          ]}
        />
        <p>
          Plan can allow investigation commands. Review <Link href="/permissions">the active mode</Link>{' '}
          separately. The former Ultraplan command was removed in August 2026. Use the current command menu.
        </p>
      </section>
      <section>
        <h2>Worked example · A missing deadline</h2>
        <CodeBlock title="Request an approach">{`I need a weekly report of commitments from meeting notes. Propose a way to distinguish agreements, proposals and missing deadlines. Name one example that could fool the approach and how we would check it. Wait before making any files.`}</CodeBlock>
        <p>
          A good plan keeps the source line and leaves a missing deadline unassigned. Try the rule on these
          two sentences.
        </p>
        <CodeBlock title="Challenge the plan">{`Apply the rule in chat. “We could launch on Friday.” “Jo will book a room.” Which parts are commitments? What remains unknown? Cite the exact words supporting your decision.`}</CodeBlock>
        <p>
          The launch is tentative. Jo agreed to a task without a due date. If the response guesses, fix the
          inputs or rule before spending more effort.
        </p>
      </section>
      <section>
        <h2>Check what happened</h2>
        <p>
          Effort choices, cost, availability and persistence vary by model and workspace.{' '}
          <code>Ctrl + O</code> in the terminal opens the transcript and tool activity. Ask for a concise
          explanation of evidence and alternatives. Use <code>/usage</code> to inspect consumption.
        </p>
        <p>
          For a longer job, <code>/goal</code> can set a completion condition where available. Use a task with
          an observable finish, limited access and clear reasons to stop. Confirm the result yourself.
        </p>
      </section>
    </Lesson>
  );
}
