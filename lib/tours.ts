import films from './desktop-tours.json';

export type Platform = 'mac' | 'windows';
export type App = 'claude' | 'codex';
export type Still =
  | 'poster'
  | 'folder'
  | 'launch'
  | 'product'
  | 'local'
  | 'permission'
  | 'prompt'
  | 'reply'
  | 'write'
  | 'brief';

export const platforms = { mac: 'Mac', windows: 'Windows' } as const;
export const desktop = {
  claude: { label: 'Claude Code', app: 'Claude', path: '/desktop-app', permission: 'Manual' },
  codex: { label: 'Codex', app: 'ChatGPT', path: '/codex/app', permission: 'Ask for approval' },
} as const;
export const chapterLabels = [
  'Make the folder',
  'Launch the app',
  'Choose the folder',
  'Check permissions',
  'Send the first prompt',
  'Read the reply',
  'Create the file',
  'Open the brief',
];
export function filmFor(tool: App, platform: Platform) {
  return films[`${tool}-${platform}`];
}
export function timeLabel(seconds: number) {
  const n = Math.floor(seconds);
  return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
}

// The single-file edition provides the same assets without a network connection.
export function tourAsset(tool: App, platform: Platform, file: string) {
  const url = '/tours/' + tool + '-' + platform + '/' + file;
  const local = globalThis as typeof globalThis & { guideAsset?: (path: string) => string };
  return local.guideAsset?.(url) ?? url;
}
