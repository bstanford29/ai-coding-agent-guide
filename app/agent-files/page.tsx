import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';
import { Icon } from '@/components/icon';
import { projectRules } from '@/lib/practice';

export const metadata = {
  title: 'One AGENTS.md for both tools',
  description:
    'Claude Code and Codex both support AGENTS.md. Write your team’s standing instructions once, then check that each tool follows them.',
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
        <h2>Start with one shared file</h2>
        <p>
          Open the top folder of the project. If it already contains <code>AGENTS.md</code>, read it before
          proposing an edit. For a new project, put one plain-text file named <code>AGENTS.md</code> there.
          Both tools can use that same file.
        </p>
        <p>
          Include the rules you would repeat on every task. Keep the people, deadlines and details of a
          particular meeting in the prompt. Here’s a starter for a team that writes briefs.
        </p>
        <CodeBlock kind="file" title="AGENTS.md">
          {projectRules}
        </CodeBlock>
        <p>
          <a
            className="starter"
            download="AGENTS.md"
            href={'data:text/markdown;charset=utf-8,' + encodeURIComponent(projectRules + '\n')}
          >
            <Icon name="download" size={17} /> Download AGENTS.md
          </a>
        </p>
        <p>
          Try it in your practice folder. Review any existing instructions with the project owner before
          changing them.
        </p>
        <Callout variant="warn" title="Keep secrets out">
          A Git ignore rule only controls what Git normally tracks. A tool with file access may still read
          ignored files. Never put passwords, keys or confidential examples in your instructions.
        </Callout>
      </section>
      <section>
        <h2>Check that the file loaded</h2>
        <CompareTable
          heading="Tool"
          leftHeader="Where it looks"
          rightHeader="What to check"
          rows={[
            {
              label: 'Claude Code',
              left: 'Version 2.1.277 or later can read AGENTS.md directly. Existing Claude-specific project files or managed settings can change that default.',
              right:
                'In a terminal session, open /memory to check loaded files. Look for Project instructions in /config.',
            },
            {
              label: 'Codex',
              left: 'After personal instructions, Codex checks each folder from the project root to your working folder.',
              right:
                'Start a new session in the intended folder. An AGENTS.override.md can take priority over AGENTS.md in that folder.',
            },
          ]}
        />
        <p>
          For help, see <Link href="/claude-md">AGENTS.md in Claude Code</Link> or{' '}
          <Link href="/codex/agents-md">AGENTS.md in Codex</Link>.
        </p>
      </section>
      <section>
        <h2>Try the same rule in both tools</h2>
        <p>
          Start a fresh session from the same folder. Compare its explanation with the active files and
          settings. Then try a small example.
        </p>
        <CodeBlock title="Test the missing-value rule">{`Which project instructions apply in this folder? List the relevant file names and the rule about missing facts. Then summarize this line without editing anything: “Rae will book a room. No date was agreed.”`}</CodeBlock>
        <p>
          <strong>Expected</strong> · Rae owns the booking. The date is unknown. If a tool guesses, check the
          folder, more specific rules and active settings before adding more text.
        </p>
      </section>
    </Lesson>
  );
}
