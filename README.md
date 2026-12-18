# Claude Code & Codex | Agent Field Guide

A practical guide for someone who just got access. The first lesson uses five fictional meeting notes to make a one-page brief. Readers can check the sources, try one of five other tasks, or go straight to a tool-specific lesson.

Watch the [Mac walkthroughs](https://claude-code-guide-pied.vercel.app/mac) or [Windows walkthroughs](https://claude-code-guide-pied.vercel.app/windows). Each lesson shows Claude Code and Codex. The homepage remembers the selected platform on this device.

## Run the site locally

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). Use `/`, Command-K or Control-K to search. Escape clears a search before it closes the library.

## Build a single file

```sh
npm run build
npm run guide:html
```

Open `out/guide.html` directly in a browser. The file is about 40 MB. It includes every page, font, desktop picture, video and caption track. It needs no server. The player opens a movie only after the reader asks for it. The links to vendor documentation need internet access. With scripts disabled, readers get a table of contents, stills and all lessons in one scroll.

Run the build again after editing. The exporter reads the production CSS and static pages. It bundles the same page components for interactive use. To choose a different output path, run `npm run guide:html -- /path/to/guide.html`.

## Check a change

Run `npm run lint` and `npm run build`. Start the production server with `npm start`, then run `npm run check:routes` in another terminal. Pass a different base URL with `npm run check:routes -- http://localhost:3001`.

Check the local site and the exported file at desktop and phone widths. Try both themes. Preview the brief and select line 5. Search for permissions, switch products and compare the examples. Close the library and reopen it immediately with the keyboard. Pressing Enter on a result should leave only the lesson open.

## Updating walkthroughs

1. Check the linked product guides for the current on-screen controls. Compare the movies with both prompts and the expected result in the first lesson. Use only fictional data.
2. The four folders under [public/tours](public/tours) contain progressive H.264/AAC movies, English WebVTT captions and WebP images. Keep all three in sync. Each narrated illustration starts in Finder or File Explorer and ends with the open brief.
3. Update [chapter starts and transcripts](lib/desktop-tours.json) in seconds. The player and lesson stills use the same chapter order. Preserve the names used in [the media helper](lib/tours.ts).
4. Test the site and standalone file. Change computers in the picker. Open both products, turn on captions, jump from a still, seek in the transcript, download a movie and press Escape. Check a narrow screen and a fresh browser with the network disabled for the local file.

## Keep lessons in sync

- Keep shared exercise text and the downloadable `AGENTS.md` example in [lib/practice.ts](lib/practice.ts).
- Keep source URLs in [lib/docs.ts](lib/docs.ts). Refresh a page’s review date only after checking the sources.
- Keep page labels, topic pairs and search terms in [lib/nav.ts](lib/nav.ts). The original `/claude-md` URL now teaches how Claude Code reads the shared `AGENTS.md`.
- For a new route, update navigation and [the route list](scripts/check-routes.mjs). Use the shared lesson layout and a heading for each top-level section.
- See [the design notes](design.md) for illustrations, typography and small-screen behavior.

The intended public project name on Vercel is `ai-coding-agent-guide`. Building the guide is local.
