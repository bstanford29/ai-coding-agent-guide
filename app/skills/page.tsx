import { FilePath } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Turn a repeated task into a Claude skill',
  description:
    'A skill is a small folder of instructions for a specific job. Make one after the same steps have produced useful results more than once.',
};

export default function Page() {
  return (
    <Lesson
      path="/skills"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude skills', 'Steering Claude', 'Claude commands']}
      next={['/hooks', 'Learn when a hook makes sense']}
    >
      <FilePath folders={['.claude', 'skills', 'weekly-brief']} file="SKILL.md">
        Put the recipe in the project’s .claude folder. Run it with /weekly-brief.
      </FilePath>
      <section>
        <h2>Pick the right place for a rule</h2>
        <CompareTable
          heading="Need"
          leftHeader="Use"
          rightHeader="Example"
          rows={[
            {
              label: 'A rule for every task',
              left: 'Project instructions',
              right: 'Keep original notes unchanged.',
            },
            {
              label: 'A process you repeat',
              left: 'A skill you select when needed',
              right: 'Turn numbered notes into a weekly brief.',
            },
            {
              label: 'A command at a specific event',
              left: 'A reviewed and tested hook',
              right: 'Show a local notification when attention is needed.',
            },
          ]}
        />
        <p>
          A skill can include examples, references or scripts. Begin with instructions only. The skill list
          can use context, and selected instructions take more. A useful description helps selection without
          guaranteeing it.
        </p>
      </section>
      <section>
        <h2>Worked example · A private draft</h2>
        <p>
          For your own practice project, the file goes in <code>.claude/skills/weekly-brief/SKILL.md</code>.
          For a personal skill across projects, use <code>~/.claude/skills/weekly-brief/SKILL.md</code>. Use
          one location and check it does not already exist.
        </p>
        <CodeBlock kind="file" title="Claude Code · weekly-brief/SKILL.md">{`---
name: weekly-brief
description: Draft a weekly brief from numbered meeting notes.
disable-model-invocation: true
---

Read only the notes supplied with the request.
If no notes were supplied, ask for them and stop.
Draft in this conversation. Cite the source line for each decision.
List action, owner and due date. Mark missing details unknown.
Keep proposals in a separate open questions section.
Do not change files, contact anyone or post the brief.
Before finishing, compare the draft with every source line.`}</CodeBlock>
        <p>
          The lines between the two groups of dashes are settings. The name can default to the folder name. A
          description is recommended. Here <code>disable-model-invocation: true</code> reserves selection for
          you. The procedure is intentionally draft-only.
        </p>
        <Callout variant="warn" title="Inspect any tool permissions">
          <code>allowed-tools</code> can pre-approve matching tool calls. It does not restrict the skill to
          just those tools. Avoid adding broad access. Inspect scripts and supporting files before trusting a
          skill.
        </Callout>
      </section>
      <section>
        <h2>Test both paths</h2>
        <p>
          After you save the file, check the slash menu in a fresh session. If the skill is present, invoke it
          explicitly with the fictional notes.
        </p>
        <CodeBlock kind="prompt" title="Try the skill in Claude Code">{`/weekly-brief
[1] We approved a two-office pilot.
[2] Rui will draft the announcement. No date was set.
[3] A May launch is under discussion.`}</CodeBlock>
        <p>
          The trial is approved, Rui’s deadline is unknown and May is still a proposal. Try{' '}
          <code>/weekly-brief</code> in a fresh conversation without notes. It should ask for input and stop.
          Confirm that neither run changed files or sent anything.
        </p>
        <p>
          Older files in <code>.claude/commands/</code> still work and may be invoked automatically. Review
          them before reuse. See <Link href="/codex/skills">how Codex stores the same procedure</Link>.
        </p>
      </section>
    </Lesson>
  );
}
