import { EditorPicture } from '@/components/field-pictures';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { CodexIdeMockup } from '@/components/codex-mockups';
import { editPrompt } from '@/lib/practice';

export const metadata = {
  title: 'Codex in your editor',
  description:
    'Use the editor to point at one function or paragraph. Keep the file, the proposed change and the check close together.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/ide"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex in editors', 'Codex permission modes', 'Codex environments', 'Codex code review']}
      next={['/codex/web-cloud', 'Decide when to use the cloud']}
    >
      <EditorPicture />
      <section>
        <h2>Open the right integration</h2>
        <CompareTable
          heading="Editor"
          leftHeader="Open Codex"
          rightHeader="If it is missing"
          rows={[
            {
              label: 'VS Code, Cursor or Windsurf',
              left: 'Install the Codex extension and select its sidebar icon.',
              right: 'Try “Codex: Open Codex Sidebar” in the command palette. Check extension policy.',
            },
            {
              label: 'JetBrains',
              left: 'Open AI Chat and select Codex on a supported version.',
              right: 'Check the JetBrains integration, your sign-in and available providers.',
            },
            {
              label: 'Xcode',
              left: 'Open the coding assistant, start a new chat and select Codex.',
              right: 'Check the editor version and account support. Use the CLI or desktop if needed.',
            },
          ]}
        />
        <p>
          Follow <DocLink name="Codex in editors">the current editor-specific setup steps</DocLink>. The
          sidebar extension and the integrations provided by JetBrains and Xcode have different controls.
        </p>
      </section>
      <section>
        <h2>Choose a small target</h2>
        <p>
          Open a trusted sample, check your active permissions and save the file. Select the function that
          produces an empty-state message. The selection gives Codex a starting point. It does not prevent
          other file reads or writes.
        </p>
        <CodeBlock title="Explain selected lines">{`Name the file and range you can see. Explain what the selection displays for an empty list. Identify a test or say that you could not find one. Propose a one-line revision. Stop without changing anything.`}</CodeBlock>
        <p>
          Check the file and function. If the editor did not supply the selection, add it explicitly. When the
          target is correct, authorize only the requested change.
        </p>
        <CodeBlock title="Apply the revision">{editPrompt}</CodeBlock>
        <CodexIdeMockup />
      </section>
      <section>
        <h2>Review what changed on disk</h2>
        <p>
          Inspect the file comparison and the test result. Open the empty view and confirm the wording. Check
          unrelated local edits are still intact. If you move to cloud, confirm the remote task has the right
          revision and any new source files it needs.
        </p>
      </section>
    </Lesson>
  );
}
