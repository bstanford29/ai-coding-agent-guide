import Link from 'next/link';
import { actions, draftPrompt, filePrompt, reviewPrompt } from '@/lib/practice';
import { CodeBlock } from './code-block';
import { DocLink } from './lesson';
import { Callout } from './callout';

export function BriefTable() {
  return (
    <div className="brief-table">
      <table>
        <caption>Three actions in the finished brief</caption>
        <thead>
          <tr>
            <th scope="col">Action</th>
            <th scope="col">Owner</th>
            <th scope="col">Due</th>
            <th scope="col">Line</th>
          </tr>
        </thead>
        <tbody>
          {actions.map((item) => (
            <tr key={item.source}>
              <th scope="row">{item.task}</th>
              <td>{item.owner}</td>
              <td>{item.due}</td>
              <td>[{item.source}]</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PracticeFolder() {
  return (
    <>
      <p>
        Use the account you were given. Make an empty folder named <strong>Agent practice</strong>. Open only
        that folder in one app. Leave GitHub, email and add-ons disconnected.
      </p>
      <div className="practice-paths glass-card">
        <div>
          <h3>Claude Code</h3>
          <p>
            In Claude Desktop, select <strong>Code</strong>. Choose <strong>Local</strong>, then{' '}
            <strong>Open folder</strong>. Select <strong>Manual</strong> to review proposed edits.
          </p>
          <p>
            <Link href="/permissions">Check permissions</Link> ·{' '}
            <DocLink name="Claude Desktop setup">Setup</DocLink>
          </p>
        </div>
        <div>
          <h3>Codex</h3>
          <p>
            In ChatGPT desktop, select <strong>Codex</strong>. Choose <strong>This computer</strong> and your
            folder. Even with <strong>Ask for approval</strong>, Codex can edit files inside it without
            asking.
          </p>
          <p>
            <Link href="/codex/approvals-sandbox">Check approvals</Link> ·{' '}
            <DocLink name="ChatGPT desktop quickstart">Setup</DocLink>
          </p>
        </div>
      </div>
      <p>
        Missing an option? Check the workspace and ask whoever gave you access. You can try the first prompt
        in an ordinary chat. Local work can send relevant content to the service. Use fictional data here.
      </p>
    </>
  );
}

export function ReviewPractice() {
  return (
    <>
      <p>
        Wait until the writer finishes. Open a fresh conversation in the other tool, or in the same one. Use
        the finished file from the same folder or attach it. Only share material approved for that service.
      </p>
      <CodeBlock title="Check the finished file">{reviewPrompt}</CodeBlock>
      <p>
        Open the cited lines yourself. A confident answer from a second tool can still miss the same mistake.
      </p>
    </>
  );
}

export function Practice() {
  return (
    <>
      <section>
        <div className="eyebrow mb-2">01 · 0 to 2 minutes</div>
        <h2>Open one empty folder</h2>
        <PracticeFolder />
      </section>
      <section id="draft">
        <div className="eyebrow mb-2">02 · 2 to 4 minutes</div>
        <h2>Ask for a draft in the conversation</h2>
        <p>
          Copy the whole prompt. It includes the five notes. Read the reply before letting the tool create a
          file.
        </p>
        <CodeBlock title="Draft in chat">{draftPrompt}</CodeBlock>
        <p>
          Look for one decision, three actions and one open question. If a fact is wrong, point to its source
          line and request that correction only.
        </p>
      </section>
      <section id="file">
        <div className="eyebrow mb-2">03 · 4 to 7 minutes</div>
        <h2>Make one file</h2>
        <p>
          Once the draft matches the notes, send this in the same conversation. Check that the active folder
          is still <strong>Agent practice</strong>.
        </p>
        <CodeBlock title="Create the brief">{filePrompt}</CodeBlock>
        <Callout variant="warn" title="If a permission request appears">
          Check the path and action. Approve only the new brief. Decline a request to install software,
          connect an account or write elsewhere. If you see no prompt, inspect what changed.
        </Callout>
      </section>
      <section id="answer">
        <div className="eyebrow mb-2">04 · 7 to 10 minutes</div>
        <h2>Check the actual brief</h2>
        <p>
          Find <code>brief.html</code> in the folder. Check it is the only new output. Double-click the file
          and narrow the browser window. Can you read each row?
        </p>
        <p>
          <strong>Quick check.</strong> A draft says “We will launch on 15 January.” Do the notes support that
          sentence?
        </p>
        <details>
          <summary>Check your answer</summary>
          <p>
            No. Line [5] says the date needs approval. Write “15 January was proposed. The launch date is
            still open.” The one decision was to pilot the form in two offices [1].
          </p>
        </details>
        <BriefTable />
        <p>
          One owner and two dates are missing. If the brief invents any of them, ask for a correction and
          reopen the file. Stop if anything unrelated changed.
        </p>
        <details>
          <summary>Optional · Try the other tool as a reviewer</summary>
          <ReviewPractice />
        </details>
      </section>
    </>
  );
}
