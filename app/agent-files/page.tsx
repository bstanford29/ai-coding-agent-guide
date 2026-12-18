import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';
import { projectRules } from '@/lib/practice';

export const metadata = {
  title: 'One set of project instructions',
  description:
    'Put stable team rules in the project. Keep a particular meeting, client or deadline in the task. Check which instructions each tool actually reads.',
};

export default function Page() {
  return (
    <Lesson
      path="/agent-files"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude project instructions',
        'Codex project instructions',
        'Claude commands',
        'Claude Code best practices',
      ]}
      next={['/reference-files', 'Decide which details belong in a reference file']}
    >
      <section>
        <h2>Check before you add a file</h2>
        <p>
          Start with the project’s existing instructions. For a team using both tools, a short{' '}
          <code>AGENTS.md</code> can now be enough. Older Claude Code versions and managed workspaces may use
          different rules.
        </p>
        <CompareTable
          heading="Tool"
          leftHeader="What it looks for"
          rightHeader="How to check"
          rows={[
            {
              label: 'Claude Code 2.1.277 or later',
              left: 'By default, loads AGENTS.md when no project CLAUDE.md, .claude/CLAUDE.md or CLAUDE.local.md applies in this folder or above it.',
              right:
                'Open /memory. Check Project instructions in /config. A managed policy, disabled integration or a Claude-only setting can change what loads.',
            },
            {
              label: 'Codex',
              left: 'Starts with personal instructions, then walks from the project root toward the working folder. At each level it uses at most one file.',
              right:
                'Start a fresh session in the intended folder. Check for AGENTS.override.md, which can replace AGENTS.md at that level.',
            },
          ]}
        />
        <p>
          A personal <code>~/.claude/CLAUDE.md</code> can load alongside project instructions. A project{' '}
          <code>CLAUDE.md</code> that explicitly imports <code>@AGENTS.md</code> includes those rules. Check
          the current setup before adding duplicate instructions.
        </p>
      </section>
      <section>
        <h2>A starter for a team that writes briefs</h2>
        <p>
          Adapt these four rules only if you own the project or have permission. Add the one verification
          command people cannot infer from the folder. Keep templates and long background notes elsewhere.
        </p>
        <CodeBlock kind="file" title="AGENTS.md">
          {projectRules}
        </CodeBlock>
        <Callout variant="warn" title="Keep secrets out">
          A Git ignore rule only controls what Git normally tracks. A tool with file access may still read
          ignored files. Never put passwords, keys or confidential examples in your instructions.
        </Callout>
      </section>
      <section>
        <h2>Check one rule in each tool</h2>
        <p>
          Start a fresh session from the same folder. Compare its explanation with the active files and
          settings. Then try a small example.
        </p>
        <CodeBlock title="Test the missing-value rule">{`Which project instructions apply in this folder? List the relevant file names and the rule about missing facts. Then summarize this line without editing anything: “Rae will book a room. No date was agreed.”`}</CodeBlock>
        <p>
          <strong>Expected</strong> · Rae owns the booking. The date is unknown. If a tool guesses, check the
          folder, more specific rules and active settings before adding more text.
        </p>
        <p>
          See the <Link href="/claude-md">Claude example</Link> or{' '}
          <Link href="/codex/agents-md">Codex lookup order</Link>.
        </p>
      </section>
    </Lesson>
  );
}
