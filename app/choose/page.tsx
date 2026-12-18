import { Sequence } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { DecisionGrid } from '@/components/decision-grid';

export const metadata = {
  title: 'Claude Code or Codex?',
  description:
    'Start with the approved tool that can see the right material. For the practice brief, either one works.',
};

export default function Page() {
  return (
    <Lesson
      path="/choose"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude in the cloud',
        'Codex Cloud',
        'Claude Cowork',
        'Files in ChatGPT',
        'Claude Desktop setup',
        'ChatGPT desktop quickstart',
        'Codex permission modes',
        'Claude Code best practices',
        'Codex best practices',
      ]}
      next={['/app-vs-cli', 'Pick where the work should run']}
    >
      <Sequence
        steps={[
          ['chat', 'Ask about a document'],
          ['folder', 'Make a local file'],
          ['cloud', 'Run a remote task'],
        ]}
        choices
      />
      <section>
        <h2>Choose by task</h2>
        <CompareTable
          heading="What you need"
          leftHeader="A good starting point"
          rightHeader="What to check"
          rows={[
            {
              label: 'A question about a document',
              left: 'Your approved ChatGPT or Claude chat with an attachment. For longer document work, try Cowork where available.',
              right: 'Can it read every relevant page or slide? Ask for page numbers and check a claim.',
            },
            {
              label: 'A local file or code change',
              left: 'Open the folder in Claude Code or Codex. Use the desktop app if you already have it.',
              right:
                'Check the active folder, permissions and original files first. Review the saved output.',
            },
            {
              label: 'A job away from this computer',
              left: 'Use an approved Claude Code web or Codex cloud environment with a copy of the inputs.',
              right: 'Confirm what it can access, how to get changes back and when the job must stop.',
            },
            {
              label: 'A second opinion',
              left: 'Wait for the writer to finish. Give a fresh reviewer the source and the actual output.',
              right:
                'Can the reviewer see the latest version? Can you share the input with a second service?',
            },
          ]}
        />
      </section>
      <section>
        <h2>Use one tool first</h2>
        <DecisionGrid
          items={[
            {
              eyebrow: 'Claude Code',
              title: 'Open Code in Claude Desktop',
              body: 'Choose Local, select the folder and check the mode. Manual lets you review proposed edits.',
              href: '/install',
            },
            {
              eyebrow: 'Codex',
              title: 'Select Codex in ChatGPT desktop',
              body: 'Choose This computer, your folder and the approval setting. In-folder edits can happen without a prompt.',
              href: '/codex/install',
            },
          ]}
        />
        <p>
          Workplace policy, the files available and your current usage matter more than a fixed ranking. You
          can <Link href="/day-1-wins">try the same five notes</Link> with either app.
        </p>
      </section>
      <section>
        <h2>When a second opinion helps</h2>
        <p>
          For a sensitive decision, reduce the input to what the reviewer is allowed to see. A fresh chat in
          the same product may be enough. Two services can cost more and expose the material to another
          provider.
        </p>
        <CodeBlock title="Review a finished deliverable">{`Read the attached source and final deliverable. Make no edits. Flag only claims the source contradicts or cannot support, and any required items that are missing. Cite the relevant passage and location. If a file was inaccessible, say so. Stop after the review.`}</CodeBlock>
        <p>
          Resolve disagreements against the original evidence. Keep one writer per file. For an example with a
          known answer, use the <Link href="/demo">two-tool demo</Link>.
        </p>
      </section>
    </Lesson>
  );
}
