import { CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'What can Codex change?',
  description:
    'Before the first prompt, check where Codex can write, which actions need approval and who reviews those requests.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/approvals-sandbox"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Codex approvals and sandbox',
        'Codex permission modes',
        'Codex auto-review',
        'Codex sandbox',
        'Codex commands',
      ]}
      next={['/codex/first-session', 'Inspect a draft before authorizing a file']}
    >
      <section>
        <h2>Who handles requests?</h2>
        <CloseUp tool="codex" scene="permission" title="Choose Ask for approval in Codex">
          Use the permissions menu below the message box. The selected option has a check mark.{' '}
          <Link className="guide-link" href="/codex/app">
            Full video
          </Link>
        </CloseUp>
        <p>
          Your previous choice and workplace policy matter. With neither in effect, Codex can default to{' '}
          <strong>Approve for me</strong>.
        </p>
        <CompareTable
          heading="Setting"
          leftHeader="What it means"
          rightHeader="What to check"
          rows={[
            {
              label: 'Ask for approval',
              left: 'You review requests that need approval.',
              right: 'Ordinary edits inside the workspace can still happen without a prompt.',
            },
            {
              label: 'Approve for me',
              left: 'A separate AI reviewer handles eligible approval requests.',
              right:
                'In a standard setup it uses the same writable workspace as Ask for approval. Review the changes yourself.',
            },
            {
              label: 'Custom or managed',
              left: 'Your organization or a selected profile may restrict the available choices.',
              right:
                'Read the active file and network rules. Ask the owner if you need a different boundary.',
            },
          ]}
        />
        <Callout variant="warn" title="Start small">
          A sandbox limits what commands can access. An approval setting determines which requests go to a
          reviewer. Neither replaces a check of the actual folder and finished work.
        </Callout>
      </section>
      <section>
        <h2>Practice with one file</h2>
        <p>
          Open an empty <strong>Agent practice</strong> folder on <strong>This computer</strong>. Ask for a
          draft in chat first. Only then request <code>brief.html</code>.
        </p>
        <ul>
          <li>
            <strong>Expected</strong> · You can see a change inside the selected folder. Check the file
            itself.
          </li>
          <li>
            <strong>Unexpected</strong> · A request to install software, use the network or write elsewhere.
            Decline it. Check what has already run.
          </li>
          <li>
            <strong>Unclear</strong> · Stop. Ask for a description of the exact action and its purpose before
            going further.
          </li>
        </ul>
      </section>
      <section>
        <h2>Terminal option for inspection</h2>
        <p>
          In a trusted practice directory, start with writes restricted. Commands allowed by the sandbox can
          run and read accessible files. Decline requests to widen access. Switch to a deliberately writable
          session only when you want a file change.
        </p>
        <CodeBlock
          kind="terminal"
          title="Inspect without ordinary workspace writes"
        >{`codex --sandbox read-only --ask-for-approval on-request`}</CodeBlock>
        <p>
          Use <code>/permissions</code> where offered. An old approval setting can prevent startup. Follow{' '}
          <DocLink name="Codex approvals and sandbox">OpenAI’s migration instructions</DocLink> to remove it.
          Whether you trust a project is a separate choice. See{' '}
          <Link href="/codex/config">configuration examples</Link> before editing shared defaults.
        </p>
      </section>
    </Lesson>
  );
}
