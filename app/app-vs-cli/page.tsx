import { Sequence } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Desktop, editor, terminal or cloud?',
  description:
    'Where you talk to the agent and where it runs are separate choices. Start in a desktop app with one empty practice folder.',
};

export default function Page() {
  return (
    <Lesson
      path="/app-vs-cli"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude Desktop setup',
        'Claude in the cloud',
        'Codex environments',
        'Local work and data',
        'Claude data use',
        'Remote Control',
        'Codex mobile',
        'Claude Desktop',
        'Codex worktrees',
      ]}
      next={['/ide-setup', 'See which editors support each tool']}
    >
      <section>
        <h2>How you give instructions</h2>
        <CompareTable
          heading="Interface"
          leftHeader="Pick it for"
          rightHeader="Try this"
          rows={[
            {
              label: 'Desktop app',
              left: 'Opening a folder, reading a draft and reviewing file changes.',
              right: 'Select Code in Claude Desktop or Codex in ChatGPT desktop. Start with a local folder.',
            },
            {
              label: 'Code editor (IDE)',
              left: 'Asking about a function while looking at its code. An IDE combines files, tools and a place to run checks.',
              right: 'Select a few lines. Ask what they do and where the behavior is tested.',
            },
            {
              label: 'Terminal (CLI)',
              left: 'Running a repeatable command, inspecting a change or using a script. A CLI accepts typed commands.',
              right:
                'Check the working folder first. Start claude or codex and ask for a read-only explanation.',
            },
            {
              label: 'Web or mobile',
              left: 'Checking a supported remote session or starting a cloud task.',
              right: 'Confirm the environment and inputs. Ask for a short report before authorizing edits.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Where the files live</h2>
        <Sequence
          steps={[
            ['folder', 'This computer'],
            ['screen', 'Separate worktree'],
            ['cloud', 'Cloud workspace'],
          ]}
          choices
        />
        <p>
          <strong>This computer.</strong> The tool uses files and commands on your machine. Your prompts,
          relevant file content and tool output may go to the provider for processing. Keep sensitive data out
          of practice.
        </p>
        <p>
          <strong>A separate working copy.</strong> A Git worktree provides another folder for code changes.
          Accounts, services and other resources can still be shared. Check the starting branch and whether
          the copy contains your inputs.
        </p>
        <p>
          <strong>Cloud.</strong> A remote environment needs its own files, access and setup. Local edits do
          not appear there automatically. Inspect the result before bringing it back.
        </p>
        <Callout title="Leaving the laptop">
          Controlling a local session from your phone still depends on the machine running it. A hosted job
          can continue independently when supported. Verify the location before closing the lid.
        </Callout>
      </section>
      <section>
        <h2>Example · Hand off a draft</h2>
        <p>
          You made <code>brief.html</code> locally. Before asking a different session to review it, attach the
          saved file and source notes or open the same folder. A second tab might have the same files, a
          different checkout or no access.
        </p>
        <CodeBlock title="Confirm the input">{`Identify the working folder and whether you can read brief.html. Quote its heading and the last action row. Make no changes. If it is missing, stop and tell me which input you need.`}</CodeBlock>
      </section>
    </Lesson>
  );
}
