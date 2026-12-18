import { EditorPicture } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { CodexPrReviewMockup } from '@/components/codex-mockups';

export const metadata = {
  title: 'Local review or GitHub review?',
  description:
    'A local review helps you check a change privately in the working session. A review on GitHub is visible to other participants. Decide which you need first.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/git-github"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex best practices', 'GitHub review', 'Codex code review', 'Codex worktrees']}
      next={['/codex/worktrees', 'Keep independent edits separate']}
    >
      <EditorPicture diff />
      <section>
        <h2>Review a local change</h2>
        <p>
          Check the project folder, branch and starting revision. Use <code>/review</code> where available and
          choose the intended changes. Include new files in your inspection. Compare the findings with the
          source.
        </p>
        <CodeBlock title="Request a local review">{`Review the current local changes only. Compare the empty-list wording with its test. For each real mismatch, give the file, evidence, effect on the user and the smallest check that would confirm it. Do not edit, commit, push or post anything.`}</CodeBlock>
        <CodexPrReviewMockup />
        <p>
          Open the example test. If the new wording is intentional, update the assertion after approval. Rerun
          the relevant test and check a list with items too.
        </p>
      </section>
      <section>
        <h2>Who sees the result?</h2>
        <CompareTable
          heading="Action"
          leftHeader="Where the result appears"
          rightHeader="Who decides"
          rows={[
            {
              label: 'Review local changes',
              left: 'In your working session. It does not post a GitHub comment on its own.',
              right: 'You verify findings and decide which fixes to make.',
            },
            {
              label: 'Request a review in a GitHub pull request',
              left: 'A real comment on an enabled repository can trigger a review visible on that pull request.',
              right: 'The authorizing person chooses whether to publish the request.',
            },
            {
              label: 'Merge the change',
              left: 'The target branch changes. Checks or deployments may start.',
              right: 'The repository owner and authorized reviewers follow branch rules.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Explain the GitHub step without posting</h2>
        <p>
          On a repository with the integration enabled, the text <code>@codex review</code> in a pull request
          comment can request a review. Keep it on this page for a demonstration. Automatic reviews may
          already be enabled. Check the latest commit, existing comments and checks before requesting
          anything.
        </p>
        <p>
          Separate a local commit, a push, opening a pull request and merging. A clean review alone cannot
          confirm the product works or grant approval to merge.
        </p>
      </section>
    </Lesson>
  );
}
