import { FilePath } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';

export const metadata = {
  title: 'Build a reusable Codex skill',
  description:
    'A skill packages a repeatable procedure and its supporting files. Start with the instructions for one task you already know how to check.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/skills"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex skills', 'Claude skills', 'Codex best practices']}
      next={['/codex/subagents', 'Split a review into independent questions']}
    >
      <FilePath folders={['.agents', 'skills', 'weekly-brief']} file="SKILL.md">
        Save the recipe here. Use /skills to look for weekly-brief in Codex.
      </FilePath>
      <section>
        <h2>Save the steps in the right folder</h2>
        <p>
          For a project, use <code>.agents/skills/weekly-brief/SKILL.md</code>. Codex looks for project skills
          from the working directory toward the repository root. Check for an existing skill with that name.
          The Claude Code folder convention is <Link href="/skills">different</Link>.
        </p>
        <CodeBlock kind="file" title="Codex · weekly-brief/SKILL.md">{`---
name: weekly-brief
description: Draft a weekly brief from numbered meeting notes.
---

Read only the notes supplied with the request.
If no notes were supplied, ask for them and stop.
Draft in this conversation. Cite the source line for each decision.
List action, owner and due date. Mark missing details unknown.
Keep proposals in a separate open questions section.
Do not change files, contact anyone or post the brief.
Before finishing, compare the draft with every source line.`}</CodeBlock>
        <p>
          The file starts with a name and description. Both are required. Give the skill a name that says what
          it does. A clear name is particularly useful because some CLI versions initially list only names and
          locations.
        </p>
      </section>
      <section>
        <h2>Choose it on purpose</h2>
        <p>
          In the Codex CLI or extension, look for <code>/skills</code> or type <code>$</code> and select{' '}
          <code>weekly-brief</code>. In a supported ChatGPT chat, use <code>@</code> to choose the skill. If
          it is missing, check the folder, restart the session and verify your workspace permits it.
        </p>
        <CodeBlock
          kind="prompt"
          title="After selecting weekly-brief"
        >{`Draft the brief using these fictional notes only.
[1] We approved a two-office pilot.
[2] Rui will draft the announcement. No date was set.
[3] A May launch is under discussion.`}</CodeBlock>
        <p>
          Expect an approved pilot, one action for Rui with no deadline, and an open question about May. Check
          every claim against the three lines. Ask for the same brief without providing notes in a new chat.
          The skill should request the missing input.
        </p>
      </section>
      <section>
        <h2>Decide whether to keep it</h2>
        <ul>
          <li>
            Keep a short worked example only if it improves the output. Avoid embedding real client details.
          </li>
          <li>
            Reserve <Link href="/codex/agents-md">project instructions</Link> for rules that apply regardless
            of the selected skill.
          </li>
          <li>
            Inspect optional scripts before running them. Review a repeatable task manually before considering
            a schedule.
          </li>
        </ul>
      </section>
    </Lesson>
  );
}
