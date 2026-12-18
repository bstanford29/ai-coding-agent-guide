import Link from 'next/link';
import { NAV_GROUPS } from '@/lib/nav';
import { Badge } from '@/components/badge';
import { Sources } from '@/components/lesson';
import { ReviewDate } from '@/components/review-date';
import { BriefTable } from '@/components/practice';
import { DecisionGrid } from '@/components/decision-grid';

export default function Home() {
  return (
    <>
      <header className="mb-9">
        <div className="flex items-center gap-3 mb-5 flex-wrap">
          <Badge label="Claude Code" />
          <Badge label="Codex" />
        </div>
        <h1 className="font-[family-name:var(--font-display)] font-extrabold text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.04] tracking-[-0.035em] text-white">
          Turn meeting notes into <br className="hidden lg:block" />
          <span className="hero-text-mask">a one-page brief</span>
        </h1>
        <p className="mt-5 text-text-secondary text-[1.07rem] leading-relaxed max-w-[660px]">
          Already have access? Pick either app. In about ten minutes, you’ll turn five fictional notes into a
          file you can open and check. No coding experience or connected inbox needed.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-7 text-sm">
          <Link
            href="/day-1-wins"
            className="inline-flex items-center justify-center rounded-md px-5 py-3.5 bg-primary hover:bg-primary-light text-[#091717] font-bold gap-4"
          >
            Start the 10-minute exercise <span aria-hidden>→</span>
          </Link>
          <Link href="/install" className="guide-link">
            Set up Claude Code
          </Link>
          <Link href="/codex/install" className="guide-link">
            Set up Codex
          </Link>
        </div>
      </header>
      <section className="glass-card rounded-lg p-4 sm:p-6 mb-12">
        <div className="flex flex-wrap gap-2 justify-between items-center">
          <span className="eyebrow">Example result</span>
          <span className="font-mono text-xs text-[#aaa]">brief.html</span>
        </div>
        <h2 className="guide-heading mt-3!">Intake form pilot</h2>
        <p className="text-sm text-[#ccc]">The team agreed to test the new form in two offices. [1]</p>
        <BriefTable />
        <p className="text-sm text-[#d8d8d8] leading-relaxed">
          <strong className="text-[var(--tier-a)]">Still open</strong> · The team discussed a 15 January
          launch. The date needs approval. [5]
        </p>
      </section>
      <section className="mb-10">
        <h2 className="guide-heading">What would you like to do next?</h2>
        <DecisionGrid
          items={[
            {
              eyebrow: 'Everyday work',
              title: 'Try five more examples',
              href: '/day-1-wins#examples',
              body: 'Review a deck, check spreadsheet totals or sort a fictional inbox. Each example has a way to verify the answer.',
            },
            {
              eyebrow: 'Choose a tool',
              title: 'Claude Code or Codex?',
              href: '/choose',
              body: 'Pick the app that can reach the right files. Decide when a second opinion is worth the extra step.',
            },
            {
              eyebrow: 'Where to work',
              title: 'Desktop, editor, terminal or cloud?',
              href: '/app-vs-cli',
              body: 'Start on your computer. Learn how the working folder, approvals and remote environments differ.',
            },
            {
              eyebrow: 'Teach a colleague',
              title: 'Run the two-tool demo',
              href: '/demo',
              body: 'Make the brief in one app and check it in the other. Use the ten-minute version or the full half hour.',
            },
          ]}
        />
      </section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <TrackSection title="Claude Code" groups={NAV_GROUPS.filter((g) => g.product === 'claude')} />
        <TrackSection title="Codex" groups={NAV_GROUPS.filter((g) => g.product === 'codex')} />
      </div>
      <footer className="mt-10 pt-7 border-t border-border">
        <div className="mb-4">
          <ReviewDate date="2026-12-18" />
        </div>
        <Sources
          names={[
            'First day with Claude Code',
            'ChatGPT desktop quickstart',
            'Claude Code best practices',
            'Codex best practices',
          ]}
        />
        <Link href="/resources" className="guide-link inline-block mt-5">
          All reference links
        </Link>
      </footer>
    </>
  );
}

function TrackSection({ title, groups }: { title: string; groups: typeof NAV_GROUPS }) {
  return (
    <div>
      <div className="flex items-baseline gap-3 mb-4 pb-2 border-b border-[var(--color-border)]">
        <h2 className="font-[family-name:var(--font-display)] font-bold text-xl tracking-[-0.01em]">
          {title}
        </h2>
        <span className="font-[family-name:var(--font-mono)] text-[10px] tracking-[0.1em] uppercase text-[#949494]">
          Guide track
        </span>
      </div>
      <div className="space-y-5">
        {groups.map((group) => (
          <div key={`${group.product}-${group.title}`}>
            <h3 className="font-[family-name:var(--font-display)] text-xs uppercase tracking-[0.12em] text-[#a5a5a5] mb-2">
              {group.title}
            </h3>
            <ul className="space-y-1">
              {group.routes.map((route) => (
                <li key={route.href}>
                  <Link
                    href={route.href}
                    className="block rounded border border-transparent px-3 py-2 hover:border-[var(--color-border-hover)] hover:bg-[#121212] transition-colors"
                  >
                    <div className="font-[family-name:var(--font-body)] text-sm font-semibold text-[#ddd]">
                      {route.label}
                    </div>
                    {route.subtitle && <div className="text-xs text-[#aaa] mt-0.5">{route.subtitle}</div>}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
