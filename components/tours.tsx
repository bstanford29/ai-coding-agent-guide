'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  chapterLabels,
  desktop,
  filmFor,
  platforms,
  timeLabel,
  tourAsset,
  type App,
  type Platform,
  type Still,
} from '@/lib/tours';
import { Icon } from './icon';

type Selection = { tool: App; platform: Platform; chapter: number };
type TourControls = {
  os: Platform;
  app: App;
  chooseApp: (app: App) => void;
  choose: (os: Platform) => void;
  play: (selection: Selection) => void;
};
const Tours = createContext<TourControls | null>(null);
const storageKey = 'field-guide-platform';
const apps: App[] = ['claude', 'codex'];
const systems: Platform[] = ['mac', 'windows'];
export const useTours = () => {
  const value = useContext(Tours);
  if (!value) throw Error('Missing TourProvider');
  return value;
};
function remember(os: Platform) {
  try {
    localStorage.setItem(storageKey, os);
  } catch {
    /* Tabs with storage disabled can still switch. */
  }
}

export function TourProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [preferred, setPreferred] = useState<Platform>('mac');
  const [app, chooseApp] = useState<App>('claude');
  const [selected, setSelected] = useState<Selection | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const os = path === '/windows' ? 'windows' : path === '/mac' ? 'mac' : preferred;

  function choose(platform: Platform) {
    setPreferred(platform);
    remember(platform);
  }
  useEffect(() => {
    // Visiting a platform chapter carries that choice into the product lessons.
    const fixed = path === '/windows' ? 'windows' : path === '/mac' ? 'mac' : null;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(storageKey);
    } catch {
      /* Private browsing. */
    }
    const fallback = navigator.userAgent.includes('Windows') ? 'windows' : 'mac';
    const platform = fixed ?? (stored === 'windows' || stored === 'mac' ? stored : fallback);
    if (fixed) remember(fixed);
    const frame = requestAnimationFrame(() => setPreferred(platform));
    return () => cancelAnimationFrame(frame);
  }, [path]);

  useEffect(() => {
    const el = dialog.current;
    return () => {
      if (el?.open) el.close();
    };
  }, [path]);

  function play(next: Selection) {
    // Stay inside the original gesture so mobile browsers allow sound.
    flushSync(() => {
      chooseApp(next.tool);
      setSelected(next);
    });
    dialog.current?.showModal();
    const element = dialog.current?.querySelector('video');
    if (element)
      void element.play().catch(() => {
        /* Native play stays available. */
      });
  }

  return (
    <Tours.Provider value={{ os, choose, app, chooseApp, play }}>
      {children}
      <dialog
        className="cinema"
        ref={dialog}
        aria-labelledby="tour-title"
        onClose={(e) => {
          e.currentTarget.querySelector('video')?.pause();
          setSelected(null);
        }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
      >
        {selected && <Player {...selected} close={() => dialog.current?.close()} />}
      </dialog>
    </Tours.Provider>
  );
}

function Player({
  tool,
  platform,
  chapter,
  close,
}: Selection & {
  close: () => void;
}) {
  const video = useRef<HTMLVideoElement>(null);
  const path = usePathname();
  const exercise = path === '/mac' || path === '/windows' ? path : '/day-1-wins';
  const film = filmFor(tool, platform);
  const [active, setActive] = useState(chapter);
  const [error, setError] = useState(false);
  const transcript = useRef<HTMLDetailsElement>(null);
  const name = desktop[tool].label + ' on ' + platforms[platform];
  const filename = `${tool}-${platform}.mp4`;
  const url = tourAsset(tool, platform, filename);

  const promptId = active > 5 ? 'file' : 'draft';

  function openPrompt() {
    close();
    if (exercise !== path) return;
    // Same-page navigation can update the hash without firing hashchange.
    const target = document.getElementById(promptId);
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.querySelector<HTMLButtonElement>('.sample button')?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start' });
  }

  function seek(index: number) {
    const el = video.current;
    if (!el) return;
    el.currentTime = film.lines[index].start;
    setActive(index);
    void el.play().catch(() => {});
  }
  return (
    <div data-tool={tool} className="cinema-content">
      <div className="cinema-bar">
        <h2 id="tour-title">{name}</h2>
        <button type="button" aria-label="Close video" className="icon-btn" onClick={close}>
          <Icon name="close" size={22} />
        </button>
      </div>
      <video
        ref={video}
        src={url}
        width={1280}
        height={720}
        controls
        playsInline
        aria-label={name + ' walkthrough'}
        onLoadedMetadata={(e) => {
          if (chapter) e.currentTarget.currentTime = film.lines[chapter].start;
        }}
        onTimeUpdate={(e) => {
          const now = e.currentTarget.currentTime;
          // A seek can land a fraction of a frame before its chapter in WebKit.
          const next = film.lines.findIndex((l) => l.start > now + 1 / 30);
          setActive(next < 0 ? film.lines.length - 1 : Math.max(0, next - 1));
        }}
        onError={() => {
          setError(true);
          if (transcript.current) transcript.current.open = true;
        }}
      >
        <track kind="captions" srcLang="en" label="English" src={tourAsset(tool, platform, 'captions.vtt')} />
        Use the transcript below to follow the lesson.
      </video>
      <div className="cinema-notes">
        {error && (
          <p role="alert">
            This browser couldn’t play the video. Read the steps below or download the video.
          </p>
        )}
        <div className="cinema-links">
          <span>Illustrated demo · AI narration</span>
          <Link href={exercise + '#' + promptId} onClick={openPrompt}>
            Open prompt {active > 5 ? 2 : 1} <Icon name="arrow" size={16} />
          </Link>
          <a href={url} download={filename}>
            <Icon name="download" size={16} /> Save video
          </a>
        </div>
        <details ref={transcript}>
          <summary>Chapters &amp; transcript</summary>
          {film.lines.map((line, i) => (
            <div key={line.start} className="chapter-cue">
              <button
                type="button"
                onClick={() => seek(i)}
                disabled={error}
                aria-current={active === i ? 'step' : undefined}
              >
                <span>{timeLabel(line.start)}</span>
                {chapterLabels[i]}
              </button>
              <p>{line.text}</p>
            </div>
          ))}
        </details>
      </div>
    </div>
  );
}

export function SystemPicker() {
  const { os, choose } = useTours();
  return (
    <div className="os-picker" role="group" aria-label="Choose your computer">
      {systems.map((system) => (
        <button type="button" key={system} aria-pressed={system === os} onClick={() => choose(system)}>
          <Icon name={system === 'mac' ? 'screen' : 'windows'} size={17} />
          {platforms[system]}
        </button>
      ))}
    </div>
  );
}

function StillImage({ tool, os, scene, alt }: { tool: App; os: Platform; scene: Still; alt: string }) {
  // Both editions share the same optimized WebP, including when opened directly from disk.
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={tourAsset(tool, os, scene + '.webp')}
      loading="lazy"
      decoding="async"
      width="1120"
      height="630"
      alt={alt}
    />
  );
}

function Play({
  tool,
  chapter = 0,
  children,
  className = '',
  label,
}: {
  tool: App;
  chapter?: number;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const { os, play } = useTours();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      aria-label={label}
      onClick={(e) => {
        e.currentTarget.focus({ preventScroll: true });
        play({ tool, platform: os, chapter });
      }}
    >
      {children}
    </button>
  );
}

export function Cover({ tool }: { tool: App }) {
  const { os } = useTours();
  const { label } = desktop[tool];
  const duration = timeLabel(Math.round(filmFor(tool, os).duration));
  return (
    <Play
      tool={tool}
      className="tour-cover"
      label={'Play ' + label + ' on ' + platforms[os] + ', ' + duration}
    >
      <StillImage tool={tool} os={os} scene="poster" alt="" />
      <span className="tour-play">
        <Icon name="play" size={27} />
      </span>
      <span className="tour-length">{duration}</span>
    </Play>
  );
}

export function TourShelf({ home = false, lesson = false }: { home?: boolean; lesson?: boolean }) {
  return (
    <div className="tour-shelf">
      {(home || lesson) && (
        <div className="shelf-head">
          {home ? <h2 id="tour-heading">Watch the desktop apps</h2> : <span>Watch a walkthrough</span>}
          <SystemPicker />
        </div>
      )}
      <div className="tour-pair">
        {apps.map((tool) => (
          <div className="tour-option" key={tool} data-tool={tool}>
            <Cover tool={tool} />
            <div className="option-label">
              <h3>
                <span aria-hidden="true" className={'nav-pixel ' + tool} />
                {desktop[tool].label}
              </h3>
              <Link href={desktop[tool].path}>
                See steps <Icon name="right" size={15} />
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="tour-foot">
        <span>Recreated screens · Narration and captions</span>
        {(home || lesson) && (
          <div className="setup-links">
            {systems.map((system) => (
              <Link key={system} className="text-action" href={'/' + system}>
                {platforms[system]} setup <Icon name="arrow" size={16} />
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const cues = {
  folder: 0,
  launch: 1,
  product: 2,
  local: 2,
  permission: 3,
  prompt: 4,
  reply: 5,
  write: 6,
  brief: 7,
} as const;
type Detail = keyof typeof cues;
export function CloseUp({
  tool,
  scene,
  title,
  children,
}: {
  tool: App;
  scene: Detail;
  title: string;
  children: ReactNode;
}) {
  const { os } = useTours();
  const index = cues[scene];
  return (
    <figure className="close-up" data-tool={tool}>
      <Play
        tool={tool}
        chapter={index}
        label={
          'Watch ' + desktop[tool].label + ' on ' + platforms[os] + ' from “' + chapterLabels[index] + '”'
        }
      >
        <StillImage tool={tool} os={os} scene={scene} alt={title} />
        <span className="still-cue">
          <Icon name="play" size={15} />
          {timeLabel(filmFor(tool, os).lines[index].start)}
        </span>
      </Play>
      <figcaption>
        <strong>{title}</strong>
        <span>{children}</span>
      </figcaption>
    </figure>
  );
}

// Carry the last movie into the exercise. Readers can change tools at any step.
export function PracticeFrame({
  scene,
  title,
  children,
}: {
  scene: 'reply' | 'write' | 'brief';
  title: string;
  children: ReactNode;
}) {
  const { app, chooseApp } = useTours();
  const other = app === 'claude' ? 'codex' : 'claude';
  return (
    <CloseUp tool={app} scene={scene} title={title}>
      {children}
      <button
        type="button"
        className="swap-example"
        onClick={() => chooseApp(other)}
        aria-label={'Showing ' + desktop[app].label + '. Show ' + desktop[other].label + ' examples'}
      >
        <Icon name="flip" size={15} /> Show {desktop[other].label}
      </button>
    </CloseUp>
  );
}

export function AppOpening({ tool }: { tool: App }) {
  const { os } = useTours();
  const { app } = desktop[tool];
  return (
    <div className="opening">
      <SystemPicker />
      <CloseUp tool={tool} scene="launch" title={'Open ' + app + ' on ' + platforms[os]}>
        {os === 'mac' ? (
          <>
            Press <kbd>⌘ Space</kbd> for Spotlight. Type {app} and press Return.
          </>
        ) : (
          <>
            Open <b>Start</b>, type {app} and choose the desktop app.
          </>
        )}{' '}
        <Link className="guide-link" href={'/' + os}>
          {platforms[os]} setup
        </Link>
      </CloseUp>
    </div>
  );
}

export function DesktopFilm({ tool }: { tool: App }) {
  const { os } = useTours();
  return (
    <>
      <div className="shelf-head film-head">
        <span>Watch on {platforms[os]}</span>
        <SystemPicker />
      </div>
      <Cover tool={tool} />
      <div className="tour-foot">
        <span>Recreated screens · Controls can vary by version.</span>
        <Link className="text-action" href={'/' + os}>
          {platforms[os]} setup <Icon name="arrow" size={16} />
        </Link>
      </div>
    </>
  );
}
