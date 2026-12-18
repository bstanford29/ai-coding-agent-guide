import { SplitWork } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { notes } from '@/lib/practice';

export const metadata = {
  title: 'Give a reviewer one question',
  description:
    'A subagent is a helper that handles part of a task. Use one when it can answer an independent question and the extra time and usage are worthwhile.',
};

export default function Page() {
  return (
    <Lesson
      path="/subagents"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude subagents', 'Claude Code best practices', 'Claude worktrees', 'Claude commands']}
      next={['/worktrees', 'Set up separate working folders']}
    >
      <SplitWork
        source="Brief and notes"
        first="Check all three tasks"
        second="Verify dates and owners"
        review
      />
      <section>
        <h2>Choose the right kind of help</h2>
        <CompareTable
          heading="Work"
          leftHeader="Give it to"
          rightHeader="Why"
          rows={[
            {
              label: 'Find where a label appears',
              left: 'A read-only explorer or your current session.',
              right: 'The answer needs file names and references.',
            },
            {
              label: 'Challenge a finished brief',
              left: 'A fresh reviewer with the source and the saved output.',
              right: 'A reviewer who starts before the draft is ready can miss the final change.',
            },
            {
              label: 'Try a different approach with the same background',
              left: 'A fork, if available.',
              right:
                'A fork can inherit the conversation, including its assumptions. It is less independent.',
            },
            {
              label: 'Edit two independent areas',
              left: 'Writers in separate working copies, with clear ownership.',
              right: 'Separate contexts alone do not prevent file conflicts.',
            },
          ]}
        />
        <p>
          Claude can delegate work automatically. A separate context can save space in the main discussion,
          but each helper sends its own requests and uses your allowance. For a quick question, stay in the
          same chat.
        </p>
      </section>
      <section>
        <h2>Review the actual brief</h2>
        <p>
          Finish the <Link href="/day-1-wins">practice exercise</Link>. Wait until the file is saved. In a
          fresh conversation with the same folder, provide the numbered notes and this request. Check the
          reviewer has read access to the correct copy.
        </p>
        <CodeBlock title="Delegate one read-only check">{`Ask a fresh reviewer with read access only to compare brief.html with the numbered notes below. Check dates, owners and commitments. Give the source line and the incorrect text for each issue. Do not change any files. If the reviewer cannot see both inputs, stop.

${notes}`}</CodeBlock>
        <p>
          Confirm that the reviewer treated the launch as a proposal. If it claims a mistake, open both
          versions yourself. Do not rely on a summary passed down from the writer.
        </p>
      </section>
      <section>
        <h2>Optional custom role</h2>
        <p>
          For repeated reviews, use <code>/agents</code> or a project file under <code>.claude/agents/</code>.
          Inspect the tool list before use. This example only needs the file reader. It has no shell or
          editing tool.
        </p>
        <CodeBlock kind="file" title="Example · .claude/agents/brief-reviewer.md">{`---
name: brief-reviewer
description: Compare a completed brief with numbered source notes.
tools: Read
---

Read only the named brief and the supplied notes.
Report unsupported commitments and missing actions with source lines.
If either input is missing, stop and name the missing input.`}</CodeBlock>
        <p>
          Read access can still expose confidential material. Use a practice folder. Check that both inputs
          are available and that the reviewer reports missing evidence when one is absent.
        </p>
      </section>
    </Lesson>
  );
}
