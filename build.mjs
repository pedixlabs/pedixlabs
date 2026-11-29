// PedixLabs site build. Zero dependencies: needs only Node 18+.
//
//   src/index.html        page shell with <!-- include: ... --> markers
//   src/partials, pages   HTML pieces pulled into the shell
//   src/styles/*.css      joined in file-name order into one stylesheet
//   src/scripts/*.js      joined in file-name order into one script (shared scope)
//   public/               copied as-is (favicon, images)
//
// Output goes to dist/, which is what Vercel serves.
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, cpSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const src = join(root, 'src');
const out = join(root, 'dist');
const read = (p) => readFileSync(p, 'utf8');
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 10);
const sorted = (dir, ext) => readdirSync(dir).filter((f) => f.endsWith(ext)).sort();

// 1. HTML: resolve includes (one level of nesting is enough, but this handles any depth)
function resolveIncludes(html, depth = 0) {
  if (depth > 10) throw new Error('Include depth exceeded: check for a loop');
  return html.replace(/<!-- include: ([\w./-]+) -->/g, (_, file) => {
    const p = join(src, file);
    if (!existsSync(p)) throw new Error(`Missing include: ${file}`);
    return resolveIncludes(read(p).replace(/\n$/, ''), depth + 1);
  });
}
let html = resolveIncludes(read(join(src, 'index.html')));

// 2. CSS: concatenate in order
const cssFiles = sorted(join(src, 'styles'), '.css');
const css = cssFiles.map((f) => read(join(src, 'styles', f)).trim()).join('\n');

// 3. JS: concatenate in order inside one block, so every file shares one scope
//    (the same as the original single <script>) without leaking globals.
const jsFiles = sorted(join(src, 'scripts'), '.js');
const js = '{\n' + jsFiles.map((f) => `// ${f}\n` + read(join(src, 'scripts', f)).trim()).join('\n\n') + '\n}\n';

// 4. Write dist with content-hashed asset names (safe for long-term caching)
rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, 'assets'), { recursive: true });
const cssName = `assets/site.${hash(css)}.css`;
const jsName = `assets/site.${hash(js)}.js`;
writeFileSync(join(out, cssName), css + '\n');
writeFileSync(join(out, jsName), js);

html = html
  .replace('<!-- build:css -->', `<link rel="stylesheet" href="/${cssName}">`)
  .replace('<!-- build:js -->', `<script src="/${jsName}"></script>`);
writeFileSync(join(out, 'index.html'), html);

// 5. Static files
if (existsSync(join(root, 'public'))) cpSync(join(root, 'public'), out, { recursive: true });

// 6. Optional single-file build (handy for sharing one HTML file): node build.mjs --single
if (process.argv.includes('--single')) {
  const single = html
    .replace(`<link rel="stylesheet" href="/${cssName}">`, `<style>\n${css}\n</style>`)
    .replace(`<script src="/${jsName}"></script>`, `<script>\n${js}</script>`);
  writeFileSync(join(out, 'pedixlabs-single.html'), single);
}

console.log(`Built dist/: ${cssFiles.length} CSS files, ${jsFiles.length} JS files -> ${cssName}, ${jsName}`);
