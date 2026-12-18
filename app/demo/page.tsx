import Link from 'next/link';
import { Lesson } from '@/components/lesson';
import { BriefTable, PracticeFolder, ReviewPractice } from '@/components/practice';
import { CodeBlock } from '@/components/code-block';
import { DemoStep } from '@/components/demo-step';
import { draftPrompt, filePrompt, inspectPrompt, editPrompt } from '@/lib/practice';

export const metadata = {
  title: 'One brief, two perspectives',
  description:
    'Run the ten-minute exercise in either app. With half an hour, let another tool review the file, then show the group how to check a small code change.',
};

export default function Page() {
  return (
    <Lesson
      path="/demo"
      {...metadata}
      reviewed="2026-12-18"
      sources={[
        'First day with Claude Code',
        'Claude Desktop setup',
        'ChatGPT desktop quickstart',
        'Codex best practices',
        'Codex permission modes',
        'Claude permission modes',
        'Claude Code best practices',
      ]}
      next={['/day-1-wins', 'Open the exercise to share with learners']}
    >
      <section>
        <h2>Before you share your screen</h2>
        <p>
          Close unrelated windows and hide notifications. Use an approved account and a new empty{' '}
          <strong>Agent practice</strong> folder. Keep work email and private files out of view. You only need
          one product for the first ten minutes.
        </p>
        <p>
          Try Claude Code as the writer and Codex as the reviewer, or reverse the roles with the{' '}
          <Link href="/codex/demo">Codex walkthrough</Link>. With one account, use a fresh conversation for
          the review.
        </p>
      </section>
      <section>
        <h2>Short version · 10 minutes</h2>
        <DemoStep
          step={1}
          timing="0 to 2 minutes"
          title="Name the folder and who approves edits"
          expected="Ask someone to point out the active folder and identify which edits can happen without a prompt."
        >
          <PracticeFolder />
        </DemoStep>
        <DemoStep
          step={2}
          timing="2 to 4 minutes"
          title="Get a draft in chat"
          prompt={draftPrompt}
          expected="One decision, three actions and one open question. Check the reply against the numbered notes before continuing."
          branch="If the tool assigns the room booking to Leo, ask which source line says that. Correct the draft before creating the file."
        />
        <DemoStep
          step={3}
          timing="4 to 7 minutes"
          title="Let the writer create one brief"
          prompt={filePrompt}
          expected="Only brief.html is new. Show the proposed path and inspect any permission request before granting it."
          branch="Decline broader access. Recheck the folder. If a brief already exists, choose a new empty practice folder and start again."
        />
        <DemoStep
          step={4}
          timing="7 to 10 minutes"
          title="Open the file, then challenge the date"
          expected="Ask whether you can announce a 15 January launch. Line [5] says the date needs approval. Only the two-office pilot was agreed."
        >
          <BriefTable />
          <p>
            Point out the missing owner and two missing dates. Narrow the window. Have someone read the last
            row. Stop here for the short version.
          </p>
        </DemoStep>
      </section>
      <section>
        <h2>Full version · 20 more minutes</h2>
        <DemoStep
          step={5}
          timing="10 to 15 minutes"
          title="Hand the saved result to a fresh reviewer"
          expected="Give Codex or Claude Code the same five source lines and the actual file. Ask which evidence it used. Confirm nothing changed."
        >
          <ReviewPractice />
        </DemoStep>
        <DemoStep
          step={6}
          timing="15 to 22 minutes"
          title="Try one small change"
          expected="Show the change, the test result and anything still unverified."
          branch="No practice project? Open the fictional spreadsheet example. Confirm the total stays at 180."
        >
          <p>
            Switch to a trusted sample project with an empty list and an existing test. Show which files are
            already changed. Send the second prompt only once you agree on the target.
          </p>
          <CodeBlock title="Locate the message">{inspectPrompt}</CodeBlock>
          <CodeBlock title="Approve a small change">{editPrompt}</CodeBlock>
          <Link href="/day-1-wins#examples">Use another work example instead</Link>
        </DemoStep>
        <DemoStep
          step={7}
          timing="22 to 27 minutes"
          title="Decide which instructions should persist"
          expected="Cite the source of every decision is a reusable rule. A particular launch date belongs in this task."
        >
          <p>
            Show the <Link href="/agent-files">shared project rules</Link>. Ask the group to name one
            recurring instruction and one detail to leave out.
          </p>
        </DemoStep>
        <DemoStep
          step={8}
          timing="27 to 30 minutes"
          title="Stop, check usage and recover"
          prompt="Stop here. Show the changed files, the checks you actually ran and anything still uncertain. Do not make any more changes."
          expected="Everyone can name an approval boundary, locate the output and describe how to recover an original."
        >
          <p>
            Show the stop control, changes and <Link href="/cost-plans">Claude usage</Link> or{' '}
            <Link href="/codex/cost-plans">Codex usage</Link>. Practice on a copy. A file restore cannot
            recall a message or reverse a publication.
          </p>
        </DemoStep>
      </section>
      <section>
        <h2>Questions that usually come up</h2>
        <details>
          <summary>Do I need both subscriptions?</summary>
          <p>One enabled tool is enough. Check your assigned account before buying anything.</p>
        </details>
        <details>
          <summary>Can we try this in production?</summary>
          <p>
            Stay in the practice project. A real system needs separate authorization, a test plan and a
            recovery path.
          </p>
        </details>
        <details>
          <summary>What if the second tool agrees with a wrong result?</summary>
          <p>
            Reopen line [5]. A second opinion helps find errors. The meeting notes decide what was agreed.
          </p>
        </details>
      </section>
    </Lesson>
  );
}
