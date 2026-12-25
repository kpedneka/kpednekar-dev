// "assets": are the files in /assets named so the site can find them?
// "dist": is the built site safe to upload?
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const LIMIT = 25 * 1024 * 1024; // Cloudflare's limit for one static file
const problems = [];
const tooBig = (path) => statSync(path).size > LIMIT;

if (process.argv[2] === 'assets') {
  const projects = readdirSync('src/content/projects').filter((f) => f.endsWith('.md')).map((f) => basename(f, '.md'));
  const interests = JSON.parse(readFileSync('src/data/interests.json', 'utf8')).map((i) => i.id);
  const have = new Set();
  for (const file of readdirSync('assets')) {
    if (file.startsWith('.') || file === 'README.md') continue;
    const ext = extname(file);
    const id = basename(file, ext);
    const image = ['.jpg', '.jpeg', '.png', '.webp'].includes(ext);
    if (/^\.hei[cf]$/i.test(ext)) problems.push(`${file}: iPhone HEIC photos don't work in browsers. Export it as a JPG.`);
    else if (/^\.mov$/i.test(ext)) problems.push(`${file}: export the video as an MP4.`);
    else if (!(image && [...projects, ...interests].includes(id)) && !(ext === '.mp4' && projects.includes(id)))
      problems.push(`${file}: the site doesn't recognize this name. See assets/README.md (names are lowercase).`);
    else if (ext === '.mp4' && tooBig(join('assets', file))) problems.push(`${file}: over 25 MB. Compress it, or host it in R2.`);
    else have.add(id);
  }
  const waiting = [...projects, ...interests].filter((id) => !have.has(id));
  if (waiting.length) console.log(`Still missing, so left off the site: ${waiting.join(', ')}`);
} else {
  for (const file of readdirSync('dist', { recursive: true })) {
    const path = join('dist', file);
    if (statSync(path).isFile() && tooBig(path)) problems.push(`${file} is over 25 MB.`);
  }
  if (readFileSync('dist/index.html', 'utf8').includes('class="missing')) problems.push('The page still shows placeholders.');
}

if (problems.length) {
  console.error(problems.map((p) => `Problem: ${p}`).join('\n'));
  process.exit(1);
}
