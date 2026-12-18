import { Sequence } from '@/components/field-pictures';
import { Lesson, DocLink } from '@/components/lesson';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Check Claude usage before upgrading',
  description:
    'Start with the access you have. Check the active account and usage screen before buying a plan or changing how a job runs.',
};

export default function Page() {
  return (
    <Lesson
      path="/cost-plans"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Claude costs',
        'Claude plans',
        'Claude status line',
        'Claude scripts',
        'Claude commands',
        'Claude subagents',
      ]}
      next={['/skills', 'Turn a stable process into a skill']}
    >
      <Sequence
        steps={[
          ['person', 'Confirm the account'],
          ['terminal', 'Run /usage'],
          ['receipt', 'Check paid extras'],
        ]}
      />
      <section>
        <h2>Find the relevant number</h2>
        <ol>
          <li>
            Confirm whether you signed in with a subscription, a managed workspace or an API provider. Check
            with the account owner if you are unsure.
          </li>
          <li>
            In Claude Code, open <code>/usage</code>. Look for plan limits and the current session’s usage.{' '}
            <code>/cost</code> is an alias. The information shown depends on your account.
          </li>
          <li>
            Compare the result with <DocLink name="Claude plans">Anthropic’s current plan details</DocLink>{' '}
            and the billing controls for your actual account. Check whether additional paid usage is enabled
            before starting a large run.
          </li>
        </ol>
        <Callout title="Estimates and bills">
          A session’s estimated API cost can be calculated from token counts. For a subscription, use the plan
          usage bars and actual billing information to determine what you owe. Your team may have its own
          rates.
        </Callout>
      </section>
      <section>
        <h2>What changes usage?</h2>
        <CompareTable
          heading="Example"
          leftHeader="What can add usage"
          rightHeader="A useful adjustment"
          rows={[
            {
              label: 'Reading a folder',
              left: 'Large files and repeated context.',
              right: 'Point to the actual report and the two pages in dispute.',
            },
            {
              label: 'Multiple reviewers',
              left: 'Each subagent sends its own requests.',
              right: 'Ask one focused question first. Add a second only when it checks something different.',
            },
            {
              label: 'Scripts and schedules',
              left: 'Print-mode requests and recurring runs use allowance or incur charges.',
              right: 'Run one known case. Check the result and cost before repeating.',
            },
            {
              label: 'A hard decision',
              left: 'Higher effort and long-running jobs can use more resources.',
              right: 'Set a clear finish and inspect the evidence. Stop when the question is answered.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Make the decision with a small trial</h2>
        <p>
          Open usage before and after one representative task. Record the account, what ran, whether it hit a
          limit and what you still had to correct. Usage displays can lag. Do not extrapolate an unlimited
          number of sessions from one trial.
        </p>
        <p>
          For a persistent terminal display, <code>/statusline</code> can update settings. Review the proposed
          configuration. It is optional. When you hit a limit, check the reset time or contact the workspace
          owner before enabling extra spend.
        </p>
      </section>
    </Lesson>
  );
}
