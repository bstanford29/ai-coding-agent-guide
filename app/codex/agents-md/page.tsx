import { FilePath } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { AgentsMdPreview } from '@/components/codex-mockups';

export const metadata = {
  title: 'How Codex reads AGENTS.md',
  description:
    'Use the same AGENTS.md for Codex and Claude Code. Where you start Codex determines which project rules it reads.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/agents-md"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex project instructions', 'Codex best practices']}
      next={['/codex/config', 'Choose session or project settings']}
    >
      <FilePath folders={['sample-guide', 'reports']} file="AGENTS.override.md">
        In this example, Codex reads the project rules first, then the reports override.
      </FilePath>
      <section>
        <h2>Trace a session from home to the working folder</h2>
        <ol>
          <li>
            <strong>Personal first.</strong> In the Codex home directory, normally <code>~/.codex</code>,
            Codex uses the first nonempty file from <code>AGENTS.override.md</code> and <code>AGENTS.md</code>
            .
          </li>
          <li>
            <strong>Project next.</strong> Codex walks from the project root toward where you started. If it
            cannot find a root it checks the working folder. Within each directory it checks the override,
            then the regular file, then configured fallback names. It includes at most one file per directory.
          </li>
          <li>
            <strong>Nearby rules last.</strong> A more specific instruction can override an earlier one. The
            combined size limit can also exclude text. Keep files short.
          </li>
        </ol>
        <AgentsMdPreview />
      </section>
      <section>
        <h2>Example · Two folders, two sets of checks</h2>
        <CodeBlock kind="example" title="Illustrative project tree">{`sample-guide/
  AGENTS.md
  reports/
    AGENTS.md
    AGENTS.override.md
    weekly.md`}</CodeBlock>
        <p>
          Start in <code>sample-guide/reports</code>. With nonempty files in this example, Codex reads the
          root file and the reports override. The regular reports file is skipped. Starting at the root gives
          a different initial set. This example illustrates precedence. You rarely need an override.
        </p>
        <CodeBlock kind="file" title="Example root AGENTS.md for this guide">{`# Guide changes

- Use npm run check:routes with the local site running.
- Keep the original lesson URLs. Ask before publishing.
- Open the changed lesson at desktop and phone widths.
- Report the route result and any check you could not perform.`}</CodeBlock>
        <p>
          Use the actual check for your project. Avoid repeating information the tool can read from package
          files. Never include credentials.
        </p>
      </section>
      <section>
        <h2>Verify before editing</h2>
        <p>
          Start a fresh session in the folder where you intend to work. Compare the answer with the actual
          files. In a non-code project, the check could be reconciling the totals in a report.
        </p>
        <CodeBlock title="Check the effective instructions">{`What is your working folder? Which instruction files apply here, and which more specific rule takes priority? List the verification step and the boundary for publishing. Do not change files.`}</CodeBlock>
        <p>
          If the answer looks wrong, check the folder, empty files, overrides and size limit. For teams that
          also use Claude Code, see <Link href="/agent-files">the shared AGENTS.md starter</Link>.
        </p>
      </section>
    </Lesson>
  );
}
