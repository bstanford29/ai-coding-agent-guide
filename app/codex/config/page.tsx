import { FilePath } from '@/components/field-pictures';
import Link from 'next/link';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Codex configuration',
  description:
    'Try a setting for one session first. A change to your personal configuration can affect every new project you open.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/config"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex config', 'Codex commands', 'Codex approvals and sandbox', 'Codex permission modes']}
      next={['/codex/mcp-connectors', 'Connect a public documentation source']}
    >
      <section>
        <h2>Start with a session</h2>
        <p>
          In the desktop app, inspect permissions near the message box. In a compatible terminal session, open{' '}
          <code>/permissions</code>. For a one-off inspection, run this from a trusted practice folder.
        </p>
        <CodeBlock
          kind="terminal"
          title="Restrict ordinary writes for this session"
        >{`codex --sandbox read-only --ask-for-approval on-request`}</CodeBlock>
        <p>
          Check the reported mode and active folder. Ordinary reads and allowed commands can still run.
          Decline any request for broader access during inspection.
        </p>
      </section>
      <section>
        <h2>Understand the two controls</h2>
        <CompareTable
          heading="Setting"
          leftHeader="Example"
          rightHeader="Effect"
          rows={[
            {
              label: 'sandbox_mode',
              left: 'read-only',
              right: 'Restricts ordinary writes. Commands can still see accessible files.',
            },
            {
              label: 'sandbox_mode',
              left: 'workspace-write',
              right: 'Allows changes within designated writable locations. Inspect those locations first.',
            },
            {
              label: 'approval_policy',
              left: 'on-request',
              right:
                'The tool can request approval for an action beyond its boundary. Already allowed actions can run without prompting.',
            },
            {
              label: 'approval_policy',
              left: 'never',
              right:
                'Requests for extra approval cannot be made. A blocked action can fail. This is unsuitable for learning approvals.',
            },
          ]}
        />
        <p>
          Older guides may suggest an approval policy that can prevent the client from starting. Follow{' '}
          <DocLink name="Codex approvals and sandbox">OpenAI’s migration steps</DocLink>.{' '}
          <strong>Project trust</strong> is a separate decision. Trusting a project can enable local
          configuration. Only do that for a project you understand.
        </p>
      </section>
      <section>
        <h2>Optional personal default</h2>
        <FilePath folders={['Home', '.codex']} file="config.toml">
          This file affects your account. Try a setting in one session first.
        </FilePath>
        <p>
          If you regularly inspect projects, the following example is for the top level of{' '}
          <code>~/.codex/config.toml</code>. A TOML file stores named settings. This affects your user account
          across projects. Preserve the existing file. Change only the intended keys and avoid duplicate
          entries.
        </p>
        <CodeBlock kind="file" title="Optional personal configuration">{`sandbox_mode = "read-only"
approval_policy = "on-request"`}</CodeBlock>
        <p>
          Session options, project settings in trusted folders, named profiles and administrator restrictions
          can change the result. Start a fresh session, confirm the effective mode and try a read-only
          explanation. If you restore earlier settings, verify again in a new session.
        </p>
        <Callout title="What belongs where?">
          Use <Link href="/codex/agents-md">AGENTS.md</Link> for how the team works. Use configuration for the
          tool’s behavior. Keep credentials out of both.
        </Callout>
      </section>
    </Lesson>
  );
}
