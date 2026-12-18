import { Sequence } from '@/components/field-pictures';
import { Lesson, DocLink } from '@/components/lesson';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Check Codex access and usage',
  description:
    'Your workspace, sign-in method and plan determine what is available. Start with a small task and check the remaining allowance before delegating more work.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/cost-plans"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'OpenAI pricing',
        'Codex sign-in',
        'ChatGPT product update',
        'Long-running work',
        'Codex scheduled tasks',
        'Codex CLI',
        'Codex plan access',
      ]}
      next={['/codex/tips-mistakes', 'Recover a task that went off course']}
    >
      <Sequence
        steps={[
          ['person', 'Confirm the account'],
          ['screen', 'Settings → Usage'],
          ['time', 'Check the reset time'],
        ]}
      />
      <section>
        <h2>Check the account you are actually using</h2>
        <ol>
          <li>
            Confirm the selected account and organization. A personal plan and a work seat may have different
            tools and rules.
          </li>
          <li>
            For ChatGPT sign-in, open <strong>Settings → Usage</strong> where available. Look for remaining
            allowance, reset times and any extra usage options. In the terminal, <code>/status</code> can help
            identify the session.
          </li>
          <li>
            Check <DocLink name="OpenAI pricing">current plan and usage information</DocLink>. If your
            workspace manages access, ask the owner about restrictions before changing plans.
          </li>
        </ol>
        <p>
          As the combined ChatGPT and Codex allowance rolls out, eligible plans can share usage. Check your
          own usage view. Do not assume a fixed number of messages or a separate pool for every app.
        </p>
      </section>
      <section>
        <h2>What counts?</h2>
        <CompareTable
          heading="Access or task"
          leftHeader="Where to look"
          rightHeader="Before you continue"
          rows={[
            {
              label: 'ChatGPT sign-in',
              left: 'Current workspace and Settings → Usage.',
              right: 'Compare a small task with the remaining allowance. Check the reset time.',
            },
            {
              label: 'API key',
              left: 'OpenAI Platform usage and billing for the API organization.',
              right: 'API calls are billed separately. Some product features require a ChatGPT login.',
            },
            {
              label: 'A long run or several subagents',
              left: 'Usage before and after the task, including any related runs.',
              right: 'Define an end condition. Stop unnecessary parallel work.',
            },
            {
              label: 'Scheduled work',
              left: 'Task history and the billing context of the account that runs it.',
              right: 'Test manually and review the next run. Pause if it creates little value.',
            },
          ]}
        />
      </section>
      <section>
        <h2>Example · Decide on a second review</h2>
        <p>
          For a three-row brief, a manual comparison may be fastest. For a month of reports, try a single
          review on one fictional example. Record what it caught, whether you could verify the finding and the
          usage change. Only scale up if that extra check is worth repeating.
        </p>
        <Callout title="Before adding credits">
          A missing option can mean a rollout or administrator restriction. Verify the cause first. Additional
          paid usage needs the account owner’s approval.
        </Callout>
      </section>
    </Lesson>
  );
}
