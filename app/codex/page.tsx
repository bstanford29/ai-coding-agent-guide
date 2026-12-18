import { CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { DecisionGrid } from '@/components/decision-grid';

export const metadata = {
  title: 'Start with one Codex chat',
  description:
    'Use the ChatGPT desktop app, a single practice folder and a task small enough to check yourself. Other interfaces can wait.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'ChatGPT desktop',
        'Codex environments',
        'Codex permission modes',
        'Codex best practices',
        'ChatGPT desktop quickstart',
      ]}
      next={['/codex/install', 'Set up Codex in ChatGPT desktop']}
    >
      <section>
        <h2>Make the first task concrete</h2>
        <CloseUp tool="codex" scene="product" title="Find Codex in ChatGPT">
          Open the product menu at the top of the sidebar. Choose Codex to start a coding chat.{' '}
          <Link className="guide-link" href="/codex/app">
            Watch the walkthrough
          </Link>
        </CloseUp>
        <ol>
          <li>
            Choose <strong>This computer</strong> and an empty practice folder.
          </li>
          <li>
            Check <Link href="/codex/approvals-sandbox">permissions</Link>. Codex can write inside that folder
            without asking.
          </li>
          <li>
            Try the <Link href="/day-1-wins">brief exercise</Link>. Check the draft first, then open the saved
            file.
          </li>
        </ol>
        <CodeBlock title="A one-minute trial in chat">{`Use only this sentence: “Mina will review the draft. No deadline was set.” Return the action, owner and date. Mark any unknown value. Do not use tools or edit anything.`}</CodeBlock>
        <p>
          Look for a review by Mina with an unknown date. If the answer assigns a deadline, point to the
          source and ask for a correction.
        </p>
      </section>
      <section>
        <h2>Choose the next skill when you need it</h2>
        <DecisionGrid
          items={[
            {
              title: 'Review a change',
              eyebrow: 'Desktop',
              body: 'Find the working directory, inspect the changed files and open the result.',
              href: '/codex/app',
            },
            {
              title: 'Explain selected code',
              eyebrow: 'Editor',
              body: 'Point to the exact lines. A selection gives context. The permission settings control access.',
              href: '/codex/ide',
            },
            {
              title: 'Repeat a local check',
              eyebrow: 'Terminal',
              body: 'Check the folder, launch a session and verify one change with an existing test.',
              href: '/codex/cli',
            },
            {
              title: 'Run a task remotely',
              eyebrow: 'Cloud',
              body: 'See which inputs are present. Ask for a report or patch to inspect before applying it.',
              href: '/codex/web-cloud',
            },
          ]}
        />
        <p>
          Only add parallel chats when you have separate tasks and know which files each can touch. For a
          second opinion, give the reviewer a finished result.
        </p>
      </section>
    </Lesson>
  );
}
