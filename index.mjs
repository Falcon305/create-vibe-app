#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { downloadTemplate } from "giget";

const TEMPLATE = "gh:Falcon305/vibe-starter";

function fail(message) {
  process.stderr.write(`${message}\n`);
  process.exit(1);
}

async function resolveAppName() {
  const fromArgs = process.argv[2];
  if (fromArgs) return fromArgs;
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const answer = (await rl.question("Name your app: ")).trim();
  rl.close();
  return answer || "my-vibe-app";
}

function validateAppName(name) {
  if (!/^[a-z0-9][a-z0-9._-]*$/.test(name)) {
    fail(`"${name}" is not a valid package name. Use lowercase letters, digits, and dashes.`);
  }
}

function personalize(dir, name) {
  const packageJsonPath = path.join(dir, "package.json");
  const pkg = JSON.parse(fs.readFileSync(packageJsonPath, "utf8"));
  pkg.name = name;
  pkg.version = "0.1.0";
  fs.writeFileSync(packageJsonPath, `${JSON.stringify(pkg, null, 2)}\n`);
}

function initGit(dir) {
  try {
    execFileSync("git", ["init", "--quiet", "--initial-branch=main"], { cwd: dir });
    return true;
  } catch {
    return false;
  }
}

const name = await resolveAppName();
validateAppName(name);
const target = path.resolve(process.cwd(), name);
if (fs.existsSync(target) && fs.readdirSync(target).length > 0) {
  fail(`Directory ${name} already exists and is not empty.`);
}

process.stdout.write(`Downloading vibe-starter into ${name}...\n`);
await downloadTemplate(TEMPLATE, { dir: target });
personalize(target, name);
const gitReady = initGit(target);

process.stdout.write(`
Done. Your secure, legally-complete app is ready.

  cd ${name}
  pnpm install
  cp .env.example .env.local
  pnpm dev

Then open the project in Claude Code and run /vibe-starter to describe
what you are building, or run pnpm vibe list to browse the 24 modules.
${gitReady ? "" : "\ngit was not found, so no repository was initialized.\n"}`);
