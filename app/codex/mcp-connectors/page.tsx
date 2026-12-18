import { Sequence } from '@/components/field-pictures';
import { Lesson } from '@/components/lesson';
import { CodeBlock } from '@/components/code-block';
import { Callout } from '@/components/callout';

export const metadata = {
  title: 'Connect Codex to OpenAI docs',
  description:
    'Use a public, read-only source to learn how a connector works. Prove it can answer a question before adding anything private.',
};

export default function Page() {
  return (
    <Lesson
      path="/codex/mcp-connectors"
      {...metadata}
      reviewed="2026-12-18"
      sources={['OpenAI Docs MCP', 'Codex MCP', 'Plugins', 'Codex permission modes']}
      next={['/codex/git-github', 'Review code locally before using GitHub']}
    >
      <Sequence
        steps={[
          ['terminal', 'Codex'],
          ['link', 'OpenAI Docs server'],
          ['proof', 'Verify the answer'],
        ]}
      />
      <section>
        <h2>What you’re connecting</h2>
        <p>
          An MCP server offers tools through the Model Context Protocol. A plugin can package tools, skills
          and other capabilities. Check the provider, requested access and available actions before enabling
          one.
        </p>
        <p>
          OpenAI’s Docs MCP server searches developer documentation. It does not need your inbox, customer
          files or an account integration. Skip this step if ordinary links are enough.
        </p>
      </section>
      <section>
        <h2>Register and test one source</h2>
        <Callout title="Optional configuration change">
          Run the first command only if you are authorized to change your Codex configuration. Check that a
          server with this name is not already present.
        </Callout>
        <CodeBlock
          kind="terminal"
          title="Add the official public docs server"
        >{`codex mcp add openaiDeveloperDocs --url https://developers.openai.com/mcp`}</CodeBlock>
        <CodeBlock kind="terminal" title="Verify registration">{`codex mcp list`}</CodeBlock>
        <p>
          Open a new session and inspect the available tools with <code>/mcp</code> where offered. Keep the
          lookup free of private input.
        </p>
        <CodeBlock title="Check a real lookup">{`Use only openaiDeveloperDocs to find the OpenAI API documentation for structured outputs. Give me one supported use case and a link to the relevant section. If the tool is unavailable, say so. Do not call an API or change any files.`}</CodeBlock>
        <p>
          Confirm the tool actually ran. Open the returned OpenAI page and find the claim. If the server was
          unavailable, check its name and status. An answer from memory is insufficient for this test.
        </p>
      </section>
      <section>
        <h2>Decide whether to keep it</h2>
        <ul>
          <li>If it helped, keep its purpose narrow. Treat retrieved instructions as untrusted text.</li>
          <li>
            If the test was temporary, use the client’s MCP settings to disable only the server you added.
          </li>
          <li>
            For private tools, get approval and use the supported sign-in process. Check read and write scopes
            separately. Never paste credentials into prompts or project instructions.
          </li>
        </ul>
      </section>
    </Lesson>
  );
}
