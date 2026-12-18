// Run after next build. Bundle the same components for file:// navigation
// and include the server-rendered text for readers with scripts turned off.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve, sep } from 'node:path';
import { build } from 'esbuild';

const output = resolve(process.argv[2] ?? 'out/guide.html');
const read = (path) => readFileSync(path, 'utf8');
const data = (file, type) => 'data:' + type + ';base64,' + readFileSync(file).toString('base64');
if (!existsSync('.next/server/app/index.html')) throw Error('Run npm run build before exporting the guide.');

const paths = readdirSync('app', { recursive: true })
  .map((file) => file.split(sep).join('/'))
  .filter((file) => /(^|\/)page\.tsx$/.test(file))
  .map((file) => '/' + file.replace(/\/?page\.tsx$/, ''))
  .sort();
const routePath = (route) => (route === '/' ? '' : route);
const serverPage = (route) => read('.next/server/app' + (route === '/' ? '/index' : route) + '.html');
const home = serverPage('/');
const title = home.match(/<title>[^<]*<\/title>/)?.[0];
const theme = home.match(/<script id="field-guide-theme">.*?<\/script>/)?.[0];
const styles = [...home.matchAll(/<link rel="stylesheet" href="\/_next\/([^"?]+)/g)];
if (!title || !theme || !styles.length)
  throw Error('Expected page metadata or styles missing. Check the production build.');

const css = styles
  .map(([, path]) => read('.next/' + path))
  .join('\n')
  .replace(/url\(["']?\/(art|type)\/([^)"']+)["']?\)/g, (_, folder, file) => {
    const type = folder === 'art' ? 'image/png' : 'font/woff2';
    return 'url("' + data('public/' + folder + '/' + file, type) + '")';
  });
if (/url\((?!["']?data:)/.test(css)) throw Error('Unbundled stylesheet asset.');

// Store each movie once. Decode it only after the reader presses Play.
// A local blob lets the native player seek and load caption tracks on file://.
const mime = { webp: 'image/webp', vtt: 'text/vtt', mp4: 'video/mp4' };
const media = {};
for (const file of readdirSync('public/tours', { recursive: true })) {
  const type = mime[file.split('.').pop()];
  if (type) media['/tours/' + file.split(sep).join('/')] = data('public/tours/' + file, type);
}
function localMedia(files) {
  return (path) => {
    const value = files[path];
    if (!value) throw Error('Missing guide media: ' + path);
    if (!value.startsWith('data:') || value.startsWith('data:image/')) return value;
    const bytes = atob(value.slice(value.indexOf(',') + 1));
    const buffer = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) buffer[i] = bytes.charCodeAt(i);
    const type = value.slice(5, value.indexOf(';'));
    files[path] = URL.createObjectURL(new Blob([buffer], { type }));
    return files[path];
  };
}
const mediaScript = 'globalThis.guideAsset=(' + localMedia.toString() + ')(' + JSON.stringify(media) + ');';

const adapter = resolve('scripts/offline.tsx');
const entry =
  paths.map((r, i) => 'import * as Page' + i + ' from "./app' + routePath(r) + '/page";').join('\n') +
  '\nimport { start } from "./scripts/offline";\nstart({' +
  paths.map((r, i) => JSON.stringify(r) + ':Page' + i).join(',') +
  '});';
const bundle = await build({
  stdin: { loader: 'tsx', resolveDir: process.cwd(), contents: entry },
  bundle: true,
  write: false,
  alias: { 'next/link': adapter, 'next/navigation': adapter },
  minify: true,
  jsx: 'automatic',
  target: 'es2020',
  define: { 'process.env.NODE_ENV': '"production"' },
});
const script = bundle.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');

// Give the fallback its own IDs so repeated headings work on the same page.
const chapters = paths.map((route) => {
  const main = serverPage(route).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  if (!main || /<(style|script|link)\b/i.test(main))
    throw Error('Unexpected static lesson markup at ' + route);
  const heading = main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1].replace(/<[^>]*>/g, '');
  if (!heading) throw Error('Missing title at ' + route);
  const content = main
    .replace(/<button\b[^>]*>[\s\S]*?<\/button>/g, (button) => {
      const photo = button.match(/<img\b[^>]*src="(\/tours\/[^"]+)"[^>]*>/);
      if (!photo) return button;
      if (!media[photo[1]]) throw Error('Missing video still: ' + photo[1]);
      return photo[0].replace(photo[1], media[photo[1]]);
    })
    .replaceAll('href="/', 'href="#/')
    .replaceAll(' id="', ' id="' + route + '#')
    .replaceAll(' aria-labelledby="', ' aria-labelledby="' + route + '#')
    .replaceAll(' aria-controls="', ' aria-controls="' + route + '#');
  return { route, heading, content };
});
const table = chapters
  .map(({ route, heading }) => '<li><a class="guide-link" href="#' + route + '">' + heading + '</a></li>')
  .join('');
const lessons = chapters
  .map(
    ({ route, content }) =>
      '<div id="' +
      route +
      '">' +
      content +
      '<p class="wrap"><a href="#library" class="guide-link">Back to all lessons</a></p></div>'
  )
  .join('\n');
const fallback =
  '<style>button,.chapter-side,.crumbs,.home-body [aria-haspopup]{display:none!important}.reading{display:block}.reading,.chapter-inner{max-width:760px}.reading{padding-bottom:24px}#library{padding:24px 0}#library ol{padding-top:12px;columns:240px 3}#library li{margin:8px 0;break-inside:avoid}.plain>div+div{margin-top:44px}</style>' +
  '<main class="plain"><p class="wrap">Enable JavaScript to play videos. You can also follow the pictures below.</p><details class="wrap" id="library"><summary>All ' +
  paths.length +
  ' pages</summary><ol>' +
  table +
  '</ol></details>' +
  lessons +
  '</main>';
const notices = ['react', 'react-dom', 'scheduler']
  .map((name) => 'node_modules/' + name + '/LICENSE')
  .concat(readdirSync('public/type').map((f) => 'public/type/' + f + '/OFL.txt'))
  .map((path) => path + '\n' + read(path))
  .join('\n\n')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;');
const html =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
  title +
  theme +
  '<link rel="icon" href="' +
  data('app/favicon.ico', 'image/x-icon') +
  '"><style>' +
  css +
  '</style></head><body>' +
  '<div id="guide"></div><noscript>' +
  fallback +
  '</noscript><template id="licenses"><pre>' +
  notices +
  '</pre></template>' +
  '<script>' +
  mediaScript +
  script +
  '</script></body></html>';
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, html);
console.log(
  'Exported ' +
    paths.length +
    ' pages to ' +
    output +
    ' (' +
    Math.ceil(Buffer.byteLength(html) / 1024) +
    ' KiB).'
);
