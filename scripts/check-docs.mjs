import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const requiredPaths = [
  'README.md',
  'CONTRIBUTING.md',
  'LICENSE.md',
  'docs/README.md',
  'docs/00-start-here/README.md',
  'docs/REFERENCE-BUILD-STATUS.md',
  'docs/DOCUMENTATION-STANDARDS.md',
  'images',
  '.github/ISSUE_TEMPLATE',
];
const errors = [];

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(entryPath) : [entryPath];
  });
}

function markdownSlug(heading) {
  return heading
    .replace(/<[^>]+>/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function anchorSet(markdown) {
  const anchors = new Set();
  const counts = new Map();
  for (const line of markdown.split('\n')) {
    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;
    const base = markdownSlug(match[2]);
    const count = counts.get(base) ?? 0;
    counts.set(base, count + 1);
    anchors.add(count === 0 ? base : `${base}-${count}`);
  }
  return anchors;
}

function stripCodeBlocks(markdown) {
  return markdown.replace(/(^|\n)[ \t]*```[\s\S]*?\n[ \t]*```/g, '');
}

function checkLink(sourceFile, target) {
  const trimmed = target.replace(/^<|>$/g, '');
  if (!trimmed || /^(?:https?:|mailto:|tel:|data:|#)/i.test(trimmed)) return;

  const [rawPath, rawAnchor] = trimmed.split('#', 2);
  const resolved = path.resolve(path.dirname(sourceFile), rawPath || '.');
  if (!resolved.startsWith(`${root}${path.sep}`) && resolved !== root) {
    errors.push(`${path.relative(root, sourceFile)} links outside the repository: ${target}`);
    return;
  }
  if (!fs.existsSync(resolved)) {
    errors.push(`${path.relative(root, sourceFile)} has a missing internal target: ${target}`);
    return;
  }
  if (!rawAnchor || !fs.statSync(resolved).isFile() || path.extname(resolved) !== '.md') return;

  const anchors = anchorSet(fs.readFileSync(resolved, 'utf8'));
  if (!anchors.has(rawAnchor)) {
    errors.push(`${path.relative(root, sourceFile)} has a missing anchor in ${rawPath}: #${rawAnchor}`);
  }
}

for (const requiredPath of requiredPaths) {
  if (!fs.existsSync(path.join(root, requiredPath))) {
    errors.push(`Missing required path: ${requiredPath}`);
  }
}

if (fs.existsSync(path.join(root, 'tas-hub-V1.0-docs'))) {
  errors.push('The retired tas-hub-V1.0-docs wrapper directory must not be restored.');
}

const files = walk(root).filter((file) => !file.includes(`${path.sep}.git${path.sep}`));
const markdownFiles = files.filter((file) => path.extname(file) === '.md');
for (const markdownFile of markdownFiles) {
  const content = fs.readFileSync(markdownFile, 'utf8');
  if (/tas-hub-V1\.0-docs|github\.com\/Greenpill9ja\/tas-hub-docs/.test(content)) {
    errors.push(`${path.relative(root, markdownFile)} references a retired repository name or URL.`);
  }

  const linkableContent = stripCodeBlocks(content);
  for (const match of linkableContent.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    checkLink(markdownFile, match[1]);
  }
}

for (const imageFile of files.filter((file) => /\.(?:png|jpe?g|webp|svg)$/i.test(file))) {
  const basename = path.basename(imageFile);
  if (basename !== basename.toLowerCase() || !/^[a-z0-9]+(?:-[a-z0-9]+)*\.(?:png|jpe?g|webp|svg)$/.test(basename)) {
    errors.push(`Image filename must be lowercase and hyphenated: ${path.relative(root, imageFile)}`);
  }
}

if (errors.length > 0) {
  console.error('docs-quality: failed');
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`docs-quality: passed (${markdownFiles.length} Markdown files checked)`);
}
