import Link from 'next/link';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Set up Claude Code',
  description:
    'Have access already? Open the Code tab in Claude Desktop. You can do the first exercise without installing Node.js, opening a terminal or buying another plan.',
};

export default function Page() {
  return (
    <Lesson
      path="/install"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'First day with Claude Code',
        'Claude Desktop setup',
        'Claude installation',
        'Claude plans',
        'Claude permission modes',
        'Claude in VS Code',
      ]}
      next={['/permissions', 'Check Claude’s permission mode']}
    >
      <section>
        <h2>Use the desktop app</h2>
        <ol>
          <li>
            Open Claude Desktop, or follow{' '}
            <DocLink name="Claude Desktop setup">Anthropic’s desktop setup and download instructions</DocLink>
            . Use the account and workspace that gave you access.
          </li>
          <li>
            Select <strong>Code</strong>. The desktop app includes Claude Code. Choose <strong>Local</strong>{' '}
            in the environment menu. The menu can sit above or below the prompt.
          </li>
          <li>
            Make a new empty folder called <strong>Agent practice</strong>. Select{' '}
            <strong>Open folder</strong> and choose it. Leave personal documents, company drives and email out
            of the exercise.
          </li>
          <li>
            Choose <strong>Manual</strong> to review proposed edits. If the setting is missing, check your
            organization’s policy and the visible mode.
          </li>
        </ol>
        <Callout title="Ready to start?">
          Confirm the folder name and the mode. Then try the <Link href="/day-1-wins">ten-minute brief</Link>.
          All the sample notes are supplied.
        </Callout>
      </section>
      <section>
        <h2>If you don’t see Code</h2>
        <CompareTable
          heading="What you see"
          leftHeader="Check first"
          rightHeader="What to do"
          rows={[
            {
              label: 'Chat only',
              left: 'Are you using the desktop app and the intended workspace?',
              right:
                'Look at the product selector and the current desktop setup page. Ask the account owner about Claude Code access.',
            },
            {
              label: 'A sign-in or upgrade prompt',
              left: 'Did you sign in with the identity that received access?',
              right:
                'Check your provisioned plan and administrator settings before starting a second subscription.',
            },
            {
              label: 'A remote environment',
              left: 'Which computer will run the task?',
              right: 'Choose Local to use the empty folder. A hosted session needs its own inputs.',
            },
          ]}
        />
        <p>
          An assigned account can have usage limits or restrictions. See{' '}
          <Link href="/cost-plans">usage and billing</Link> if the app reports a limit.
        </p>
      </section>
      <section>
        <h2>Other ways to work</h2>
        <p>
          For a code editor, try <Link href="/claude-ide">the Claude Code extension</Link>. For command-line
          work, use the <strong>native installer</strong> from{' '}
          <DocLink name="Claude installation">Anthropic’s installation page</DocLink>. Choose the instructions
          for macOS, Linux, Windows or your organization’s managed installation.
        </p>
        <p>
          Open a new terminal and check the installed version. A version number confirms the executable is
          available. You still need to sign in and verify your workspace.
        </p>
        <CodeBlock kind="terminal" title="Check the installation">{`claude --version`}</CodeBlock>
        <details>
          <summary>Already use npm?</summary>
          <p>
            The npm alternative needs Node.js 18 or later and optional dependencies enabled. Use one
            installation method. Follow your team’s update policy. Avoid administrator privileges for a
            permission error.
          </p>
          <CodeBlock
            kind="terminal"
            title="Optional npm installation"
          >{`npm install -g @anthropic-ai/claude-code@latest`}</CodeBlock>
          <p>
            Run <code>claude doctor</code> from the terminal if the command cannot find its components. Use
            the official troubleshooting steps rather than sharing logs that may contain private information.
          </p>
        </details>
        <p>
          From a trusted practice folder, launch in Manual mode and follow the sign-in instructions. Check the
          displayed mode before you type a task.
        </p>
        <CodeBlock
          kind="terminal"
          title="Start in the chosen folder"
        >{`claude --permission-mode manual`}</CodeBlock>
      </section>
    </Lesson>
  );
}
