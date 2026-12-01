import { createHash } from 'node:crypto';
import { closeSync, existsSync, lstatSync, mkdirSync, mkdtempSync, openSync, readFileSync, readdirSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { brotliCompressSync } from 'node:zlib';
import { afterEach, describe, expect, it } from 'vitest';

const require = createRequire(import.meta.url);
const script = require.resolve('../scripts/assemble-v2-preview.cjs');
const { assemblePreview } = require(script);
const temporary: string[] = [];
const sha256 = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex');
type Entry = { file: string; source: string; size: number; sha256: string };
type Manifest = {
  version: number; sourceCommit: string; sourceTree: string;
  bundle: { file: string; size: number; sha256: string; decodedBytes: number; decodedSha256: string;
    parts: { file: string; size: number; sha256: string }[] };
  files: Entry[];
};
afterEach(() => temporary.splice(0).forEach(directory => rmSync(directory, { recursive: true, force: true })));

function directory() {
  const root = mkdtempSync(path.join(tmpdir(), 'jj-preview-assembly-'));
  temporary.push(root);
  return root;
}

function fixture() {
  const root = directory();
  const output = path.join(root, 'public');
  const decoded = Buffer.from('/* reviewed compiled JavaScript */\nconsole.log("original");\n'.repeat(50));
  const encoded = brotliCompressSync(decoded);
  const split = Math.floor(encoded.length / 2);
  const bundlePath = '_expo/static/js/web/original.js';
  const originalConfig = Buffer.from('{"headers":[{"source":"/(.*)","headers":[]}]}\n');
  const sources = new Map([
    ['index.html', Buffer.from('<script src="/' + bundlePath + '"></script>\n')],
    ['assets/logo.bin', Buffer.from([0, 1, 2, 128, 254, 255])],
    ['__jj_deployment_parts/original-vercel.json', originalConfig],
  ]);
  const parts = [encoded.subarray(0, split), encoded.subarray(split)].map((bytes, index) => {
    const file = '__jj_deployment_parts/part-' + index + '.brpart';
    sources.set(file, bytes);
    return { file, size: bytes.length, sha256: sha256(bytes) };
  });
  for (const [file, bytes] of sources) {
    mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    writeFileSync(path.join(root, file), bytes);
  }
  // Deployment infrastructure must never replace or become a published resource.
  writeFileSync(path.join(root, 'vercel.json'), '{"outputDirectory":"public","buildCommand":"node assemble-v2-preview.cjs"}\n');
  writeFileSync(path.join(root, 'assemble-v2-preview.cjs'), '// deployment-only helper\n');
  const manifest: Manifest = {
    version: 1, sourceCommit: 'a'.repeat(40), sourceTree: 'b'.repeat(40),
    bundle: { file: bundlePath, size: encoded.length, sha256: sha256(encoded), decodedBytes: decoded.length,
      decodedSha256: sha256(decoded), parts },
    files: [
      { file: bundlePath, source: bundlePath, size: encoded.length, sha256: sha256(encoded) },
      ...[...sources].filter(([file]) => !file.endsWith('.brpart')).map(([source, bytes]) => ({
        file: source.endsWith('original-vercel.json') ? 'vercel.json' : source,
        source, size: bytes.length, sha256: sha256(bytes),
      })),
    ],
  };
  const save = () => writeFileSync(path.join(root, 'assembly-manifest.json'), JSON.stringify(manifest));
  save();
  return { root, output, manifest, sources, encoded, decoded, originalConfig, save };
}

function assertRejected(f: ReturnType<typeof fixture>, message?: RegExp) {
  expect(() => assemblePreview(f.root)).toThrow(message);
  expect(existsSync(f.output)).toBe(false);
}

function publishedFiles(root: string, prefix = ''): string[] {
  return readdirSync(path.join(root, prefix), { withFileTypes: true }).flatMap(entry => {
    const name = prefix ? prefix + '/' + entry.name : entry.name;
    return entry.isDirectory() ? publishedFiles(root, name) : [name];
  }).sort();
}

describe('deployment-only exact-byte preview assembly', () => {
  it('restores every reviewed byte and publishes only the manifest allowlist', () => {
    const f = fixture();
    const result = assemblePreview(f.root, f.output);
    expect(result).toEqual({ files: 4, bytes: f.manifest.files.reduce((sum, file) => sum + file.size, 0),
      bundleEncodedSha256: sha256(f.encoded), bundleDecodedSha256: sha256(f.decoded),
      sourceCommit: f.manifest.sourceCommit, sourceTree: f.manifest.sourceTree });
    expect(publishedFiles(f.output)).toEqual(f.manifest.files.map(file => file.file).sort());
    for (const file of f.manifest.files) {
      const actual = readFileSync(path.join(f.output, file.file));
      expect(actual).toEqual(file.file === f.manifest.bundle.file ? f.encoded : f.sources.get(file.source));
      expect(sha256(actual)).toBe(file.sha256);
    }
    expect(readFileSync(path.join(f.output, 'vercel.json'))).toEqual(f.originalConfig);
    expect(readFileSync(path.join(f.output, 'vercel.json'))).not.toEqual(readFileSync(path.join(f.root, 'vercel.json')));
  });

  it('prints only a JSON summary through the standalone CLI', () => {
    const f = fixture();
    const stdout = path.join(f.root, 'stdout.txt');
    const stderr = path.join(f.root, 'stderr.txt');
    const descriptors = [openSync(stdout, 'wx'), openSync(stderr, 'wx')];
    try {
      const result = spawnSync(process.execPath, [script, f.root], { stdio: ['ignore', ...descriptors] });
      expect(result.status).toBe(0);
    } finally { descriptors.forEach(descriptor => closeSync(descriptor)); }
    expect(readFileSync(stderr, 'utf8')).toBe('');
    const summary = readFileSync(stdout, 'utf8');
    expect(JSON.parse(summary)).toMatchObject({ files: 4, bundleEncodedSha256: sha256(f.encoded) });
    expect(summary.trim().split('\n')).toHaveLength(1);
  });

  it.each(['altered', 'missing', 'extra', 'truncated', 'reordered'])('rejects %s bundle parts before creating output', kind => {
    const f = fixture();
    const first = path.join(f.root, f.manifest.bundle.parts[0].file);
    if (kind === 'altered') {
      const altered = Buffer.from(readFileSync(first)); altered[0] ^= 1; writeFileSync(first, altered);
    } else if (kind === 'missing') rmSync(first);
    else if (kind === 'extra') writeFileSync(path.join(f.root, '__jj_deployment_parts/part-2.brpart'), Buffer.from('extra'));
    else if (kind === 'truncated') writeFileSync(first, readFileSync(first).subarray(1));
    else f.manifest.bundle.parts.reverse();
    f.save();
    assertRejected(f);
  });

  it.each(['encoded hash', 'decoded hash', 'decoded too short', 'decoded too long', 'invalid Brotli'])('rejects an incorrect %s before creating output', kind => {
    const f = fixture();
    if (kind === 'encoded hash') {
      f.manifest.bundle.sha256 = '0'.repeat(64); f.manifest.files[0].sha256 = '0'.repeat(64);
    } else if (kind === 'decoded hash') f.manifest.bundle.decodedSha256 = '0'.repeat(64);
    else if (kind === 'decoded too short') f.manifest.bundle.decodedBytes -= 1;
    else if (kind === 'decoded too long') f.manifest.bundle.decodedBytes += 1;
    else {
      const invalid = Buffer.from('not a Brotli stream');
      f.manifest.bundle.parts = [{ file: '__jj_deployment_parts/part-0.brpart', size: invalid.length, sha256: sha256(invalid) }];
      writeFileSync(path.join(f.root, f.manifest.bundle.parts[0].file), invalid);
      rmSync(path.join(f.root, '__jj_deployment_parts/part-1.brpart'));
      f.manifest.bundle.size = invalid.length; f.manifest.bundle.sha256 = sha256(invalid);
      f.manifest.files[0].size = invalid.length; f.manifest.files[0].sha256 = sha256(invalid);
    }
    f.save();
    assertRejected(f);
  });

  it('rejects an altered final asset before writing even the verified bundle', () => {
    const f = fixture();
    writeFileSync(path.join(f.root, 'assets/logo.bin'), Buffer.from([1, 1, 2, 128, 254, 255]));
    assertRejected(f, /SHA256/);
  });

  it.each(['../owner', '/absolute', 'C:/absolute', 'assets//blank', 'assets/./dot', 'assets/../parent',
    'assets\\other', 'assets/zero\0byte', 'assets/line\nfeed', 'assets/control\u0085',
    'public/exposed', 'nested/public/exposed', 'assembly-manifest.json', 'nested/assemble-v2-preview.cjs',
    '__jj_deployment_parts/exposed', 'nested/__jj_deployment_other/exposed'])('rejects unsafe public path %j', unsafe => {
    const f = fixture();
    f.manifest.files[2].file = unsafe; f.manifest.files[2].source = unsafe; f.save();
    assertRejected(f, /path/);
  });

  it.each(['../outside', 'assets\\other', 'assemble-v2-preview.cjs', 'assembly-manifest.json', '__jj_deployment_parts/part-0.brpart'])('rejects unsafe or private source mapping %j', source => {
    const f = fixture();
    f.manifest.files[2].source = source; f.save();
    assertRejected(f);
  });

  it.each(['file', 'ancestor', 'manifest', 'part'])('refuses a symlinked %s input', kind => {
    const f = fixture();
    const external = directory();
    if (kind === 'ancestor') {
      writeFileSync(path.join(external, 'logo.bin'), f.sources.get('assets/logo.bin')!);
      rmSync(path.join(f.root, 'assets'), { recursive: true });
      symlinkSync(external, path.join(f.root, 'assets'));
    } else {
      const relative = kind === 'file' ? 'assets/logo.bin' : kind === 'manifest' ? 'assembly-manifest.json' : f.manifest.bundle.parts[0].file;
      const source = path.join(f.root, relative);
      const target = path.join(external, 'copied-input');
      writeFileSync(target, readFileSync(source)); rmSync(source); symlinkSync(target, source);
    }
    assertRejected(f, /symlink/);
  });

  it.each(['root', 'ancestor'])('refuses a symlinked input %s', kind => {
    const f = fixture();
    const aliases = directory();
    const alias = path.join(aliases, 'alias');
    symlinkSync(kind === 'root' ? f.root : path.dirname(f.root), alias);
    const input = kind === 'root' ? alias : path.join(alias, path.basename(f.root));
    expect(() => assemblePreview(input)).toThrow(/symlink/);
    expect(existsSync(f.output)).toBe(false);
  });

  it.each(['directory', 'file', 'dangling symlink'])('preserves an existing output %s without overwriting', kind => {
    const f = fixture();
    if (kind === 'directory') { mkdirSync(f.output); writeFileSync(path.join(f.output, 'keep'), 'original'); }
    else if (kind === 'file') writeFileSync(f.output, 'original');
    else symlinkSync(path.join(f.root, 'missing-target'), f.output);
    expect(() => assemblePreview(f.root)).toThrow(/already exists/);
    if (kind === 'directory') expect(readFileSync(path.join(f.output, 'keep'), 'utf8')).toBe('original');
    else if (kind === 'file') expect(readFileSync(f.output, 'utf8')).toBe('original');
    else expect(lstatSync(f.output).isSymbolicLink()).toBe(true);
  });

  it('requires output to be the direct public child of input', () => {
    const f = fixture();
    expect(() => assemblePreview(f.root, path.join(f.root, '__jj_deployment_parts/public'))).toThrow(/Output must/);
    expect(() => assemblePreview(f.root, path.join(directory(), 'public'))).toThrow(/Output must/);
    expect(existsSync(f.output)).toBe(false);
  });

  it.each(['duplicate', 'file-directory collision', 'bundle mismatch', 'version', 'extra field', 'source identifier',
    'invalid hash', 'negative size', 'unsafe size', 'file limit', 'total limit', 'file count', 'part count'])('rejects manifest %s before output', kind => {
    const f = fixture();
    if (kind === 'duplicate') f.manifest.files.push({ ...f.manifest.files[2] });
    else if (kind === 'file-directory collision') f.manifest.files.push({ ...f.manifest.files[2], file: 'assets', source: 'assets' });
    else if (kind === 'bundle mismatch') f.manifest.files[0].sha256 = '0'.repeat(64);
    else if (kind === 'version') f.manifest.version = 2;
    else if (kind === 'extra field') Object.assign(f.manifest.bundle, { unexpected: true });
    else if (kind === 'source identifier') f.manifest.sourceCommit = 'invalid';
    else if (kind === 'invalid hash') f.manifest.files[2].sha256 = 'not-a-hash';
    else if (kind === 'negative size') f.manifest.files[2].size = -1;
    else if (kind === 'unsafe size') f.manifest.files[2].size = Number.MAX_SAFE_INTEGER + 1;
    else if (kind === 'file limit') f.manifest.files[2].size = 64 * 1024 * 1024 + 1;
    else if (kind === 'total limit') f.manifest.files.slice(1).forEach(file => { file.size = 64 * 1024 * 1024; });
    else if (kind === 'file count') f.manifest.files = Array.from({ length: 1001 }, () => ({ ...f.manifest.files[2] }));
    else f.manifest.bundle.parts = Array.from({ length: 17 }, () => ({ ...f.manifest.bundle.parts[0] }));
    f.save();
    assertRejected(f);
  });

  it('rejects an oversized manifest before parsing or producing output', () => {
    const f = fixture();
    writeFileSync(path.join(f.root, 'assembly-manifest.json'), ' '.repeat(2 * 1024 * 1024 + 1));
    assertRejected(f, /limit/);
  });
});
