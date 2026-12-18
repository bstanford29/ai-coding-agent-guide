import Link from 'next/link';
import { ALL_ROUTES, type Product } from '@/lib/nav';
import { Sources } from '@/components/lesson';
import { TourShelf } from '@/components/tours';
import { BriefPreview } from '@/components/brief-preview';
import { ReviewDate } from '@/components/review-date';
import { Browse } from '@/components/sidebar';
import { Icon, type IconName } from '@/components/icon';

const paths: { product: Product; title: string; description: string; topics: [string, string][] }[] = [
  {
    product: 'claude',
    title: 'Claude Code',
    description: 'Open a folder in Claude and decide which changes to approve.',
    topics: [
      ['Set up Claude Code', '/install'],
      ['Desktop app tour', '/desktop-app'],
      ['Your first session', '/first-session'],
    ],
  },
  {
    product: 'codex',
    title: 'Codex',
    description: 'Start in ChatGPT, pick a workspace and review the files Codex changes.',
    topics: [
      ['Set up Codex', '/codex/install'],
      ['Desktop app tour', '/codex/app'],
      ['Your first session', '/codex/first-session'],
    ],
  },
  {
    product: 'shared',
    title: 'Both tools',
    description: 'Choose the right tool for a task or bring in a second opinion.',
    topics: [
      ['Compare the tools', '/choose'],
      ['Share rules with AGENTS.md', '/agent-files'],
      ['Run a two-tool demo', '/demo'],
    ],
  },
];

const examples: [IconName, string, string, string][] = [
  ['docs', 'Research', 'Compare two reports that disagree.', 'research'],
  ['slides', 'Presentations', 'Spot an unsupported claim in a slide deck.', 'presentation'],
  ['chat', 'Meeting notes', 'Draft a follow-up without sending it.', 'follow-up'],
  ['table', 'Spreadsheets', 'Find duplicates and reconcile the totals.', 'spreadsheet'],
  ['mail', 'Email', 'Prioritize five messages in a fictional inbox.', 'inbox'],
];

export default function Home() {
  return (
    <>
      <section className="cover" aria-labelledby="guide-title">
        <div className="valley" aria-hidden="true">
          <span className="sprite ember" />
          <span className="sprite byte" />
        </div>
        <div className="cover-copy">
          <div className="cover-kicker">
            <span />A practical guide for beginners
            <span />
          </div>
          <h1 id="guide-title">
            <span>Claude Code</span>{' '}
            <span className="cover-second">
              <i>&amp;</i> Codex
            </span>
          </h1>
          <p>Watch either app on Mac or Windows. Then turn five meeting notes into a one-page brief.</p>
          <div className="cover-actions">
            <Link className="action" href="/day-1-wins">
              Start the 10-minute lesson <Icon name="arrow" size={20} />
            </Link>
            <Link className="preview-action" href="/#tours">
              <Icon name="play" size={18} /> Watch the videos
            </Link>
          </div>
        </div>
      </section>
      <div className="home-body wrap">
        <section id="tours" aria-labelledby="tour-heading">
          <TourShelf home />
        </section>
        <section aria-labelledby="paths">
          <div className="section-head">
            <h2 id="paths">Choose your path</h2>
            <Browse className="text-action">
              All {ALL_ROUTES.length} pages <Icon name="arrow" />
            </Browse>
          </div>
          <div className="tracks">
            {paths.map(({ product, title, description, topics }) => {
              const count = ALL_ROUTES.filter((r) => r.product === product).length;
              return (
                <section key={product} data-tool={product} className="track">
                  <div className="track-title">
                    <span className="volume" aria-hidden />
                    <h3>{title}</h3>
                  </div>
                  <p>{description}</p>
                  <ul>
                    {topics.map(([label, href]) => (
                      <li key={href}>
                        <Link href={href}>
                          {label}
                          <Icon name="right" size={16} />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Browse
                    className="track-browse text-action"
                    filter={product}
                    label={'Browse ' + title + ' pages'}
                  >
                    Browse all {count} pages <Icon name="arrow" size={17} />
                  </Browse>
                </section>
              );
            })}
          </div>
        </section>
        <section className="examples" aria-labelledby="work">
          <div>
            <p className="eyebrow">Practice with either tool</p>
            <h2 id="work">Try it on everyday work</h2>
            <p>Try a prompt with sample material, then check the answer.</p>
            <BriefPreview />
          </div>
          <ul>
            {examples.map(([icon, label, detail, id]) => (
              <li key={id}>
                <Link href={'/day-1-wins#' + id}>
                  <Icon name={icon} size={21} />
                  <span>
                    <strong>{label}</strong>
                    <small>{detail}</small>
                  </span>
                  <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <div className="home-sources">
          <Sources
            names={[
              'First day with Claude Code',
              'ChatGPT desktop quickstart',
              'Claude Code best practices',
              'Codex best practices',
            ]}
          />
          <ReviewDate date="2026-12-18" />
        </div>
      </div>
    </>
  );
}
