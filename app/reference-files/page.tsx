import { FilePath } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'When should a rule load?',
  description:
    'Keep essential instructions short. Point to specialist material when a task actually needs it.',
};

export default function Page() {
  return (
    <Lesson
      path="/reference-files"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude project instructions', 'Claude Code best practices']}
      next={['/memory', 'Check what the tools remember']}
    >
      <FilePath folders={['.claude', 'rules']} file="report-sources.md">
        This example applies to Markdown files inside the reports folder.
      </FilePath>
      <section>
        <h2>Choose what loads on its own</h2>
        <CompareTable
          heading="Location or form"
          leftHeader="When Claude sees it"
          rightHeader="Good use"
          rows={[
            {
              label: 'Project instructions',
              left: 'At session start when the file is selected under the project’s instruction settings.',
              right: 'Rules for every task, such as preserving source files.',
            },
            {
              label: '.claude/rules/',
              left: 'Project rule files without a paths filter normally load at launch. Rules with paths load when matching files are in scope.',
              right: 'A writing convention for reports or checks for a particular code area.',
            },
            {
              label: 'An @path import',
              left: 'Loads along with its parent instructions, subject to access and approval.',
              right: 'A short shared rule that is always required.',
            },
            {
              label: 'An ordinary reference file',
              left: 'A path in prose tells Claude where to look. A docs folder has no automatic loading behavior by its name alone.',
              right: 'A long publishing checklist used only when preparing an approved release.',
            },
            {
              label: 'Auto memory',
              left: 'If enabled, Claude loads an index for the project and can read details when relevant.',
              right:
                'Personal context that may help later. Put required team rules in versioned instructions.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Example · Apply a rule to report files</h2>
        <p>
          Imagine a team whose reports live under <code>reports/</code>. In an authorized practice project,
          this rule belongs in <code>.claude/rules/report-sources.md</code>. The pattern matches Markdown
          files in the reports folder and its subfolders.
        </p>
        <CodeBlock kind="file" title="report-sources.md">{`---
paths:
  - "reports/**/*.md"
---

For report edits, cite one source per finding.
Separate confirmed decisions from proposed dates.
Leave missing owners and deadlines marked unknown.`}</CodeBlock>
        <p>
          Open a fresh session. Ask Claude to read a sample report and explain the applicable rule. In a
          separate fresh session, try an unrelated file. Check the results against your file layout and active
          project settings.
        </p>
      </section>
      <section>
        <h2>Example · Keep a long manual optional</h2>
        <CodeBlock
          kind="example"
          title="Instruction to read a reference on demand"
        >{`When preparing the monthly summary, read the reconciliation section
of docs/reporting.md before calculating totals. If it is missing, stop.`}</CodeBlock>
        <p>
          This is an instruction to look something up. An explicit import such as{' '}
          <code>@docs/reporting.md</code> loads the whole document with its parent. Ask the agent to cite the
          section it actually used.
        </p>
        <Callout title="One home for each rule">
          Before adding a second instruction file, check{' '}
          <Link href="/agent-files">which rules load in both tools</Link>. An ordinary folder named{' '}
          <code>.claude/docs</code> is a personal convention.
        </Callout>
      </section>
    </Lesson>
  );
}
