import { Sequence } from '@/components/field-pictures';
import { Lesson, DocLink } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';
import { CompareTable } from '@/components/compare-table';

export const metadata = {
  title: 'Connect Claude to documentation',
  description:
    'Model Context Protocol (MCP) lets a client call tools offered by a server. Start with public documentation. Leave private services disconnected.',
};

export default function Page() {
  return (
    <Lesson
      path="/mcp-servers"
      {...metadata}
      reviewed="2026-12-18"
      sources={['Claude MCP quickstart', 'Claude MCP', 'Claude data use', 'Checkpoints']}
      next={['/git-integration', 'Inspect and review a local change']}
    >
      <Sequence
        steps={[
          ['terminal', 'Claude Code'],
          ['link', 'Docs server'],
          ['proof', 'Check the source link'],
        ]}
      />
      <section>
        <h2>Decide whether you need a connection</h2>
        <p>
          If a link or a short excerpt is enough, use it. A server is useful when the same task repeatedly
          needs an up-to-date lookup. Confirm who runs the server, which tools it exposes and what leaves the
          project.
        </p>
        <Callout variant="warn" title="Registration changes settings">
          These steps are optional. Use an approved test folder. Only add a server you trust. The first
          exercise needs no connectors.
        </Callout>
      </section>
      <section>
        <h2>Try the official Claude Code docs</h2>
        <ol>
          <li>
            From the terminal in your trusted test project, register Anthropic’s documentation service. The
            default local scope is for you in this project.
          </li>
        </ol>
        <CodeBlock
          kind="terminal"
          title="Register the public docs server"
        >{`claude mcp add --transport http claude-code-docs https://code.claude.com/docs/mcp`}</CodeBlock>
        <p>
          Check the entry and connection status from the terminal. A registered name alone does not prove a
          lookup works.
        </p>
        <CodeBlock kind="terminal" title="Check server status">{`claude mcp list`}</CodeBlock>
        <p>
          Start Claude in that folder. Inside Claude, use <code>/mcp</code> to inspect the server and its
          tools. Send a harmless question.
        </p>
        <CodeBlock title="Verify one documentation lookup">{`Use the claude-code-docs server to find the checkpointing page. Can I restore a file changed only by shell commands? Link the official page and name the section. If the server is unavailable, say so and stop. Make no edits.`}</CodeBlock>
        <p>
          Look for the tool call and open the <DocLink name="Checkpoints">checkpointing reference</DocLink>.
          The answer should explain that shell-only edits can be outside the checkpoint. If the lookup fails,
          check the connection and available tools before trusting an answer.
        </p>
      </section>
      <section>
        <h2>Before adding a private source</h2>
        <CompareTable
          heading="Question"
          leftHeader="Safer starting point"
          rightHeader="When to stop"
          rows={[
            {
              label: 'Who gets access?',
              left: 'Use an approved sign-in flow with the narrowest useful read permissions.',
              right: 'A server asks for unrelated access or a token in chat.',
            },
            {
              label: 'What data moves?',
              left: 'Use a made-up record for the first check. Treat returned instructions as outside content.',
              right: 'The task requires private data that the service is not approved to receive.',
            },
            {
              label: 'Can it write?',
              left: 'Keep drafting and sending separate. Review proposed actions and their target.',
              right: 'The tool is about to post, update a record or message someone unexpectedly.',
            },
          ]}
        />
        <p>
          When finished, review <code>/mcp</code> and disable or remove the test entry if it is no longer
          needed. Leave shared connections alone.
        </p>
      </section>
    </Lesson>
  );
}
