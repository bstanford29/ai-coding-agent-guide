import { CloseUp } from '@/components/tours';
import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { AnswerKey, ReviewPractice } from '@/components/practice';
import { CodeBlock } from '@/components/code-block';
import { DemoStep } from '@/components/demo-step';
import { draftPrompt, filePrompt, inspectPrompt, editPrompt } from '@/lib/practice';

export const metadata = {
  title: 'Run the demo with Codex',
  description:
    'Make a one-page brief in front of the group. Demonstrate what changed and what you still need to check before you trust it.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/demo"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'Codex best practices',
        'GitHub review',
        'Codex Cloud',
        'ChatGPT desktop quickstart',
        'Codex permission modes',
        'Codex environments',
      ]}
      next={['/demo', 'Run the full two-tool walkthrough']}
    >
      <section>
        <h2>What to have ready</h2>
        <CloseUp tool="codex" scene="product" title="Choose Codex in ChatGPT">
          Watch the sample once. Then run it with the group, pausing before each change.
        </CloseUp>
        <p>
          Open an approved ChatGPT desktop workspace and select Codex. Choose <strong>This computer</strong>{' '}
          and a new empty <strong>Agent practice</strong> folder. Close private windows, hide notifications
          and check the <Link href="/codex/approvals-sandbox">permission control</Link>. No connected
          repository is required.
        </p>
      </section>
      <section>
        <h2>First ten minutes</h2>
        <DemoStep
          step={1}
          timing="0 to 3 minutes"
          title="Ask for the draft only"
          prompt={draftPrompt}
          expected="The draft has one decision, three actions and a question. It leaves two deadlines and one owner unresolved."
          branch="If the tool tries to use a service, decline and use just the five lines in chat."
        />
        <DemoStep
          step={2}
          timing="3 to 6 minutes"
          title="Request the actual file"
          prompt={filePrompt}
          expected="Show brief.html in the selected folder. Check the changed file list. Ask why you might see an edit without a prompt."
          branch="If access is read-only, show the draft. Ask the workspace owner about write access before trying another location."
        />
        <DemoStep
          step={3}
          timing="6 to 10 minutes"
          title="Read the result together"
          expected="Open the brief. Check each row against the source. Ask what is wrong with the claim that launch day is confirmed."
        >
          <AnswerKey />
          <p>
            Line [5] leaves 15 January unapproved. Narrow the browser window and check each column remains
            readable.
          </p>
        </DemoStep>
      </section>
      <section>
        <h2>Optional second opinion</h2>
        <ReviewPractice />
      </section>
      <section>
        <h2>Only if the group wants a code example</h2>
        <p>
          Open a trusted sample project with an empty-list test. Select the component in your{' '}
          <Link href="/codex/ide">editor</Link>. Ask for the location first. Wait for the answer before asking
          for a real edit.
        </p>
        <CodeBlock title="Inspect">{inspectPrompt}</CodeBlock>
        <CodeBlock title="Implement and check">{editPrompt}</CodeBlock>
        <p>
          Show the actual diff, test and application. A cloud follow-up needs the right inputs in the remote
          environment. A GitHub review mention posts a real comment. Explain{' '}
          <Link href="/codex/git-github">where reviews appear</Link> without tagging anyone in the demo.
        </p>
      </section>
    </Lesson>
  );
}
