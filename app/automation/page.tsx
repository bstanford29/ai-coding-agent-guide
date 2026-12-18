import { Sequence } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Run a Claude task more than once',
  description:
    'Prove the result by hand before you script a single run. Try a missing input before you put anything on a schedule.',
};

export default function Page() {
  return (
    <Lesson
      path="/automation"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude scripts',
        'Session schedules',
        'Desktop schedules',
        'Cloud schedules',
        'Claude CLI flags',
        'Claude costs',
      ]}
      next={['/tips-mistakes', 'Review common mistakes and recovery steps']}
    >
      <Sequence
        steps={[
          ['note', 'Jo will draft the checklist'],
          ['check', 'Owner is Jo'],
          ['date', 'Deadline unknown'],
        ]}
      />
      <section>
        <h2>Choose the smallest useful routine</h2>
        <p>
          Take one task that worked manually. Define the input, expected output, failure behavior and person
          who will check it. Here the input is one fictional note. Jo is the owner. The deadline is unknown. A
          missing note should cause the run to stop before calling the agent.
        </p>
        <Callout variant="warn" title="Check the environment first">
          A noninteractive run can use allowance or incur charges. It can discover project hooks and connected
          servers without an interactive trust prompt. Only use a known, approved workspace. The example
          disables built-in tools. That alone does not disable every integration.
        </Callout>
      </section>
      <section>
        <h2>One optional command-line run</h2>
        <p>
          <code>-p</code> prints a result and exits. A JSON response contains named fields a program can
          inspect. This example writes the response to the terminal. It does not need a private file, email or
          repository.
        </p>
        <CodeBlock
          kind="terminal"
          title="Optional one-off request · uses account allowance"
        >{`claude -p "From this fictional note, list the owner and deadline. Mark missing facts unknown. Note: Jo will draft the checklist. No deadline was agreed." --tools "" --output-format json`}</CodeBlock>
        <p>
          For automation, check the command’s exit status first. Keep the response private. Stop on missing
          input, sign-in failure, a usage limit or malformed output. <code>--allowedTools</code> pre-approves
          matching tools. Avoid broad script, file or posting permissions.
        </p>
      </section>
      <section>
        <h2>Test the result reader without an account</h2>
        <p>
          In a disposable folder, save this synthetic example as <code>audit.json</code>. Use a new file. No
          model call is needed. The next command uses the <code>jq</code> JSON utility in a macOS or Linux
          shell.
        </p>
        <CodeBlock kind="file" title="audit.json · fictional result">{`{
  "is_error": false,
  "result": "Jo owns the checklist. Deadline unknown."
}`}</CodeBlock>
        <CodeBlock
          kind="terminal"
          title="Accept a successful single result only"
        >{`jq -er 'if .is_error == false and (.result | type) == "string" and (.result | test("[^[:space:]]")) then .result else error("No usable result") end' audit.json`}</CodeBlock>
        <p>
          Expect the sentence about Jo. Now change <code>is_error</code> to <code>true</code> in your sample
          and try again. The reader must fail. A missing status, null result or blank response must also fail.
          Check the sentence against the source even when the command succeeds.
        </p>
        <p>
          <code>total_cost_usd</code> is an estimate, which can include earlier work in a resumed
          conversation. Streaming JSON emits multiple records and needs a different reader.
        </p>
      </section>
      <section>
        <h2>Where a schedule would run</h2>
        <CompareTable
          heading="Type"
          leftHeader="Where it runs"
          rightHeader="Before relying on it"
          rows={[
            {
              label: 'Session · /loop',
              left: 'Repeats a prompt during a Claude Code session.',
              right: 'Keep the session active. Set a stop condition and check how to cancel it.',
            },
            {
              label: 'Local scheduled task',
              left: 'Claude Desktop on your computer.',
              right: 'The machine must be awake and the app open. Verify the folder and last run.',
            },
            {
              label: 'Cloud scheduled task',
              left: 'A hosted environment. These were previously called routines.',
              right:
                'Verify the inputs, permissions, usage and output location there. Local files do not appear automatically.',
            },
          ]}
        />
        <p>
          Test privately first. Require a draft only, with no posting, sending or merging. Check a known
          result and a failure in the actual environment. Review the next run time and how to pause it before
          enabling a schedule.
        </p>
      </section>
    </Lesson>
  );
}
