import { Sequence } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Claude Code commands',
  description:
    'Type a slash inside Claude Code to see the commands available in that session. Some open controls. Others ask the model to do work and may use your allowance.',
};

export default function Page() {
  return (
    <Lesson
      path="/slash-commands"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude commands', 'Claude skills', 'Claude reviews', 'Checkpoints']}
      next={['/thinking-controls', 'Choose a plan or a reasoning level']}
    >
      <Sequence
        steps={[
          ['terminal', 'Type / in Claude Code'],
          ['check', 'Choose /help'],
          ['screen', 'See available controls'],
        ]}
      />
      <section>
        <h2>Follow a task from start to finish</h2>
        <p>
          Use the slash menu inside Claude Code. Your operating system’s terminal has a different command
          language. Commands vary between the terminal, desktop app and editor.
        </p>
        <CompareTable
          heading="Command"
          leftHeader="Purpose"
          rightHeader="Try it when"
          rows={[
            {
              label: '/help',
              left: 'See controls and shortcuts.',
              right: 'Your screen differs from this lesson.',
            },
            {
              label: '/permissions',
              left: 'Inspect permission rules.',
              right: 'An edit went ahead without a prompt.',
            },
            {
              label: '/plan',
              left: 'Ask for a plan before implementation.',
              right: 'Several files might change and you need to agree on the scope.',
            },
            {
              label: '/diff',
              left: 'Inspect changes in the working tree.',
              right: 'You want to know what actually changed.',
            },
            {
              label: '/code-review',
              left: 'Ask for a review of the current changes.',
              right: 'You have a finished diff. Read the findings before applying fixes.',
            },
            {
              label: '/verify',
              left: 'Ask Claude to run and check the application.',
              right: 'You can safely run a trusted example locally. Confirm what it actually opened.',
            },
            {
              label: '/rewind',
              left: 'Open checkpoint options.',
              right: 'You need to inspect which tracked files or messages can be restored.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Keep the conversation manageable</h2>
        <CompareTable
          heading="Command"
          leftHeader="What it does"
          rightHeader="What to remember"
          rows={[
            {
              label: '/context',
              left: 'Shows what occupies the conversation.',
              right: 'Remove unrelated inputs before adding more.',
            },
            {
              label: '/compact',
              left: 'Summarizes prior discussion to free space.',
              right: 'Restate critical constraints and compare the summary with the source.',
            },
            {
              label: '/clear',
              left: 'Starts a new conversation.',
              right: 'Project instructions can still load. This does not undo file changes.',
            },
            {
              label: '/resume',
              left: 'Opens an earlier conversation.',
              right: 'Recheck current files before acting on old information.',
            },
            {
              label: '/btw',
              left: 'Asks a side question.',
              right: 'Use it for a short detour. Put important decisions back in the task.',
            },
            {
              label: '/usage',
              left: 'Shows usage and estimates where available.',
              right: '/cost is an alias. /statusline configures a display.',
            },
            {
              label: '/memory',
              left: 'Inspects loaded instructions and memory.',
              right: 'Review the right project before changing rules.',
            },
            {
              label: '/mcp',
              left: 'Shows connected services and tools.',
              right: 'Check the actual tool call before crediting a source.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Make a shortcut for a status draft</h2>
        <p>
          New custom commands use the skills system. Old <code>.claude/commands/</code> files may be selected
          automatically. For an optional example, put the following instructions in a new{' '}
          <code>.claude/skills/status-draft/SKILL.md</code> in a practice project.
        </p>
        <CodeBlock kind="file" title="Manual status draft">{`---
name: status-draft
description: Draft a status update from supplied notes.
disable-model-invocation: true
---

Use only the notes supplied in this request.
Write three lines in chat: completed, blocked and next step.
Mark anything unsupported unknown. If notes are missing, ask and stop.
Do not run commands, modify files or post the update.`}</CodeBlock>
        <CodeBlock
          kind="prompt"
          title="After the skill appears in the menu"
        >{`/status-draft The checklist is ready. Finance has not confirmed the budget. Jo will follow up tomorrow.`}</CodeBlock>
        <p>
          Check that the budget remains open, the follow-up has the right owner and the draft stays in chat.
          For safeguards beyond instructions, inspect the active permissions.
        </p>
      </section>
    </Lesson>
  );
}
