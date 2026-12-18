import { Sequence } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'What should the agent remember?',
  description:
    'Separate personal preferences, team rules and facts that may expire. You can check and correct each one in a different place.',
};

export default function Page() {
  return (
    <Lesson
      path="/memory"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude project instructions', 'Codex memories', 'Codex project instructions']}
      next={['/thinking-controls', 'Decide how much planning a task needs']}
    >
      <Sequence
        steps={[
          ['person', 'My preferences'],
          ['note', 'Shared project rules'],
          ['date', 'Facts for this task'],
        ]}
        choices
      />
      <section>
        <h2>Use the right place for each fact</h2>
        <CompareTable
          heading="Example"
          leftHeader="Keep it in"
          rightHeader="Reason"
          rows={[
            {
              label: '“I prefer a one-page summary.”',
              left: 'Personal preferences or memory, if enabled.',
              right: 'It helps your workflow without imposing a format on everyone.',
            },
            {
              label: '“Every decision needs a source.”',
              left: 'Reviewed project instructions.',
              right: 'The rule needs to apply to everyone working on the project.',
            },
            {
              label: '“The launch may be 15 January.”',
              left: 'Current notes, with the source and approval status.',
              right: 'A proposal can expire or change. Check the latest decision record each time.',
            },
            {
              label: '“Write the same weekly brief.”',
              left: 'A skill with a worked example.',
              right: 'You want a reusable procedure when that task comes up.',
            },
          ]}
        />
        <p>These are examples of how to organize information. The tools have their own memory systems.</p>
      </section>
      <section>
        <h2>Inspect Claude Code</h2>
        <p>
          Use <code>/memory</code> to inspect instructions and the auto memory controls. When enabled, auto
          memory is project-scoped. At launch Claude reads up to the first 200 lines or 25 KB of the{' '}
          <code>MEMORY.md</code> index, whichever comes first. Detailed notes can live in separate files.
        </p>
        <p>
          Review the relevant entry in the memory view. Correct an outdated preference or remove it if
          appropriate. Check the current source for facts such as a due date. A personal note cannot replace a
          team policy.
        </p>
      </section>
      <section>
        <h2>Inspect Codex</h2>
        <p>
          Where available, use <code>/memories</code> to see whether this chat can use or contribute to local
          memories. In ChatGPT desktop, check <strong>Settings → Personalization</strong> for Codex memory on
          the selected machine. Local updates can happen later.
        </p>
        <p>
          ChatGPT on the web uses its own memory settings. A different computer or host may have different
          information. Use <Link href="/codex/agents-md">project instructions</Link> for shared requirements.
        </p>
      </section>
      <section>
        <h2>Correct an assumption</h2>
        <CodeBlock title="Separate evidence from recollection">{`Answer from this fictional record only: [1] The team proposed Friday. [2] The decision was deferred. What is the approved date? List any conflict with earlier context. Do not change files or save a new preference.`}</CodeBlock>
        <p>
          The approved date is unknown. If the tool supplies a date, inspect the source and active
          instructions before changing a setting. Test again in a fresh chat. Keep confidential information
          out of memory.
        </p>
      </section>
    </Lesson>
  );
}
