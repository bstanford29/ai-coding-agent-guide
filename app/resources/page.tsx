import { Sequence } from '@/components/field-pictures';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';

export const metadata = {
  title: 'Official guides and release notes',
  description:
    'Check these pages when an option is missing or a screenshot looks different. Product labels, account access and limits change over time.',
};

export default function Page() {
  return (
    <Lesson
      path="/resources"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'First day with Claude Code',
        'ChatGPT desktop quickstart',
        'Claude Code best practices',
        'Codex best practices',
        'Claude Code releases',
        'OpenAI releases',
      ]}
      next={['/day-1-wins', 'Return to the first exercise']}
    >
      <Sequence
        steps={[
          ['screen', 'Find the control'],
          ['link', 'Open the official guide'],
          ['person', 'Check workspace access'],
        ]}
      />
      <section>
        <h2>Start or troubleshoot</h2>
        <p>
          <strong>Claude Code</strong> · <DocLink name="First day with Claude Code" /> ·{' '}
          <DocLink name="Claude Desktop setup" /> ·{' '}
          <DocLink name="Claude installation">Terminal installation</DocLink> ·{' '}
          <DocLink name="Claude permission modes">Permission modes</DocLink> ·{' '}
          <DocLink name="Shell sandbox" />
        </p>
        <p>
          <strong>Codex</strong> · <DocLink name="ChatGPT desktop quickstart" /> ·{' '}
          <DocLink name="ChatGPT desktop">Desktop downloads</DocLink> · <DocLink name="Codex CLI" /> ·{' '}
          <DocLink name="Codex permission modes">Permission modes</DocLink> ·{' '}
          <DocLink name="Codex approvals and sandbox">Sandbox and approvals</DocLink>
        </p>
        <p>
          Can’t find the product? Verify the account and workspace before reinstalling. Ask an administrator
          which tools you have. Then check <DocLink name="Claude plans">Anthropic access and plans</DocLink>{' '}
          or <DocLink name="Codex plan access">Codex access with ChatGPT</DocLink> and{' '}
          <DocLink name="OpenAI pricing">current usage and pricing</DocLink>.
        </p>
      </section>
      <section>
        <h2>Get better results</h2>
        <ul>
          <li>
            Give context, name the result and specify a check. Read{' '}
            <DocLink name="Claude Code best practices" /> and <DocLink name="Codex best practices" />.
          </li>
          <li>
            For an editor, see <DocLink name="Claude in VS Code" />, <DocLink name="Claude in JetBrains" /> or{' '}
            <DocLink name="Codex in editors" />.
          </li>
          <li>
            For a recurring rule, compare <DocLink name="Claude project instructions" /> and{' '}
            <DocLink name="Codex project instructions" />.
          </li>
          <li>
            For a repeated process, try <DocLink name="Claude skills" /> or <DocLink name="Codex skills" />.
          </li>
          <li>
            For access and privacy, read <DocLink name="Claude data use" /> and{' '}
            <DocLink name="Local work and data" />. Follow your organization’s data rules.
          </li>
        </ul>
      </section>
      <section>
        <h2>Look up advanced features when you need them</h2>
        <p>
          <strong>Commands and settings</strong> · <DocLink name="Claude commands" /> ·{' '}
          <DocLink name="Claude permissions" /> · <DocLink name="Codex commands" /> ·{' '}
          <DocLink name="Codex config" />
        </p>
        <p>
          <strong>Actions triggered by events</strong> · <DocLink name="Claude hooks" /> ·{' '}
          <DocLink name="Codex hooks" />
        </p>
        <p>
          <strong>Documentation lookups</strong> · <DocLink name="Claude MCP quickstart" /> ·{' '}
          <DocLink name="OpenAI Docs MCP" />
        </p>
        <p>
          <strong>Scheduled work</strong> ·{' '}
          <DocLink name="Session schedules">Claude session schedules</DocLink> ·{' '}
          <DocLink name="Desktop schedules">Claude desktop schedules</DocLink> ·{' '}
          <DocLink name="Cloud schedules">Claude cloud scheduled tasks</DocLink> ·{' '}
          <DocLink name="Codex scheduled tasks" />
        </p>
      </section>
      <section>
        <h2>Check a change</h2>
        <p>
          Find your app version or run the single version command that matches your installed CLI. Compare
          your version and interface with the{' '}
          <DocLink name="Claude Code releases">Claude Code changelog</DocLink> or{' '}
          <DocLink name="OpenAI releases">ChatGPT and Codex changelog</DocLink>. A release may reach different
          accounts on different days.
        </p>
        <CodeBlock kind="terminal" title="Claude Code version">{`claude --version`}</CodeBlock>
        <CodeBlock kind="terminal" title="Codex version">{`codex --version`}</CodeBlock>
        <p>
          Examples on this site are teaching material. The vendor pages describe the products. Your
          administrator’s policy and the controls you can see determine what you can use.
        </p>
      </section>
    </Lesson>
  );
}
