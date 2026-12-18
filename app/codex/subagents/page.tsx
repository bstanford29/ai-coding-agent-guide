import { SplitWork } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { CodexAppAgentsMockup } from '@/components/codex-mockups';
import { notes } from '@/lib/practice';

export const metadata = {
  title: 'Split a review into two questions',
  description:
    'Use parallel helpers only when they can work independently. One can check coverage while another checks the evidence. The main conversation resolves disagreements.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/subagents"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex subagents', 'Codex best practices', 'Codex worktrees', 'Codex commands']}
      next={['/codex/worktrees', 'Separate parallel edits with worktrees']}
    >
      <SplitWork
        source="Brief and notes"
        first="Check all three tasks"
        second="Verify dates and owners"
        review
      />
      <section>
        <h2>Start with a finished file</h2>
        <p>
          Use the <Link href="/day-1-wins">fictional brief</Link>. Wait for the writer to finish. Make{' '}
          <code>brief.html</code> and the original notes available in the same working folder or as
          attachments. Give both reviewers a read-only task. Limit tool access where your workspace supports
          it.
        </p>
        <CodeBlock title="Two separate checks">{`Use two read-only subagents to review the saved brief.html against the notes below. No edits, commands that change state or external actions.

1. Coverage: verify the decision, all three tasks and the open question. List any omission by line.
2. Evidence: flag invented owners, deadlines or approvals. Quote the unsupported text and cite the source.

If either reviewer lacks an input, report that gap. Wait for both, reconcile disagreements against the notes and give me one list of supported findings.

${notes}`}</CodeBlock>
        <CodexAppAgentsMockup />
        <p>
          A complete table can still have a wrong date. Check each finding against the source. If one helper
          never opened the file, the review is incomplete.
        </p>
      </section>
      <section>
        <h2>When parallel work helps</h2>
        <CompareTable
          heading="Request"
          leftHeader="Split?"
          rightHeader="Reason"
          rows={[
            {
              label: 'Check totals and verify citations in a completed report',
              left: 'Yes, if both reviewers have the final file.',
              right: 'The checks have different evidence and can run independently.',
            },
            {
              label: 'Write a new report and review the version being edited',
              left: 'Wait for the writer.',
              right: 'The reviewer needs the final version.',
            },
            {
              label: 'Fix the same function in two chats',
              left: 'Keep one writer.',
              right: 'A second writer can overwrite a good change. Use separate copies for alternatives.',
            },
          ]}
        />
        <p>
          In local Codex clients, ask for delegation explicitly. Applicable project or skill instructions can
          also request it. In the interactive CLI, <code>/subagents</code> can show active helpers. Confirm
          which work actually ran. More helpers can use more time and allowance.
        </p>
      </section>
    </Lesson>
  );
}
