#!/usr/bin/env node
// Deployment transport only: restore the reviewed bytes without rebuilding the app.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');

const MAX_FILE = 64 * 1024 * 1024;
const MAX_TOTAL = 128 * 1024 * 1024;
const PRIVATE = '__jj_deployment_parts';
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
class AssemblyError extends Error {}
const fail = message => { throw new AssemblyError(message); };

function exactKeys(value, keys, label) {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
      Object.keys(value).length !== keys.length || keys.some(key => !Object.hasOwn(value, key))) {
    fail('Invalid ' + label + ' fields.');
  }
}

function relativePath(value, published = false) {
  if (typeof value !== 'string' || path.isAbsolute(value) || /^[a-z]:/i.test(value) ||
      /[\u0000-\u001f\u007f-\u009f\\]/.test(value) ||
      value.split('/').some(part => !part || part === '.' || part === '..')) fail('Invalid relative path.');
  if (published && value.split('/').some(part => part === 'public' || part === 'assembly-manifest.json' ||
      part === 'assemble-v2-preview.cjs' || part.startsWith('__jj_deployment_'))) fail('Reserved public path.');
  return value;
}

function size(value, limit = MAX_FILE) {
  if (!Number.isSafeInteger(value) || value < 0 || value > limit) fail('Invalid or excessive byte size.');
}

function checksum(value) {
  if (typeof value !== 'string' || !/^[a-f0-9]{64}$/.test(value)) fail('Invalid SHA256 digest.');
}

function stat(filename, label) {
  try { return fs.lstatSync(filename); }
  catch { fail(label + ' is missing or inaccessible.'); }
}

function regularDirectory(filename) {
  const info = stat(filename, 'Input directory');
  if (info.isSymbolicLink() || !info.isDirectory()) fail('Input directories must be regular directories without symlinks.');
}

function rootDirectory(inputRoot) {
  const absolute = path.resolve(inputRoot);
  let current = path.parse(absolute).root;
  regularDirectory(current);
  for (const segment of absolute.slice(current.length).split(path.sep).filter(Boolean)) {
    current = path.join(current, segment);
    regularDirectory(current);
  }
  return absolute;
}

function inputFile(root, relative, limit, expectedSize) {
  relativePath(relative);
  const segments = relative.split('/');
  let current = root;
  for (const segment of segments.slice(0, -1)) {
    current = path.join(current, segment);
    regularDirectory(current);
  }
  const filename = path.join(root, ...segments);
  const info = stat(filename, 'Input file');
  if (info.isSymbolicLink() || !info.isFile()) fail('Input files must be regular files without symlinks.');
  if (info.size > limit || (expectedSize !== undefined && info.size !== expectedSize)) fail('Input file size does not match the manifest or limit.');
  let descriptor;
  try {
    descriptor = fs.openSync(filename, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW);
    const opened = fs.fstatSync(descriptor);
    if (!opened.isFile() || opened.size !== info.size) fail('Input file changed during verification.');
    const bytes = fs.readFileSync(descriptor);
    if (bytes.length !== info.size) fail('Input file changed during verification.');
    return bytes;
  } catch (error) {
    if (error instanceof AssemblyError) throw error;
    fail('Input file could not be read safely.');
  } finally {
    if (descriptor !== undefined) fs.closeSync(descriptor);
  }
}

function verifyBytes(root, entry) {
  const bytes = inputFile(root, entry.source ?? entry.file, MAX_FILE, entry.size);
  if (digest(bytes) !== entry.sha256) fail('Input file SHA256 does not match the manifest.');
  return bytes;
}

function validateManifest(manifest) {
  exactKeys(manifest, ['version', 'sourceCommit', 'sourceTree', 'bundle', 'files'], 'manifest');
  if (manifest.version !== 1) fail('Unsupported assembly manifest version.');
  if (![manifest.sourceCommit, manifest.sourceTree].every(value => typeof value === 'string' && /^[a-f0-9]{40}$/.test(value))) fail('Invalid source identifiers.');
  const { bundle, files } = manifest;
  exactKeys(bundle, ['file', 'size', 'sha256', 'decodedBytes', 'decodedSha256', 'parts'], 'bundle');
  relativePath(bundle.file, true);
  if (!bundle.file.endsWith('.js')) fail('The assembled bundle must use its original JavaScript path.');
  size(bundle.size); checksum(bundle.sha256); size(bundle.decodedBytes); checksum(bundle.decodedSha256);
  if (!Array.isArray(files) || files.length < 1 || files.length > 1000) fail('Invalid public file count.');
  if (!Array.isArray(bundle.parts) || bundle.parts.length < 1 || bundle.parts.length > 16) fail('Invalid bundle part count.');
  let partBytes = 0;
  bundle.parts.forEach((part, index) => {
    exactKeys(part, ['file', 'size', 'sha256'], 'part');
    relativePath(part.file); size(part.size); checksum(part.sha256);
    if (part.file !== PRIVATE + '/part-' + index + '.brpart') fail('Bundle parts must have contiguous ordered names.');
    partBytes += part.size;
  });
  if (partBytes !== bundle.size) fail('Bundle part sizes do not match the encoded bundle size.');
  const names = new Set();
  let total = 0;
  for (const file of files) {
    exactKeys(file, ['file', 'source', 'size', 'sha256'], 'public file');
    relativePath(file.file, true); relativePath(file.source); size(file.size); checksum(file.sha256);
    const expectedSource = file.file === 'vercel.json' ? PRIVATE + '/original-vercel.json' : file.file;
    if (file.source !== expectedSource) fail('Public file source does not match the reviewed upload layout.');
    if (names.has(file.file)) fail('Duplicate public path.');
    names.add(file.file);
    total += file.size;
    if (total > MAX_TOTAL) fail('Public files exceed the total byte limit.');
  }
  for (const name of names) {
    const segments = name.split('/');
    for (let index = 1; index < segments.length; index++) {
      if (names.has(segments.slice(0, index).join('/'))) fail('Public file and directory paths collide.');
    }
  }
  const entry = files.find(file => file.file === bundle.file);
  if (!entry || entry.size !== bundle.size || entry.sha256 !== bundle.sha256) fail('Bundle metadata does not match its public file entry.');
  return total;
}

function assemblePreview(inputRoot = process.cwd(), outputRoot) {
  if (typeof inputRoot !== 'string' || !inputRoot || /[\u0000-\u001f\u007f-\u009f]/.test(inputRoot)) fail('Invalid input directory.');
  const root = rootDirectory(inputRoot);
  const output = path.join(root, 'public');
  if (outputRoot !== undefined && (typeof outputRoot !== 'string' || path.resolve(outputRoot) !== output)) fail('Output must be the public directory directly inside the input directory.');
  try { fs.lstatSync(output); fail('Output already exists; refusing to overwrite it.'); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  let manifest;
  try { manifest = JSON.parse(inputFile(root, 'assembly-manifest.json', 2 * 1024 * 1024).toString('utf8')); }
  catch (error) {
    if (error instanceof AssemblyError) throw error;
    fail('Assembly manifest is not valid JSON.');
  }
  const total = validateManifest(manifest);
  const { bundle } = manifest;
  regularDirectory(path.join(root, PRIVATE));
  const expectedParts = new Set(bundle.parts.map(part => path.basename(part.file)));
  let actualParts;
  try { actualParts = fs.readdirSync(path.join(root, PRIVATE)).filter(name => name.startsWith('part-') || name.endsWith('.brpart')); }
  catch { fail('Bundle part directory could not be read.'); }
  if (actualParts.length !== expectedParts.size || actualParts.some(name => !expectedParts.has(name))) fail('Missing or unexpected bundle part.');
  const encoded = Buffer.concat(bundle.parts.map(part => verifyBytes(root, part)), bundle.size);
  if (encoded.length !== bundle.size || digest(encoded) !== bundle.sha256) fail('Assembled bundle SHA256 or size does not match the manifest.');
  let decoded;
  try { decoded = zlib.brotliDecompressSync(encoded, { maxOutputLength: Math.max(1, bundle.decodedBytes) }); }
  catch { fail('Bundle cannot be decoded within the declared byte limit.'); }
  if (decoded.length !== bundle.decodedBytes || digest(decoded) !== bundle.decodedSha256) fail('Decoded bundle SHA256 or size does not match the manifest.');
  const prepared = manifest.files.map(file => [file.file, file.file === bundle.file ? encoded : verifyBytes(root, file)]);
  // Verification completes before even the output directory is created.
  try {
    fs.mkdirSync(output);
    for (const [file, bytes] of prepared) {
      const destination = path.join(output, file);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, bytes, { flag: 'wx' });
    }
  } catch { fail('Could not create the new public output without overwriting existing files.'); }
  return { files: manifest.files.length, bytes: total, bundleEncodedSha256: bundle.sha256,
    bundleDecodedSha256: bundle.decodedSha256, sourceCommit: manifest.sourceCommit, sourceTree: manifest.sourceTree };
}

module.exports = { assemblePreview };
if (require.main === module) {
  try {
    if (process.argv.length > 4) fail('Usage: node assemble-v2-preview.cjs [inputRoot] [outputRoot]');
    process.stdout.write(JSON.stringify(assemblePreview(process.argv[2], process.argv[3])) + '\n');
  } catch (error) {
    process.stderr.write((error instanceof AssemblyError ? error.message : 'Preview assembly failed.') + '\n');
    process.exitCode = 1;
  }
}
