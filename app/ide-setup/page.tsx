import { EditorPicture } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Use the editor you already have',
  description:
    'A code editor lets you select text, open a chat and inspect changes side by side. You can complete the first lesson without installing an editor.',
};

export default function Page() {
  return (
    <Lesson
      path="/ide-setup"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude in VS Code',
        'Claude in JetBrains',
        'Codex in editors',
        'Codex permission modes',
        'Claude permission modes',
      ]}
      next={['/agent-files', 'Share AGENTS.md between tools']}
    >
      <EditorPicture />
      <section>
        <h2>Find the right integration</h2>
        <CompareTable
          heading="Editor"
          leftHeader="Claude Code"
          rightHeader="Codex"
          rows={[
            {
              label: 'VS Code or Cursor',
              left: 'Install the Claude Code extension. Open its chat panel and sign in. The panel includes its own copy of Claude Code.',
              right:
                'Install the Codex extension. Select the Codex icon or run “Codex: Open Codex Sidebar” from the command palette.',
            },
            {
              label: 'Windsurf',
              left: 'Check extension support in your editor. The integrated terminal works with an installed Claude CLI.',
              right: 'Use the Codex extension and open its sidebar.',
            },
            {
              label: 'JetBrains editors',
              left: 'Install the Claude Code plugin and the Claude command-line tool. Open the plugin in a supported project.',
              right: 'Open AI Chat and choose Codex where available. JetBrains manages this integration.',
            },
            {
              label: 'Xcode',
              left: 'For projects you trust, open the same folder in Claude Desktop or the terminal.',
              right: 'Open the coding assistant, start a new chat and choose Codex on supported versions.',
            },
          ]}
        />
        <p>
          Use the vendor’s setup steps for <DocLink name="Claude in VS Code">Claude in VS Code</DocLink>,{' '}
          <DocLink name="Claude in JetBrains">Claude in JetBrains</DocLink> or{' '}
          <DocLink name="Codex in editors">Codex in your editor</DocLink>. If your organization manages
          extensions, check which ones it permits.
        </p>
      </section>
      <section>
        <h2>Check the connection before editing</h2>
        <ol>
          <li>
            Open a trusted example, check the active workspace and save the file. Select a single function or
            paragraph.
          </li>
          <li>
            Check the agent’s mode and the selected file shown in the chat. A selection directs attention.
            Permissions control access.
          </li>
          <li>
            Send the question below. Check its answer against the visible lines. If it guessed, attach the
            selection explicitly or check the plugin.
          </li>
        </ol>
        <CodeBlock title="Check a selection">{`In this chat, identify the file and summarize just the selected lines. Name one assumption and the evidence for it. If you cannot see my selection, stop and say so. Do not edit files or run commands.`}</CodeBlock>
      </section>
      <section>
        <h2>When the panel is missing</h2>
        <p>
          An editor’s integrated terminal is a command window inside the editor. If the command-line tool is
          installed, you can run <code>claude</code> or <code>codex</code> there. Check the folder first. A
          terminal session may need an explicit file path.
        </p>
        <p>
          Continue with <Link href="/claude-ide">Claude editor setup</Link> or{' '}
          <Link href="/codex/ide">Codex editor setup</Link> for a worked example.
        </p>
      </section>
    </Lesson>
  );
}
