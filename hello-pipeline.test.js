import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

test("hello-pipeline.js prints correct message and exits with code 0", (t, done) => {
  const scriptPath = join(__dirname, "hello-pipeline.js");
  const child = spawn(process.execPath, [scriptPath], { stdio: ["ignore", "pipe", "pipe"] });

  let stdout = "";
  let stderr = "";

  child.stdout.on("data", (chunk) => {
    stdout += chunk.toString();
  });

  child.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  child.on("close", (code) => {
    assert.strictEqual(stdout, "Hello from the OpenClaw Pipeline!\n", "stdout should match expected greeting");
    assert.strictEqual(code, 0, "exit code should be 0");
    done();
  });
});
