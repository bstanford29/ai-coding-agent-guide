// Small, two-tone illustrations from the field guide. The words beside them
// carry the meaning, including when the guide is printed without backgrounds.
const ink = '#1b3655';
const blue = '#6baff8';
const gold = '#ffc66b';
const orange = '#ff9369';
const mint = '#79d5b2';
const snow = '#fffef8';

const pictures = {
  folder: (
    <>
      <path fill={gold} d="M9 53V14h22l6 6h30v33Z" />
      <path fill={snow} d="M14 42V25h47v17z" />
      <path fill={blue} d="m9 53 7-23h58l-7 23z" />
      <path stroke="#d9eeff" d="M20 35h46" />
      <path d="M20 45h11" />
    </>
  ),
  note: (
    <>
      <path fill={gold} d="M13 13h41v42H13z" transform="rotate(-9 35 34)" />
      <path fill={snow} d="M22 7h27l11 11v37H22z" />
      <path fill={blue} d="M49 7v11h11z" />
      <path stroke={orange} strokeWidth="4" d="M29 20h10" />
      <path d="M29 28h22M29 35h22M29 42h14" />
    </>
  ),
  proof: (
    <>
      <path fill={snow} d="M15 10h37v42H15z" />
      <path stroke={blue} strokeWidth="4" d="M22 19h21" />
      <path d="M22 27h17M22 34h13M22 41h8" />
      <path stroke={ink} strokeWidth="9" d="m56 43 11 10" />
      <path stroke={orange} strokeWidth="4" d="m56 43 11 10" />
      <circle fill="#c0ecff" cx="47" cy="33" r="14" />
      <path d="m40 33 5 5 9-10" />
    </>
  ),
  link: (
    <>
      <path fill={blue} d="M8 13h32v38H8z" />
      <path fill={snow} d="M15 7h32v38H15z" />
      <path d="M22 16h18M22 23h9M22 30h7" />
      <path strokeWidth="10" d="M39 37h26" />
      <path stroke={mint} strokeWidth="5" d="M39 37h26" />
      <path fill={gold} d="M40 28v18h-4a9 9 0 0 1 0-18zM63 28v18h4a9 9 0 0 0 0-18z" />
    </>
  ),
  chat: (
    <>
      <path fill={orange} d="M23 27h46v23H57v7l-10-7H23z" />
      <path fill={snow} d="M9 10h48v28H36L23 47v-9H9z" />
      {[21, 33, 45].map((x) => (
        <circle key={x} cx={x} cy="24" r="2.7" fill={blue} />
      ))}
    </>
  ),
  date: (
    <>
      <rect x="13" y="12" width="54" height="42" rx="5" fill={snow} />
      <path fill={orange} d="M13 24v-7a5 5 0 0 1 5-5h44a5 5 0 0 1 5 5v7z" />
      <path strokeWidth="4" d="M26 8v8M54 8v8" />
      <path d="M22 33h4m7 0h4m7 0h4m7 0h4M22 43h4m7 0h4m18 0h4" />
      <circle cx="46" cy="43" r="5" fill={gold} />
    </>
  ),
  person: (
    <>
      <path fill={blue} d="M13 54c0-14 3-22 20-22s20 8 20 22Z" />
      <circle cx="33" cy="22" r="13" fill={gold} />
      <path fill={ink} d="M20 24c-2-21 27-22 27-2l-10-6-8 5-9 1z" />
      <path d="M26 44v10" />
      <circle fill={mint} cx="56" cy="41" r="13" />
      <path d="m50 41 4 4 8-9" />
    </>
  ),
  cloud: (
    <>
      <path fill="#bde4ff" d="M21 49A13 13 0 0 1 19 23 19 19 0 0 1 56 21 14 14 0 0 1 60 49Z" />
      <path fill={snow} d="M28 26h25v29H28z" />
      <path stroke={orange} strokeWidth="4" d="M35 34h10" />
      <path d="M35 42h11m-11 6h5" />
    </>
  ),
  screen: (
    <>
      <path fill={snow} d="M35 45h10l3 9H32Z" />
      <rect x="8" y="9" width="64" height="37" rx="4" fill="#c2e3ff" />
      <rect x="16" y="16" width="48" height="22" rx="2" fill={snow} />
      <path d="M16 23h48M26 24v14M25 54h30" />
      <path fill={gold} d="M45 28v20l5-4 4 7 6-3-4-7 7-1z" />
    </>
  ),
  terminal: (
    <>
      <rect x="8" y="10" width="64" height="43" rx="5" fill={ink} />
      <path fill={snow} d="M8 21v-6a5 5 0 0 1 5-5h54a5 5 0 0 1 5 5v6z" />
      <path stroke={orange} strokeWidth="3.5" d="M16 16h1" />
      <path stroke={mint} strokeWidth="3.5" d="M24 16h1M19 30l7 6-7 6" />
      <path stroke={snow} strokeWidth="3.5" d="M34 42h13" />
    </>
  ),
  receipt: (
    <>
      <path fill={snow} d="M16 10h37v45l-6-4-6 4-6-4-6 4-6-4-7 4z" />
      <path d="M23 19h22M23 26h12m-12 8h7M22 43h10" />
      <circle cx="54" cy="40" r="15" fill={gold} />
      <path d="M59 34h-8a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6h-8m5-15v18" />
    </>
  ),
  check: (
    <>
      <rect x="17" y="10" width="43" height="45" fill={gold} rx="4" />
      <path fill={snow} d="M23 17h31v32H23z" />
      <rect x="29" y="6" width="19" height="11" fill={blue} rx="2" />
      <path d="m29 27 3 3 5-6m-8 15 3 3 5-6M42 28h6M42 40h6" />
    </>
  ),
  alert: (
    <>
      <path fill={gold} d="m32 9 16 0 14 14v16L48 53H32L18 39V23z" />
      <path strokeWidth="5" d="M40 20v13m0 8v1" />
      <path d="M10 11l5 5M6 25h4M71 11l-5 5M74 25h-4" />
    </>
  ),
  time: (
    <>
      <path d="M40 14V7m-6 0h12M58 20l5-5" />
      <circle fill={orange} cx="40" cy="34" r="22" />
      <circle fill={snow} cx="40" cy="34" r="16" />
      <path d="M40 23v11l7 5" />
      <circle fill={blue} cx="40" cy="34" r="2" />
    </>
  ),
};
export type Spot = keyof typeof pictures;
export function SpotArt({ name }: { name: Spot }) {
  return (
    <svg
      className="spot"
      viewBox="0 0 80 64"
      fill="none"
      stroke={ink}
      strokeWidth={2.4}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse cx={40} cy={56} rx={27} ry={3.4} fill="currentColor" opacity=".12" stroke="none" />
      <g>{pictures[name]}</g>
    </svg>
  );
}
