import { Sequence } from '@/components/field-pictures';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Claude Code hooks',
  description:
    'A hook runs a configured action when an event occurs. Start with a local notification you can test. A hook is code that can act on your machine.',
};

export default function Page() {
  return (
    <Lesson
      path="/hooks"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude hooks', 'Hook examples', 'Claude permissions']}
      next={['/automation', 'Plan a small, verifiable script']}
    >
      <Sequence
        steps={[
          ['alert', 'Claude needs attention'],
          ['terminal', 'Notification hook'],
          ['screen', 'Local reminder'],
        ]}
      />
      <section>
        <h2>Pick the event first</h2>
        <CompareTable
          heading="Event"
          leftHeader="When it fires"
          rightHeader="One use"
          rows={[
            {
              label: 'Notification',
              left: 'Claude sends a notification.',
              right: 'Show a fixed reminder without copying task details.',
            },
            {
              label: 'PreToolUse',
              left: 'Before a matching tool call.',
              right: 'Check one proposed action and return a documented decision.',
            },
            {
              label: 'PostToolUse',
              left: 'After a matching tool succeeds.',
              right: 'Validate a result. The original action has already happened.',
            },
            {
              label: 'Stop',
              left: 'When Claude finishes a response.',
              right: 'Check for a missing verification result. Avoid unbounded retry loops.',
            },
          ]}
        />
        <p>
          Read every command in a hook before trusting it. It can access more than the task needs. Prefer
          built-in settings for ordinary permissions.
        </p>
      </section>
      <section>
        <h2>Worked example · A reminder on macOS</h2>
        <p>
          This example uses the macOS notification system. No account connection is required. It affects
          future sessions if you save it in your personal settings. Read the example first. Only try it on an
          authorized test setup.
        </p>
        <CodeBlock kind="file" title="macOS notification settings · JSON">{String.raw`{
  "hooks": {
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "osascript -e 'display notification \"Return to your practice session.\" with title \"Claude Code\"'"
          }
        ]
      }
    ]
  }
}`}</CodeBlock>
        <p>
          If you choose to try it, follow{' '}
          <DocLink name="Hook examples">Anthropic’s notification walkthrough</DocLink>. Add the event to the
          existing hooks object in <code>~/.claude/settings.json</code>. Preserve other settings and avoid
          duplicate keys. Do not replace the entire file.
        </p>
        <ol>
          <li>
            Open a fresh Claude Code session. Check <code>/hooks</code> for the notification entry.
          </li>
          <li>
            In an empty test folder, use Manual mode and ask for a harmless practice file. Leave the request
            pending and switch away from the terminal. Check the reminder text.
          </li>
          <li>
            Decline the edit and confirm the folder is unchanged. Check macOS notification permissions and
            hook status if no reminder appeared.
          </li>
          <li>
            Remove only the test entry if you do not want future reminders. Verify its absence in a fresh
            session.
          </li>
        </ol>
      </section>
      <section>
        <h2>Before relying on a blocking hook</h2>
        <p>
          For a matching Edit or Write call, a command hook receives JSON on standard input. Read{' '}
          <code>.tool_input.file_path</code>. A general file path variable is unreliable. A matching rule for
          these two tools cannot cover every way a file might change.
        </p>
        <p>
          For <code>PreToolUse</code>, use a documented deny decision or exit code <code>2</code> with a short
          reason on standard error. A plain-text error and exit code <code>1</code> normally let the action
          continue. The event, output format and failure settings matter.
        </p>
        <Callout variant="warn" title="Verify which edits are blocked">
          Test an allowed edit, a blocked edit and an unreadable input using disposable files. Inspect the
          files afterward. Keep matched lines and possible secrets out of logs. Until those checks pass, use
          normal permission controls.
        </Callout>
      </section>
    </Lesson>
  );
}
