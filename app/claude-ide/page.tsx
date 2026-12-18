import { EditorPicture } from '@/components/field-pictures';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { editPrompt } from '@/lib/practice';

export const metadata = {
  title: 'Claude Code in your editor',
  description:
    'Open a chat beside your files. Select one function, ask what it does and check the proposed change without leaving the editor.',
};

export default function Page() {
  return (
    <Lesson
      path="/claude-ide"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude in VS Code', 'Claude in JetBrains', 'Claude permission modes']}
      next={['/agent-files', 'Check the project’s instructions']}
    >
      <EditorPicture />
      <section>
        <h2>VS Code or Cursor</h2>
        <ol>
          <li>
            Install the official <DocLink name="Claude in VS Code">Claude Code extension</DocLink>. Open its
            panel and sign in. The panel includes its own copy of Claude Code.
          </li>
          <li>
            Open a trusted practice project. Check the working folder, selected text and current mode. Choose
            Manual to review proposed edits where available.
          </li>
          <li>
            Save your file. Select one function. Add the selection to the chat if it is missing. Confirm the
            file name before asking the question.
          </li>
        </ol>
      </section>
      <section>
        <h2>JetBrains and the terminal</h2>
        <p>
          Use the <DocLink name="Claude in JetBrains">JetBrains plugin</DocLink> and install the Claude Code
          CLI separately. The plugin runs the CLI in the editor’s terminal. With the project open, you can
          connect an external Claude terminal session using <code>/ide</code> and selecting the intended
          editor.
        </p>
        <p>
          If the editor is missing, check the plugin is enabled, the project folder matches and{' '}
          <code>claude --version</code> works in that terminal. Avoid starting several sessions that can edit
          the same files.
        </p>
      </section>
      <section>
        <h2>Try it on an empty state</h2>
        <CodeBlock title="Understand the selection">{`Can you see the selected function? Identify its location. Explain what it returns for an empty list and cite the condition. Find the closest test and propose one small change. No edits yet.`}</CodeBlock>
        <p>
          Follow the reference yourself. If the code already handles empty data, ask for a text-only change.
          Send the next prompt only when it matches the project.
        </p>
        <CodeBlock title="Review a single edit">{editPrompt}</CodeBlock>
        <p>
          Read the diff in the editor and run the targeted check. Inspect the empty state at phone width. If
          the agent changed an unrelated file, stop and compare against your starting state.
        </p>
        <Callout title="Scope matters">
          A selection helps Claude focus. It can still access other files under its active permissions. Open a
          small project rather than a broad directory.
        </Callout>
      </section>
    </Lesson>
  );
}
