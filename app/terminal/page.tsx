import { FolderCheck } from '@/components/folder-check';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';
import { TerminalMockup, TermPrompt, TermLine } from '@/components/terminal-mockup';

export const metadata = {
  title: 'Claude Code in the terminal',
  description:
    'A terminal is a window for typed commands. Check which folder you are in before you start. Once Claude opens, type your request in plain language.',
};

export default function Page() {
  return (
    <Lesson
      path="/terminal"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Terminal quickstart',
        'Terminal keys',
        'Claude status line',
        'Claude permission modes',
        'Claude commands',
        'Checkpoints',
      ]}
      next={['/slash-commands', 'Look up Claude commands']}
    >
      <section>
        <h2>Read the screen from the folder up</h2>
        <FolderCheck project="Agent practice" />
        <p>
          After <Link href="/install">installing the CLI</Link>, open the terminal in your practice folder.
          Run the command above. Your path will differ. Check that it ends in the folder you chose.
        </p>
        <CodeBlock kind="terminal" title="Open in Manual mode">{`claude --permission-mode manual`}</CodeBlock>
        <TerminalMockup
          title="Agent practice"
          caption="Illustration · The mode, working folder and a request inside Claude Code."
        >
          <TermLine muted>Claude Code · Agent practice</TermLine>
          <TermLine accent>Manual mode on</TermLine>
          <TermPrompt>Explain the five meeting notes in this chat. Make no edits.</TermPrompt>
          <TermLine>Paste the five notes so I can check them.</TermLine>
        </TerminalMockup>
        <p>
          The agent cannot know which five notes you mean. Paste the{' '}
          <Link href="/day-1-wins#draft">actual source</Link> or use <code>@</code> to select an approved
          file. For commands inside Claude, type <code>/</code> to see what this client supports.
        </p>
      </section>
      <section>
        <h2>Keys worth remembering</h2>
        <CompareTable
          heading="Key"
          leftHeader="What it does"
          rightHeader="Try it when"
          rows={[
            {
              label: 'Shift + Tab',
              left: 'Cycles available permission modes. Read the active label.',
              right: 'You want Manual review or a Plan before editing.',
            },
            {
              label: 'Ctrl + O',
              left: 'Toggles the transcript with tool calls and results.',
              right: 'You want to see what ran. This view does not reveal private reasoning.',
            },
            {
              label: 'Ctrl + C',
              left: 'Interrupts an operation or clears idle input. A second press while idle exits.',
              right: 'The task is heading outside your request. Inspect files afterward.',
            },
            {
              label: 'Esc twice',
              left: 'With empty input, opens the rewind menu in supported sessions.',
              right: 'You want to inspect a checkpoint. Look before restoring.',
            },
            {
              label: 'Ctrl + G',
              left: 'Opens the current prompt in your configured text editor.',
              right: 'You have a long request to edit before sending.',
            },
            {
              label: 'Ctrl + V',
              left: 'Can paste an image. Some terminals use Cmd + V or Alt + V.',
              right: 'You have a redacted screenshot. Check for an image attachment before sending.',
            },
          ]}
        />
        <p>
          Terminal shortcuts differ across operating systems and key bindings. Use <code>/help</code> or the
          command menu if a key is intercepted.
        </p>
      </section>
      <section>
        <h2>See what the session is using</h2>
        <p>
          Try <code>/status</code> for session details, <code>/context</code> for what occupies the
          conversation, and <code>/usage</code> for usage information. <code>/statusline</code> can configure
          a persistent display. Review any proposed settings changes before accepting them.
        </p>
        <Callout title="Recover a session">
          Use <code>/resume</code> to find an earlier conversation. <code>/rewind</code> may restore tracked
          edits. A file changed only through a shell command might be missing. Keep a separate copy of
          important work.
        </Callout>
      </section>
    </Lesson>
  );
}
