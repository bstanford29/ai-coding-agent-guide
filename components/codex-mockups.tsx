import { AppDiff, AppMain, AppMockup, AppSidebar, AppTabs } from './app-mockup';
import { TerminalMockup, TermLine, TermPrompt } from './terminal-mockup';

const mono = 'font-[family-name:var(--font-mono)]';
const body = 'font-[family-name:var(--font-body)]';
const display = 'font-[family-name:var(--font-display)]';

function Pill({
  children,
  tone = 'neutral',
}: {
  children: React.ReactNode;
  tone?: 'neutral' | 'primary' | 'green' | 'amber' | 'red';
}) {
  const tones = {
    neutral: 'border-[#2a2a2a] bg-[#151515] text-[#aaa]',
    primary:
      'border-[color:var(--color-primary)]/35 bg-[color:var(--color-primary)]/10 text-[color:var(--color-primary)]',
    green: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
    amber: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
    red: 'border-red-500/25 bg-red-500/10 text-red-300',
  };

  return (
    <span
      className={[
        mono,
        'inline-flex items-center rounded border px-2 py-0.5 text-[10px] leading-snug',
        tones[tone],
      ].join(' ')}
    >
      {children}
    </span>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className={`${mono} text-[11px] uppercase tracking-[0.15em] text-[#999]`}>{children}</div>;
}

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 rounded-full bg-[#1a1a1a] overflow-hidden">
      <div className="h-full rounded-full bg-[color:var(--color-primary)]" style={{ width: `${value}%` }} />
    </div>
  );
}

function MiniFile({ name, detail, active }: { name: string; detail: string; active?: boolean }) {
  return (
    <div
      className={[
        'rounded border px-2.5 py-2 min-w-0',
        active
          ? 'border-[color:var(--color-primary)]/35 bg-[color:var(--color-primary)]/10'
          : 'border-[#222] bg-[#111]',
      ].join(' ')}
    >
      <div className={`${body} text-[12px] text-white `}>{name}</div>
      <div className={`${mono} mt-1 text-[11px] text-[#999] `}>{detail}</div>
    </div>
  );
}

function Message({ role, children, muted }: { role: string; children: React.ReactNode; muted?: boolean }) {
  return (
    <div className="flex gap-3">
      <div className={`${mono} w-10 shrink-0 text-[10px] uppercase tracking-[0.08em] text-[#999] pt-0.5`}>
        {role}
      </div>
      <div
        className={[
          body,
          'min-w-0 flex-1 rounded border px-3 py-2 text-[12px] leading-relaxed',
          muted ? 'border-[#202020] bg-[#0d0d0d] text-[#999]' : 'border-[#242424] bg-[#111] text-[#bbb]',
        ].join(' ')}
      >
        {children}
      </div>
    </div>
  );
}

export function CodexCliMockup() {
  return (
    <TerminalMockup
      title="codex - ~/product-dashboard"
      caption="Illustration · Codex CLI planning, editing, and verifying a local change."
    >
      <TermLine muted>Codex · product-dashboard</TermLine>
      <TermPrompt>fix the flaky billing test and explain the cause</TermPrompt>
      <div className="mt-3 pl-4 border-l border-[#222] space-y-1">
        <TermLine muted>Reading package.json, vitest config, and failing test output...</TermLine>
        <TermLine muted>Found retry state leaking between examples in billing-sync.test.ts.</TermLine>
        <TermLine accent>Plan</TermLine>
        <TermLine>1. Reset the queue between tests.</TermLine>
        <TermLine>2. Add a regression assertion for the second retry.</TermLine>
        <TermLine>3. Run the targeted test file.</TermLine>
      </div>
      <div className="mt-3 grid gap-1">
        <TermLine accent>edit components/billing/billing-sync.test.ts</TermLine>
        <TermLine muted>+ afterEach(() =&gt; retryQueue.reset())</TermLine>
        <TermLine muted>+ expect(secondAttempt.status).toBe(&apos;scheduled&apos;)</TermLine>
      </div>
      <div className="mt-3 rounded border border-[#222] bg-[#101010] px-3 py-2">
        <TermLine accent>npm test -- components/billing/billing-sync.test.ts</TermLine>
        <TermLine>PASS components/billing/billing-sync.test.ts</TermLine>
        <TermLine muted>8 tests passed - 1.4s</TermLine>
      </div>
    </TerminalMockup>
  );
}

export function CodexAppProjectMockup() {
  return (
    <AppMockup caption="Illustration · One local Codex chat in the ChatGPT desktop app. Folder, approval choice and output matter more than the position of each control.">
      <div className="hidden @min-[640px]:flex">
        <AppSidebar
          sections={[
            {
              title: 'Projects',
              items: [
                { label: 'Agent practice', active: true, accent: 'var(--color-primary)' },
                { label: 'Sample dashboard' },
              ],
            },
            { title: 'Chats', items: [{ label: 'Intake form pilot', active: true }] },
          ]}
        />
      </div>
      <AppMain>
        <AppTabs tabs={[{ label: 'Intake form pilot', status: 'ready' }]} />
        <div className="p-4 space-y-4">
          <div className="flex flex-wrap gap-2">
            <Pill tone="primary">Codex</Pill>
            <Pill>This computer</Pill>
            <Pill>Agent practice</Pill>
            <Pill tone="amber">Ask for approval</Pill>
          </div>
          <Message role="you">
            Use our checked draft. Create only brief.html and keep the launch date open.
          </Message>
          <Message role="codex">
            I created the brief. The booking has no owner and the proposed date needs approval. I read the
            file back. I have not opened it in a browser.
          </Message>
          <SectionLabel>1 new file</SectionLabel>
          <MiniFile name="brief.html" detail="Open this file to check the result" active />
        </div>
      </AppMain>
    </AppMockup>
  );
}

export function CodexAppAgentsMockup() {
  const checks = [
    {
      name: 'Coverage',
      state: 'done',
      detail: 'All three actions appear. One owner and two deadlines are missing in the source.',
      progress: 100,
    },
    {
      name: 'Evidence',
      state: 'reviewing',
      detail: 'Checking which dates were agreed and which were only proposals.',
      progress: 60,
    },
  ];
  return (
    <AppMockup caption="Illustration · Two reviewers examine the same finished brief. Neither edits it.">
      <div className="hidden @min-[640px]:flex">
        <AppSidebar
          sections={[
            { title: 'Reviewers', items: checks.map((c) => ({ label: c.name, subtle: c.state })) },
            { title: 'Inputs', items: [{ label: 'Five source notes' }, { label: 'brief.html' }] },
          ]}
        />
      </div>
      <AppMain className="p-4 gap-4">
        <SectionLabel>Read-only checks · 1 of 2 done</SectionLabel>
        {checks.map((c) => (
          <div key={c.name} className="rounded border border-border p-4">
            <div className="flex justify-between flex-wrap gap-2">
              <strong>{c.name}</strong>
              <Pill tone={c.state === 'done' ? 'green' : 'primary'}>{c.state}</Pill>
            </div>
            <p className="mt-2 mb-4 text-sm">{c.detail}</p>
            <ProgressBar value={c.progress} />
          </div>
        ))}
      </AppMain>
    </AppMockup>
  );
}

export function CodexIdeMockup() {
  return (
    <AppMockup caption="Illustration · A one-line change in the editor. Verify both the test and the empty screen.">
      <AppMain>
        <AppTabs tabs={[{ label: 'EmptyList.tsx', status: 'ready' }, { label: 'EmptyList.test.tsx' }]} />
        <AppDiff
          filename="EmptyList.tsx"
          oldLines={[{ text: 'return <p>None</p>', changed: true }]}
          newLines={[{ text: 'return <p>No items yet.</p>', changed: true }]}
        />
        <div className="p-4 space-y-3">
          <Message role="you">Which check exercises this message?</Message>
          <Message role="codex">
            EmptyList.test.tsx renders an empty list. Its text assertion needs the same wording. The check has
            not run yet.
          </Message>
          <Pill tone="amber">Test pending</Pill>
        </div>
      </AppMain>
    </AppMockup>
  );
}

export function CodexCloudTaskMockup() {
  return (
    <AppMockup caption="Illustration · Codex cloud task running a repository change away from the local machine.">
      <AppMain className="p-4 sm:p-5 gap-4 ">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className={`${display} text-lg font-bold text-white`}>Cloud task</div>
            <div className={`${body} text-[12px] text-[#999]`}>
              repo: acme/product-dashboard - branch: codex/invoice-export
            </div>
          </div>
          <Pill tone="primary">running in sandbox</Pill>
        </div>
        <div className="grid flex-1 min-h-0 grid-cols-1 @min-[640px]:grid-cols-[1fr_260px] gap-3">
          <div className="rounded border border-[#222] bg-[#101010] p-3 sm:p-4 ">
            <SectionLabel>Timeline</SectionLabel>
            <div className="mt-3 space-y-3">
              {[
                ['00:00', 'Cloned repository and installed dependencies'],
                ['00:34', 'Read AGENTS.md, docs billing spec, and export route'],
                ['02:18', 'Implemented CSV export with permission checks'],
                ['03:07', 'Running npm test -- invoice-export'],
              ].map(([time, text], index) => (
                <div key={time} className="flex gap-3">
                  <div className={`${mono} w-11 shrink-0 text-[10px] text-[#999]`}>{time}</div>
                  <div className="flex flex-col items-center">
                    <span
                      className={[
                        'h-2 w-2 rounded-full',
                        index === 3 ? 'bg-[color:var(--color-primary)] animate-pulse' : 'bg-[#444]',
                      ].join(' ')}
                    />
                    {index !== 3 && <span className="h-9 w-px bg-[#222]" />}
                  </div>
                  <div className={`${body} min-w-0 text-[12px] text-[#bbb]`}>{text}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded border border-[#222] bg-[#0d0d0d] p-3 sm:p-4">
            <SectionLabel>Task summary</SectionLabel>
            <div className="mt-3 space-y-3">
              <div>
                <div className={`${mono} text-[10px] text-[#999]`}>files changed</div>
                <div className={`${display} text-2xl font-bold text-white`}>5</div>
              </div>
              <div>
                <div className={`${mono} text-[10px] text-[#999]`}>tests</div>
                <Pill tone="amber">running</Pill>
              </div>
              <div>
                <div className={`${mono} text-[10px] text-[#999]`}>next step</div>
                <div className={`${body} mt-1 text-[12px] text-[#aaa]`}>
                  Return a private patch and check results.
                </div>
              </div>
            </div>
          </div>
        </div>
      </AppMain>
    </AppMockup>
  );
}

export function CodexPrReviewMockup() {
  return (
    <AppMockup caption="Illustration · A local review of a proposed change. No comment has been posted to GitHub.">
      <AppMain className="p-4 gap-4">
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <strong>Review changes</strong>
          <Pill tone="amber">1 finding</Pill>
        </div>
        <MiniFile
          name="EmptyList.test.tsx · line 14"
          detail="The assertion still expects the old wording."
          active
        />
        <p className="text-sm">
          The component now displays “No items yet.” when the list is empty. The existing test still expects
          “None”. Confirm the new wording and update the assertion.
        </p>
        <AppDiff
          filename="Suggested test correction"
          oldLines={[{ text: "expect(label).toBe('None')", changed: true }]}
          newLines={[{ text: "expect(label).toBe('No items yet.')", changed: true }]}
        />
        <span className="text-sm text-[#aaa]">
          Run the empty-list test again. Check that a populated list still shows its items.
        </span>
      </AppMain>
    </AppMockup>
  );
}

export function CodexAutomationMockup() {
  return (
    <AppMockup caption="Illustration · Codex automation monitoring scheduled code health tasks.">
      <AppMain className="p-4 sm:p-5 gap-4 ">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className={`${display} text-lg font-bold text-white`}>Scheduled tasks</div>
            <div className={`${body} text-[12px] text-[#999]`}>
              Private reports. Check the latest run before acting.
            </div>
          </div>
          <Pill tone="green">3 enabled</Pill>
        </div>
        <div className="grid flex-1 min-h-0 grid-cols-1 @min-[640px]:grid-cols-2 gap-3">
          {[
            {
              title: 'Morning CI triage',
              schedule: 'weekdays - 8:30 AM',
              status: 'next in 14h',
              detail: 'Summarize failed GitHub Actions and propose fixes.',
              tone: 'primary' as const,
            },
            {
              title: 'Dependency drift report',
              schedule: 'Mondays - 9:00 AM',
              status: 'waiting',
              detail: 'Review outdated packages and group low-risk updates.',
              tone: 'neutral' as const,
            },
            {
              title: 'Docs freshness scan',
              schedule: 'Fridays - 2:00 PM',
              status: 'paused',
              detail: 'Find stale screenshots and pages past validation date.',
              tone: 'amber' as const,
            },
            {
              title: 'Release note draft',
              schedule: 'Fridays - 4:00 PM',
              status: 'active',
              detail: 'Turn merged commits into a concise changelog draft.',
              tone: 'green' as const,
            },
          ].map((automation) => (
            <div key={automation.title} className="rounded border border-[#222] bg-[#101010] p-3 sm:p-4">
              <div className="flex items-start flex-wrap justify-between gap-3">
                <div className={`${display} min-w-0 text-[15px] font-semibold text-white`}>
                  {automation.title}
                </div>
                <Pill tone={automation.tone}>{automation.status}</Pill>
              </div>
              <div className={`${mono} mt-2 text-[10px] text-[#999]`}>{automation.schedule}</div>
              <p className={`${body} mt-3 text-[12px] leading-relaxed text-[#aaa]`}>{automation.detail}</p>
            </div>
          ))}
        </div>
      </AppMain>
    </AppMockup>
  );
}

export function AgentsMdPreview() {
  return (
    <AppMockup caption="Illustration · Check the result against the actual rule. A chat summary alone is weak evidence.">
      <AppMain className="p-4 gap-3">
        <MiniFile name="AGENTS.md" detail="Example project rule" active />
        <p className="text-sm text-white">
          Cite the source of every decision. Mark missing information as unknown.
        </p>
        <Message role="you">
          Summarize this fictional line. [1] We agreed to test the new form. No date was set.
        </Message>
        <Message role="codex">Decision [1] · Test the new form. Date unknown.</Message>
      </AppMain>
    </AppMockup>
  );
}
