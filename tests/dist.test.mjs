// Checks on the build output. Run `npm run build` first.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const dist = (path) => new URL(`../dist/${path}`, import.meta.url);

test('keeps the published asset paths', () => {
  for (const path of [
    'index.mjs',
    'preact-shared.css',
    'static/css/base.css',
    'static/img/img/logo.png',
    'cli/createTheme.js',
  ]) {
    assert.ok(existsSync(dist(path)), `missing dist/${path}`);
  }
});

test('does not inline dependencies', () => {
  const code = readFileSync(dist('index.mjs'), 'utf8');
  assert.doesNotMatch(code, /axios/i);
  assert.doesNotMatch(code, /__H\b/, 'preact/hooks internals found in the bundle');
  for (const name of ['preact/hooks', 'react-toastify', '@mui/material/styles']) {
    assert.match(code, new RegExp(`from ["']${name}["']`), `${name} should be imported, not copied`);
  }
});
