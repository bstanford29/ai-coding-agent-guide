import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { AppMockup, AppSidebar, AppTabs, AppDiff, AppMain } from '@/components/app-mockup';

export const metadata = {
  title: 'Claude Code in the desktop app',
  description:
    'Find the controls that matter before you type. Which machine will work, which files can change and who will approve the change?',
};

export default function Page() {
  return (
    <Lesson
      path="/desktop-app"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude Desktop',
        'Claude Desktop setup',
        'Claude worktrees',
        'Claude permission modes',
        'Checkpoints',
      ]}
      next={['/terminal', 'Learn the terminal shortcuts']}
    >
      <section>
        <h2>Start a local session</h2>
        <p>
          In Claude Desktop, select <strong>Code</strong>. Choose <strong>Local</strong> and open the intended
          folder. Depending on your layout, the environment selector can appear above or below the prompt.
          Check the folder name and mode each time you start.
        </p>
        <AppMockup caption="Illustration · A local practice session. Control names and positions can vary by release.">
          <div className="hidden @min-[640px]:flex">
            <AppSidebar
              sections={[
                {
                  title: 'Folders',
                  items: [{ label: 'Agent practice', active: true }, { label: 'Sample dashboard' }],
                },
                { title: 'Sessions', items: [{ label: 'Intake form pilot', active: true }] },
              ]}
            />
          </div>
          <AppMain>
            <AppTabs tabs={[{ label: 'Intake form pilot', status: 'ready' }]} />
            <div className="p-5 space-y-4">
              <div className="eyebrow">Code · Local</div>
              <p className="text-white">
                Create one file from the draft we checked. Keep the launch date open.
              </p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="rounded border border-border p-2">Agent practice</span>
                <span className="rounded border border-border p-2 text-[var(--tier-a)]">Manual</span>
              </div>
            </div>
          </AppMain>
        </AppMockup>
        <CompareTable
          heading="Control"
          leftHeader="What to look for"
          rightHeader="Why it matters"
          rows={[
            {
              label: 'Folder',
              left: 'The exact location of your practice files.',
              right: 'A similar folder name can point to a different copy.',
            },
            {
              label: 'Mode',
              left: 'Manual for reviewing proposed edits. Accept edits allows common changes. Auto can handle requests in the background.',
              right: 'You may see a proposed change or a change that already happened.',
            },
            {
              label: 'Worktree',
              left: 'In a local Git repository, this switch starts off by default.',
              right: 'A new tab alone does not create a separate working copy.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Review the meaning of the change</h2>
        <p>
          Open the changes or diff view. A diff compares versions. Check the path and read both sides. In the
          sample, line [5] does not support a confirmed launch date.
        </p>
        <AppMockup caption="Illustration · Compare the proposed correction with the original note before accepting it.">
          <AppMain>
            <AppDiff
              filename="brief.html"
              oldLines={[{ text: 'Launch confirmed for 15 January.', changed: true }]}
              newLines={[{ text: '15 January proposed. Approval pending. [5]', changed: true }]}
            />
          </AppMain>
        </AppMockup>
        <p>
          Open the actual brief locally. To show Claude a layout problem, attach a cropped screenshot without
          private data. Confirm it appears in the composer and identify which width you tried.
        </p>
        <CodeBlock title="Ask for a visual check">{`Compare this screenshot with brief.html. Which action rows are visible? Does any deadline get cut off? Describe your evidence and wait before changing the file.`}</CodeBlock>
      </section>
      <section>
        <h2>Run two sessions without losing work</h2>
        <p>
          For separate edits, start in a Git project, enable <strong>Worktree</strong> before starting a
          second writer, and verify the starting branch. See{' '}
          <Link href="/worktrees">separate working copies</Link>. For ordinary folders keep one writer and
          review the saved result afterward.
        </p>
        <p>
          When resuming an older session, recheck the current files. Review and preserve any changes before
          archiving. Desktop recovery options and terminal commands differ. Keep a backup of the original.
        </p>
      </section>
    </Lesson>
  );
}
