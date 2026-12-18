import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { projectRules } from '@/lib/practice';

export const metadata = {
  title: 'What belongs in CLAUDE.md?',
  description:
    'Project instructions help Claude follow rules that apply across sessions. Check whether the project already has a shared file before writing a second one.',
};

export default function Page() {
  return (
    <Lesson
      path="/claude-md"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude project instructions', 'Claude Code best practices', 'Claude commands']}
      next={['/reference-files', 'Move specialist guidance into reference files']}
    >
      <section>
        <h2>Start with the rules that matter</h2>
        <p>
          Open <code>/memory</code> in Claude Code to inspect the active instructions. Look for an existing{' '}
          <code>AGENTS.md</code> as well as Claude-specific instructions. Read the{' '}
          <Link href="/agent-files">shared file rules</Link> before using <code>/init</code> to generate a new
          file.
        </p>
        <CodeBlock kind="file" title="Example project rules">
          {projectRules}
        </CodeBlock>
        <p>
          Use one team-approved home for these rules. A personal preference belongs in your personal settings
          or instructions. A deadline belongs with the task. Never include credentials, private records or
          instructions to open secret files.
        </p>
      </section>
      <section>
        <h2>Which file will Claude read?</h2>
        <CompareTable
          heading="Situation"
          leftHeader="Default behavior"
          rightHeader="Check"
          rows={[
            {
              label: 'Shared AGENTS.md only',
              left: 'Claude Code 2.1.277 and later can read it directly in supported sessions.',
              right: 'Use /memory and check Project instructions in /config.',
            },
            {
              label:
                'A project CLAUDE.md, .claude/CLAUDE.md or CLAUDE.local.md in this folder or an ancestor',
              left: 'Claude normally reads the Claude-specific instructions instead of automatically loading AGENTS.md.',
              right:
                'Check the entire parent path. A personal ~/.claude/CLAUDE.md does not by itself cause this switch.',
            },
            {
              label: 'A file explicitly imports @AGENTS.md',
              left: 'The import brings the referenced content into the parent instructions.',
              right: 'Check the import actually resolves. Do not duplicate the same rules by hand.',
            },
            {
              label: 'A managed or older installation',
              left: 'Version, administrator settings and available integrations can change discovery.',
              right:
                'Check the version and active settings. Ask the project owner before changing shared instructions.',
            },
          ]}
        />
        <p>
          Explicit imports such as <code>@README.md</code> load with the importing file. Use them only for
          material needed every time. For a long manual, tell the agent when to open the relevant section.
        </p>
      </section>
      <section>
        <h2>Two lessons from an earlier setup</h2>
        <p>
          Adapted from Brandon’s April 2026 guide. These are anonymized examples of working habits. Personal
          slash commands and project names from that setup are not built-in Claude features.
        </p>
        <CodeBlock
          kind="example"
          title="Historical example · adapted"
        >{`Before editing, read the files you plan to change and inspect existing edits.
Before reporting success, run the relevant check and name any missing evidence.`}</CodeBlock>
        <p>
          The first rule prevents guesses about an unfamiliar file. The second makes “done” observable. For a
          deck, that could mean checking the exported slides. For a website, it could mean opening the actual
          page on a phone.
        </p>
        <CodeBlock title="Test the two rules">{`Which rules would you apply to a request to update one paragraph? Identify the source file and propose a check for the final output. Stop before editing.`}</CodeBlock>
      </section>
    </Lesson>
  );
}
