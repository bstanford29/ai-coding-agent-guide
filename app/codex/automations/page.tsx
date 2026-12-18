import { Sequence } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { CompareTable } from '@/components/compare-table';
import { CodexAutomationMockup } from '@/components/codex-mockups';

export const metadata = {
  title: 'Scheduled tasks',
  description:
    'First get a correct private report from a manual run. Only repeat it when the inputs, checks and stopping rules are clear.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/automations"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Codex scheduled tasks', 'Codex worktrees', 'OpenAI pricing']}
      next={['/codex/computer-use', 'Choose between a browser and desktop control']}
    >
      <Sequence
        steps={[
          ['check', 'Try three test rows'],
          ['proof', 'Find the failure on row 2'],
          ['time', 'Repeat once it works'],
        ]}
      />
      <section>
        <h2>Try the prompt before scheduling it</h2>
        <p>
          Use this made-up weekly check in an ordinary conversation. A request to leave files unchanged still
          needs a boundary around messages, comments and external status updates.
        </p>
        <CodeBlock title="Manual dry run">{`Read only the supplied test results. Write one private summary here. Give counts for passed, failed and skipped checks. Name the failed checks and cite the row. If the input is missing or empty, report “Input missing” and stop. Do not change files, open issues, post comments, update statuses or send messages.

[1] Export: passed
[2] Empty list: failed
[3] Search: skipped`}</CodeBlock>
        <p>
          Expect one pass, one failure on row [2] and one skipped check. Repeat in a fresh chat without the
          results. It should report missing input. Fix any mismatch before continuing.
        </p>
      </section>
      <section>
        <h2>Pick where it runs</h2>
        <CompareTable
          heading="Type"
          leftHeader="Needs"
          rightHeader="Check"
          rows={[
            {
              label: 'Desktop project',
              left: 'The computer on, ChatGPT desktop running and the project available on disk.',
              right:
                'A Git project may offer a separate worktree. Ordinary folders use the project directory.',
            },
            {
              label: 'Hosted scheduled task',
              left: 'Accessible uploads, connected tools or other approved context in that environment.',
              right:
                'A local folder is unavailable on the web. Verify the task can read the intended source each time.',
            },
            {
              label: 'In an existing chat',
              left: 'The relevant chat context and clear instructions for each run.',
              right:
                'Older messages can become stale. State the reporting window and how to handle missing current data.',
            },
          ]}
        />
        <p>
          For a real recurring report, replace the sample rows with a precise source and time window. Keep a
          known example for testing. If you cannot identify a reliable source, leave the task manual.
        </p>
      </section>
      <section>
        <h2>Confirm the first run and know how to pause</h2>
        <p>
          Where scheduling is enabled, open <strong>Scheduled</strong> in the web or desktop app. Confirm the
          time zone, next run, working location and private destination. Enable a schedule only with
          permission. A saved task is not evidence that it ran.
        </p>
        <CodexAutomationMockup />
        <p>
          Open the task and inspect its recent runs. Compare the newest result with the actual source. Use the
          task’s pause control if the input disappears, results repeat or costs increase. Verify that it shows
          as paused. The editor extension can help test a prompt, but manage the schedule in the app or on the
          web.
        </p>
      </section>
    </Lesson>
  );
}
