import Link from 'next/link';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Set up Codex',
  description:
    'Choose one way in. For your first local task, use Codex in the ChatGPT desktop app with the account you were given.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/install"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'ChatGPT desktop quickstart',
        'Codex environments',
        'Codex CLI',
        'Codex sign-in',
        'ChatGPT desktop',
        'Codex permission modes',
        'Codex approvals and sandbox',
      ]}
      next={['/codex/approvals-sandbox', 'Check what Codex can do']}
    >
      <section>
        <h2>Start in ChatGPT desktop</h2>
        <ol>
          <li>
            Open the app or use{' '}
            <DocLink name="ChatGPT desktop">
              OpenAI’s ChatGPT downloads for Mac, Windows and supported Linux systems
            </DocLink>
            . Check the <DocLink name="ChatGPT desktop quickstart">step-by-step quickstart</DocLink> if the
            layout differs.
          </li>
          <li>
            Sign in with the account that has access. Check the selected workspace. Open the product selector
            and choose <strong>Codex</strong>.
          </li>
          <li>
            Start a new chat. Choose <strong>This computer</strong> under the location control. Create and
            select an empty folder named <strong>Agent practice</strong>. GitHub is optional for this local
            task.
          </li>
          <li>
            Inspect the permissions control near the message box. Choose <strong>Ask for approval</strong> if
            you want to handle approval requests yourself. Codex can still edit files in that folder without
            asking.
          </li>
        </ol>
        <Callout title="Check before you type">
          You should see Codex, the local computer and the practice folder. If a control is missing, confirm
          your workspace, app version and administrator settings. Stop if the selected folder contains real
          work.
        </Callout>
        <p>
          Ready? Use the <Link href="/day-1-wins">fictional meeting notes</Link>. The first prompt asks only
          for a reply.
        </p>
      </section>
      <section>
        <h2>Choose a different interface only if it helps</h2>
        <CompareTable
          heading="Where"
          leftHeader="Start here"
          rightHeader="First check"
          rows={[
            {
              label: 'Editor',
              left: 'Use the Codex extension or your editor’s built-in integration.',
              right: 'Select one function and ask for a read-only explanation.',
            },
            {
              label: 'Command line',
              left: 'Use the standalone installer for your OS or an approved package manager.',
              right: 'Check the version, then start a session inside a trusted practice folder.',
            },
            {
              label: 'Cloud',
              left: 'Use an available hosted environment for a remote task.',
              right: 'Check the inputs, repository access if needed and how you will review the result.',
            },
          ]}
        />
        <p>
          See <Link href="/codex/ide">editor instructions</Link>,{' '}
          <Link href="/codex/web-cloud">cloud setup</Link> or{' '}
          <DocLink name="Codex CLI">OpenAI’s current terminal installers</DocLink>.
        </p>
        <details>
          <summary>Use the terminal instead</summary>
          <p>
            If your environment already uses npm, this is one alternative to the standalone installer. Use
            only one method.
          </p>
          <CodeBlock
            kind="terminal"
            title="Optional npm installation"
          >{`npm install -g @openai/codex`}</CodeBlock>
          <CodeBlock kind="terminal" title="Check the installed version">{`codex --version`}</CodeBlock>
          <p>
            In the selected folder, start a restricted inspection session. Follow the sign-in prompts. Decline
            any request to widen access during the inspection.
          </p>
          <CodeBlock
            kind="terminal"
            title="Start with writes restricted"
          >{`codex --sandbox read-only --ask-for-approval on-request`}</CodeBlock>
        </details>
      </section>
      <section>
        <h2>Which sign-in?</h2>
        <p>
          Start with <strong>Sign in with ChatGPT</strong> when your workspace provided access. Some features
          require that sign-in. API-key use is billed separately through the API account. Keep keys out of
          chats and project files. Check <Link href="/codex/cost-plans">your usage</Link> before changing
          plans.
        </p>
      </section>
    </Lesson>
  );
}
