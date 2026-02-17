import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

test('hello-pipeline.js prints correct message', () => {
  const result = spawnSync('node', [join(__dirname, 'hello-pipeline.js')], {
    encoding: 'utf8',
  });

  assert.equal(result.stdout.trim(), 'Hello from the OpenClaw Pipeline!');
});

test('hello-pipeline.js exits with code 0', () => {
  const result = spawnSync('node', [join(__dirname, 'hello-pipeline.js')], {
    encoding: 'utf8',
  });

  assert.equal(result.status, 0);
});
