export type Product = 'shared' | 'claude' | 'codex';
export type Tier = 'home' | 'A' | 'B' | 'C' | 'ref';
export type RouteStatus = 'live' | 'coming-soon';

export interface NavRoute {
  href: string;
  label: string;
  tier: Tier;
  product: Product;
  status: RouteStatus;
  subtitle?: string;
  keywords?: string;
}

export interface NavGroup {
  product: Product;
  tier: Tier;
  title: string;
  kicker: string;
  routes: NavRoute[];
}

export const NAV_GROUPS: NavGroup[] = [
  {
    product: 'shared',
    tier: 'home',
    title: 'Start',
    kicker: 'Home',
    routes: [
      { href: '/', label: 'Overview', tier: 'home', product: 'shared', status: 'live' },
      { href: '/day-1-wins', label: 'Your first 10 minutes', tier: 'A', product: 'shared', status: 'live', subtitle: 'One brief and five work examples', keywords: 'practice meeting notes spreadsheets excel decks presentations email research prompts inbox follow-up' },
      { href: '/mac', label: 'Mac walkthroughs', tier: 'A', product: 'shared', status: 'live', subtitle: 'Claude Code and Codex in one minute each', keywords: 'macOS apple desktop launch Finder Spotlight videos tours' },
      { href: '/windows', label: 'Windows walkthroughs', tier: 'A', product: 'shared', status: 'live', subtitle: 'Claude Code and Codex in one minute each', keywords: 'PC windows 11 desktop File Explorer Start videos tours' },
    ],
  },
  {
    product: 'shared',
    tier: 'ref',
    title: 'Choose',
    kicker: 'Shared guidance',
    routes: [
      { href: '/choose', label: 'Claude Code vs Codex', tier: 'ref', product: 'shared', status: 'live', subtitle: 'Which tool, when', keywords: 'comparison which tool cowork' },
      { href: '/app-vs-cli', label: 'App vs CLI vs IDE', tier: 'ref', product: 'shared', status: 'live', subtitle: 'Desktop, editor or terminal', keywords: 'cloud local phone mobile remote control' },
      { href: '/ide-setup', label: 'IDE setup', tier: 'ref', product: 'shared', status: 'live', subtitle: 'VS Code, Cursor, JetBrains' },
      { href: '/agent-files', label: 'Shared AGENTS.md', tier: 'ref', product: 'shared', status: 'live', subtitle: 'One set of project rules for both tools', keywords: 'project rules instructions starter template' },
    ],
  },
  {
    product: 'claude',
    tier: 'A',
    title: 'Claude Day 1',
    kicker: 'Claude Code - get productive',
    routes: [
      { href: '/install', label: 'Install', tier: 'A', product: 'claude', status: 'live', subtitle: 'Desktop first, terminal optional', keywords: 'setup download sign in' },
      { href: '/permissions', label: 'Permissions', tier: 'A', product: 'claude', status: 'live', subtitle: 'What can change without asking', keywords: 'approvals mode sandbox manual auto' },
      { href: '/first-session', label: 'First session', tier: 'A', product: 'claude', status: 'live', subtitle: 'Draft, approve, check, recover', keywords: 'brief exercise recover undo rewind' },
      { href: '/desktop-app', label: 'Desktop app tour', tier: 'A', product: 'claude', status: 'live', subtitle: 'A one-minute video and illustrated steps', keywords: 'windows mac video walkthrough folder manual' },
      { href: '/terminal', label: 'Terminal tour', tier: 'A', product: 'claude', status: 'live', subtitle: 'Shortcuts, menus, keys', keywords: 'cli keyboard shortcuts' },
      { href: '/claude-ide', label: 'IDE setup', tier: 'A', product: 'claude', status: 'live', subtitle: 'VS Code, forks, JetBrains' },
      { href: '/claude-md', label: 'AGENTS.md in Claude Code', tier: 'A', product: 'claude', status: 'live', subtitle: 'Check which project rules loaded', keywords: 'instructions memory claude.md' },
    ],
  },
  {
    product: 'claude',
    tier: 'B',
    title: 'Claude Week 2',
    kicker: 'Claude Code - power features',
    routes: [
      { href: '/reference-files', label: 'Reference files', tier: 'B', product: 'claude', status: 'live', subtitle: 'rules/, docs/, memory' },
      { href: '/slash-commands', label: 'Slash commands', tier: 'B', product: 'claude', status: 'live', subtitle: 'Built-in + custom', keywords: 'verify review clear compact' },
      { href: '/memory', label: 'Memory', tier: 'B', product: 'claude', status: 'live', subtitle: 'MEMORY.md + topic files' },
      { href: '/thinking-controls', label: 'Thinking controls', tier: 'B', product: 'claude', status: 'live', subtitle: '/effort, ultrathink, Plan mode', keywords: 'reasoning goal' },
      { href: '/mcp-servers', label: 'MCP servers', tier: 'B', product: 'claude', status: 'live', subtitle: 'Try a docs lookup' },
      { href: '/git-integration', label: 'Git & GitHub', tier: 'B', product: 'claude', status: 'live', subtitle: 'Review before publishing' },
      { href: '/cost-plans', label: 'Cost & plans', tier: 'B', product: 'claude', status: 'live', subtitle: 'Check usage and billing', keywords: 'costs pricing limits' },
    ],
  },
  {
    product: 'claude',
    tier: 'C',
    title: 'Claude Power',
    kicker: 'Claude Code - advanced',
    routes: [
      { href: '/skills', label: 'Skills', tier: 'C', product: 'claude', status: 'live', subtitle: 'SKILL.md patterns' },
      { href: '/hooks', label: 'Hooks', tier: 'C', product: 'claude', status: 'live', subtitle: 'Events and notifications' },
      { href: '/subagents', label: 'Subagents', tier: 'C', product: 'claude', status: 'live', subtitle: 'Parallel work' },
      { href: '/worktrees', label: 'Worktrees', tier: 'C', product: 'claude', status: 'live', subtitle: 'Separate working copies' },
      { href: '/automation', label: 'Automation', tier: 'C', product: 'claude', status: 'live', subtitle: 'Scripts and scheduled tasks', keywords: 'scheduled tasks headless jq' },
    ],
  },
  {
    product: 'codex',
    tier: 'A',
    title: 'Codex Day 1',
    kicker: 'Codex - get productive',
    routes: [
      { href: '/codex', label: 'Overview', tier: 'A', product: 'codex', status: 'live', subtitle: 'One folder, one chat' },
      { href: '/codex/install', label: 'Install', tier: 'A', product: 'codex', status: 'live', subtitle: 'Sign in and open a folder', keywords: 'setup download desktop' },
      { href: '/codex/approvals-sandbox', label: 'Approvals', tier: 'A', product: 'codex', status: 'live', subtitle: 'Who can approve changes', keywords: 'permissions modes auto review' },
      { href: '/codex/first-session', label: 'First session', tier: 'A', product: 'codex', status: 'live', subtitle: 'Inspect, stop, then edit', keywords: 'brief exercise review' },
      { href: '/codex/app', label: 'Desktop app', tier: 'A', product: 'codex', status: 'live', subtitle: 'Codex in ChatGPT', keywords: 'windows mac ChatGPT video walkthrough folder' },
      { href: '/codex/cli', label: 'CLI', tier: 'A', product: 'codex', status: 'live', subtitle: 'Terminal agent basics' },
      { href: '/codex/ide', label: 'IDE extension', tier: 'A', product: 'codex', status: 'live', subtitle: 'Sidebar and cloud handoff' },
    ],
  },
  {
    product: 'codex',
    tier: 'B',
    title: 'Codex Week 2',
    kicker: 'Codex - power features',
    routes: [
      { href: '/codex/web-cloud', label: 'Web and cloud', tier: 'B', product: 'codex', status: 'live', subtitle: 'Background tasks', keywords: 'remote mobile' },
      { href: '/codex/agents-md', label: 'AGENTS.md in Codex', tier: 'B', product: 'codex', status: 'live', subtitle: 'Project instructions' },
      { href: '/codex/config', label: 'Config', tier: 'B', product: 'codex', status: 'live', subtitle: 'config.toml and defaults', keywords: 'settings permissions' },
      { href: '/codex/mcp-connectors', label: 'MCP and connectors', tier: 'B', product: 'codex', status: 'live', subtitle: 'External tools' },
      { href: '/codex/git-github', label: 'Git and GitHub', tier: 'B', product: 'codex', status: 'live', subtitle: 'PRs, review, @codex' },
    ],
  },
  {
    product: 'codex',
    tier: 'C',
    title: 'Codex Power',
    kicker: 'Codex - advanced',
    routes: [
      { href: '/codex/skills', label: 'Skills', tier: 'C', product: 'codex', status: 'live', subtitle: 'Reusable workflows' },
      { href: '/codex/subagents', label: 'Subagents', tier: 'C', product: 'codex', status: 'live', subtitle: 'Parallel agents' },
      { href: '/codex/worktrees', label: 'Worktrees', tier: 'C', product: 'codex', status: 'live', subtitle: 'Isolated changes' },
      { href: '/codex/automations', label: 'Scheduled tasks', tier: 'C', product: 'codex', status: 'live', subtitle: 'Recurring agent work' },
      { href: '/codex/computer-use', label: 'Computer use', tier: 'C', product: 'codex', status: 'live', subtitle: 'Browser and desktop QA' },
    ],
  },
  {
    product: 'codex',
    tier: 'ref',
    title: 'Codex Reference',
    kicker: 'Codex - always handy',
    routes: [
      { href: '/codex/cost-plans', label: 'Cost and plans', tier: 'ref', product: 'codex', status: 'live', subtitle: 'Access and limits', keywords: 'costs pricing usage billing' },
      { href: '/codex/tips-mistakes', label: 'Tips and mistakes', tier: 'ref', product: 'codex', status: 'live', subtitle: 'Stop and recover', keywords: 'persistent goal' },
      { href: '/codex/demo', label: 'Live demo', tier: 'ref', product: 'codex', status: 'live', subtitle: 'Codex session script' },
    ],
  },
  {
    product: 'shared',
    tier: 'ref',
    title: 'Reference',
    kicker: 'Always handy',
    routes: [
      { href: '/tips-mistakes', label: 'Claude tips', tier: 'ref', product: 'claude', status: 'live', subtitle: 'Common Claude pitfalls', keywords: 'recover stop undo' },
      { href: '/demo', label: 'Claude Code + Codex demo', tier: 'ref', product: 'shared', status: 'live', subtitle: '10 or 30 minutes' },
      { href: '/resources', label: 'Resources', tier: 'ref', product: 'shared', status: 'live', subtitle: 'Docs and release notes' },
    ],
  },
];

export const ALL_ROUTES: NavRoute[] = NAV_GROUPS.flatMap((g) => g.routes);

export function routeByHref(href: string): NavRoute | undefined {
  return ALL_ROUTES.find((r) => r.href === href);
}

export function tierLabel(tier: Tier): string {
  switch (tier) {
    case 'home':
      return 'Start';
    case 'A':
      return 'Day 1';
    case 'B':
      return 'Week 2';
    case 'C':
      return 'Power user';
    case 'ref':
      return 'Reference';
  }
}

export function productLabel(product: Product): string {
  switch (product) {
    case 'claude':
      return 'Claude Code';
    case 'codex':
      return 'Codex';
    case 'shared':
      return 'Shared';
  }
}

// Offer a switch only when there is a lesson about the equivalent topic.
const related = [
  ['/install', '/codex/install'],
  ['/permissions', '/codex/approvals-sandbox'],
  ['/first-session', '/codex/first-session'],
  ['/desktop-app', '/codex/app'],
  ['/terminal', '/codex/cli'],
  ['/claude-ide', '/codex/ide'],
  ['/claude-md', '/codex/agents-md'],
  ['/skills', '/codex/skills'],
  ['/mcp-servers', '/codex/mcp-connectors'],
  ['/git-integration', '/codex/git-github'],
  ['/worktrees', '/codex/worktrees'],
  ['/subagents', '/codex/subagents'],
  ['/automation', '/codex/automations'],
  ['/cost-plans', '/codex/cost-plans'],
  ['/tips-mistakes', '/codex/tips-mistakes'],
];

export function pairedLesson(path: string) {
  const pair = related.find((paths) => paths.includes(path));
  return pair ? routeByHref(pair[0] === path ? pair[1] : pair[0]) : undefined;
}
