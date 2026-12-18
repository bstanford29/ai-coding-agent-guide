import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        width: '100%',
        padding: '70px 82px',
        background: '#0a0d0e',
        color: '#f7fafa',
      }}
    >
      <div style={{ display: 'flex', fontSize: 27, color: '#99e5df', letterSpacing: 3 }}>
        AI CODING AGENT GUIDE
      </div>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          fontSize: 80,
          letterSpacing: -3,
          lineHeight: 1.12,
          fontWeight: 700,
        }}
      >
        <span>Your first 10 minutes with</span>
        <span style={{ color: '#75d6d6' }}>Claude Code or Codex</span>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 28,
          color: '#c3cccc',
          paddingTop: 30,
          borderTop: '2px solid #354243',
        }}
      >
        <span>Five notes. One brief. A way to check it.</span>
        <span>Brandon Stanford</span>
      </div>
    </div>,
    { width: 1200, height: 630 }
  );
}
