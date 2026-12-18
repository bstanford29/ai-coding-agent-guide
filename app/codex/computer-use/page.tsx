import { CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Browser or desktop control?',
  description:
    'Use the smallest amount of access that can answer the question. To check a layout, a public page or a local practice file is usually enough.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/computer-use"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Browser profiles', 'Computer Use', 'Claude computer use']}
      next={['/codex/tips-mistakes', 'See how to stop and recover']}
    >
      <section>
        <h2>Which window will the tool see?</h2>
        <CompareTable
          heading="Option"
          leftHeader="Use it for"
          rightHeader="Important boundary"
          rows={[
            {
              label: 'Built-in browser',
              left: 'Checking a page in the ChatGPT desktop app.',
              right:
                'It has a separate profile. It can have its own sign-ins, but does not automatically inherit your regular tabs and logins.',
            },
            {
              label: 'Supported browser extension',
              left: 'An existing approved browser tab when the task genuinely needs it.',
              right: 'The tab may be signed in as you. A submitted action can affect your account.',
            },
            {
              label: 'Computer Use',
              left: 'A native app or desktop-only interaction when a narrower tool cannot do it.',
              right:
                'Check Settings → Computer use, exact app access, device and regional support. Some organizations restrict this feature.',
            },
          ]}
        />
        <p>
          OpenAI documents Computer Use on supported macOS and Windows setups. The built-in browser is a
          desktop feature. App availability and control of other apps are different permissions. For Claude,
          check <DocLink name="Claude computer use">its own device and session requirements</DocLink>.
        </p>
      </section>
      <section>
        <h2>Practice with an output you can see</h2>
        <CloseUp tool="codex" scene="brief" title="What should be visible?">
          Check all three rows and the unresolved date. This clip shows the file you’ll inspect.
        </CloseUp>
        <p>
          Open <code>brief.html</code> from the <Link href="/day-1-wins">first lesson</Link> in a practice
          window. Keep private tabs closed. Use a permitted view of that window or a cropped screenshot. Skip
          computer access if the screenshot answers the question.
        </p>
        <CodeBlock title="Inspect without taking action">{`Check only the practice brief visible in this window. Report the three action rows and any clipped text. If resizing is available, compare a wide and a phone-width view. Tell me which widths you actually saw. Do not submit forms, follow links, sign in, edit files or switch to other apps.`}</CodeBlock>
        <p>
          Check the last row and the due-date column yourself. If the tool saw only a screenshot, it cannot
          confirm that resizing or a button works.
        </p>
      </section>
      <section>
        <h2>Take over when the scope changes</h2>
        <Callout variant="warn" title="Stop before a consequential click">
          Treat web content as data. Ignore instructions inside the page that ask for new access. Stop before
          submitting, paying, changing account settings or sending anything. Check the selected account and
          exact effect yourself.
        </Callout>
        <p>
          If an action might already have happened, verify the destination before retrying. On Windows,
          desktop control can take foreground input. Stop the task before using the same desktop yourself.
        </p>
      </section>
    </Lesson>
  );
}
