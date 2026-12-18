import Link from 'next/link';
import { platforms, type Platform } from '@/lib/tours';
import { CodeBlock } from './code-block';
import { draftPrompt, filePrompt } from '@/lib/practice';
import { CloseUp, TourShelf } from './tours';
import { DocLink, Lesson } from './lesson';

export function PlatformGuide({
  platform,
  title,
  description,
}: {
  platform: Platform;
  title: string;
  description: string;
}) {
  const win = platform === 'windows';
  const other = win ? 'mac' : 'windows';
  return (
    <Lesson
      path={'/' + platform}
      title={title}
      description={description}
      reviewed="2026-12-18"
      sources={[
        'Claude Desktop setup',
        'ChatGPT desktop quickstart',
        'Codex environments',
        ...(win
          ? (['File Explorer', 'Windows shortcuts'] as const)
          : (['Finder folders', 'Mac shortcuts'] as const)),
      ]}
      next={['/day-1-wins', 'Try both prompts with the sample notes']}
    >
      <section>
        <h2>Watch on {platforms[platform]}</h2>
        <TourShelf />
        <p>
          Using a different computer? <Link href={'/' + other}>See the {platforms[other]} walkthroughs.</Link>
        </p>
      </section>
      <section>
        <h2>Make a practice folder</h2>
        <CloseUp
          tool="claude"
          scene="folder"
          title={win ? 'File Explorer → Documents' : 'Finder → Documents'}
        >
          {win ? (
            <>
              Open File Explorer with <kbd>Win + E</kbd>. In Documents, choose <b>New → Folder</b> or press{' '}
              <kbd>Ctrl + Shift + N</kbd>.
            </>
          ) : (
            <>
              In Finder, open Documents. Choose <b>File → New Folder</b> or press <kbd>⇧ ⌘ N</kbd>.
            </>
          )}{' '}
          Name it <b>Agent practice</b> and leave it empty.
        </CloseUp>
        <p>
          Choose only that folder in the app. Opening all of Documents could give the app access to unrelated
          files.
        </p>
      </section>
      <section>
        <h2>Open one app</h2>
        <p>
          {win ? (
            'Open Start and type the app name. Pick the app result.'
          ) : (
            <>
              Press <kbd>⌘ Space</kbd> and type the app name. Press Return to open it.
            </>
          )}{' '}
          Sign in with the account that has access.
        </p>
        <CloseUp tool="claude" scene="launch" title="Choose Code in Claude">
          <DocLink name="Claude Desktop setup">Get Claude Desktop</DocLink>. Choose <b>Local</b> in the Code
          tab. Open the practice folder and choose <b>Manual</b>.{' '}
          <Link className="guide-link" href="/desktop-app">
            See each control
          </Link>
        </CloseUp>
        <CloseUp tool="codex" scene="launch" title="Choose Codex in ChatGPT">
          <DocLink name="ChatGPT desktop">Get ChatGPT desktop</DocLink>. Start a <b>New chat</b> in Codex.
          Choose <b>Work in → This computer</b> and the practice folder. Even with <b>Ask for approval</b>,
          Codex can write inside it.{' '}
          <Link className="guide-link" href="/codex/app">
            See each control
          </Link>
        </CloseUp>
        <details>
          <summary>
            {win ? 'What if I see WSL or a setup request?' : 'What if the app or mode is missing?'}
          </summary>
          <p>
            {win
              ? 'Use your Windows folder for this exercise. WSL runs Linux separately. You can skip terminal setup. If your organization blocks an app or mode, ask your administrator.'
              : 'Check that you opened the installed desktop app and selected the workspace that has access. If Code or Codex is missing, check with the person who provided the account.'}
          </p>
        </details>
      </section>
      <section>
        <h2>Try the two prompts</h2>
        <p>
          Copy one prompt at a time. Paste with <kbd>{win ? 'Ctrl + V' : '⌘ V'}</kbd> and send it in the same
          chat.
        </p>
        <details id="draft">
          <summary>1 · Get the draft in chat</summary>
          <CodeBlock title="Draft in chat">{draftPrompt}</CodeBlock>
          <p>
            Check the reply before continuing. The training room has no owner. The launch date still needs
            approval.
          </p>
        </details>
        <details id="file">
          <summary>2 · Make the brief</summary>
          <CodeBlock title="Create the brief">{filePrompt}</CodeBlock>
          <p>
            Review any request before approving it. Expect one new file in the practice folder. Decline
            requests for unrelated access.
          </p>
        </details>
      </section>
      <section>
        <h2>Find the file again</h2>
        <CloseUp tool="codex" scene="brief" title="Open brief.html">
          Return to {win ? 'File Explorer' : 'Finder'} and open <b>Documents → Agent practice</b>.
          Double-click the saved file. You should see three actions and a launch date that still needs
          approval.
        </CloseUp>
        <p>
          <Link href="/day-1-wins#answer">Compare with the answer key</Link>
        </p>
        {win && (
          <p>
            If you see only <strong>brief</strong>, choose <strong>View → Show → File name extensions</strong>{' '}
            in Windows 11 to check the full name.
          </p>
        )}
      </section>
    </Lesson>
  );
}
