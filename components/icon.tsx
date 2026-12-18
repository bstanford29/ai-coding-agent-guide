const shapes = {
  play: 'M7 4l12 8-12 8z',
  screen: 'M4 4h16a2 2 0 0 1 2 2v10H2V6a2 2 0 0 1 2-2ZM12 16v4m-5 0h10',
  windows: 'M3 4h8v7H3zM14 4h7v7h-7zM3 14h8v7H3zM14 14h7v7h-7z',
  folder: 'M3 5h7l2 3h9v12H3zM3 11h18',
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  exit: 'M6 18 18 6M7 6h11v11',
  down: 'm6 9 6 6 6-6',
  right: 'm9 6 6 6-6 6',
  up: 'M12 20V4m-6 6 6-6 6 6',
  search: 'M18 10.5A7.5 7.5 0 1 1 3 10.5a7.5 7.5 0 0 1 15 0ZM16 16l5 5',
  moon: 'M21 13.5A9 9 0 0 1 10.5 3 9 9 0 1 0 21 13.5ZM17 2v6m-3-3h6',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'M5 5l14 14M19 5 5 19',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  book: 'M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2Zm0 0v15',
  pages: 'M8 8h12v13H8zM15 5V3H3v13h2',
  flag: 'M5 22V3m0 1c4-5 9 4 15 0v10c-6 4-11-5-15 0',
  list: 'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  check: 'm4 12 5 5L20 6',
  circle: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-14 0 3 3 5-6',
  time: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2',
  eye: 'M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Zm15 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
  chat: 'M3 3h18v14H9l-6 5V3Zm5 6h8m-8 4h5',
  terminal: 'M3 5l7 7-7 7m10 0h8',
  file: 'M5 2h9l5 5v15H5zM14 2v6h5m-10 5h6m-6 4h6',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-10-1v6m0-10v.4',
  warning: 'M12 3 1.8 20h20.4L12 3Zm0 6v5m0 3v.1',
  flip: 'M3 7h17m-5-5 5 5-5 5m6 5H4m5 5-5-5 5-5',
  docs: 'M3 3h12v14H3zM8 21h12V7M6 7h6m-6 3h6m-6 3h3',
  slides: 'M2 3h20M4 3v13h16V3m-8 13v5m-5 1 5-4 5 4M8 12l3-3 2 2 3-4',
  table: 'M3 4h18v16H3zM3 9h18M3 14h18M9 9v11M15 9v11',
  mail: 'M2 5h20v14H2zM2 5l10 8L22 5',
} as const;

export type IconName = keyof typeof shapes;
export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={shapes[name]} />
    </svg>
  );
}
