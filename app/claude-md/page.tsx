import { FilePath } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { projectRules } from '@/lib/practice';

export const metadata = {
  title: 'How Claude Code reads AGENTS.md',
  description:
    'Keep the same AGENTS.md for Claude Code and Codex. A quick check tells you whether Claude picked up your project rules.',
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
      <FilePath folders={['Agent practice']} file="AGENTS.md">
        Start Claude Code here. In the terminal, check which files appear in /memory.
      </FilePath>
      <section>
        <h2>Open the folder that contains AGENTS.md</h2>
        <p>
          Claude Code 2.1.277 and later can read <code>AGENTS.md</code> directly. Use the{' '}
          <Link href="/agent-files">shared starter file</Link> at the top of the project. You only need to
          maintain one copy of the rules.
        </p>
        <CodeBlock kind="file" title="AGENTS.md">
          {projectRules}
        </CodeBlock>
        <p>
          Use one team-approved home for these rules. A personal preference belongs in your personal settings
          or instructions. A deadline belongs with the task. Never include credentials, private records or
          instructions to open secret files.
        </p>
      </section>
      <section>
        <h2>Check the active instructions</h2>
        <p>
          Start a fresh Claude Code session. In the terminal, open <code>/memory</code> and look for the file.
          Check <strong>Project instructions</strong> in <code>/config</code> if it’s missing. Confirm the
          folder and version before changing anything.
        </p>
        <details>
          <summary>What can prevent AGENTS.md from loading?</summary>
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
        </details>
        <p>
          Explicit imports such as <code>@README.md</code> load with the importing file. Use them only for
          material needed every time. For a long manual, tell the agent when to open the relevant section.
        </p>
      </section>
      <section>
        <h2>Test a rule before trusting it</h2>
        <p>
          These two rules come from an earlier version of this guide. Add only rules that suit your project.
        </p>
        <CodeBlock
          kind="example"
          title="Two rules for an editing task"
        >{`Before editing, read the files you plan to change and inspect existing edits.
Before reporting success, run the relevant check and name any missing evidence.`}</CodeBlock>
        <p>
          The first rule reduces guesswork about an unfamiliar file. The second makes “done” observable. For a
          deck, that could mean checking the exported slides. For a website, it could mean opening the actual
          page on a phone.
        </p>
        <CodeBlock title="Test the two rules">{`Which rules would you apply to a request to update one paragraph? Identify the source file and propose a check for the final output. Stop before editing.`}</CodeBlock>
      </section>
    </Lesson>
  );
}
