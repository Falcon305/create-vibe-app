# create-vibe-app

Scaffold a new app from [vibe-starter](https://github.com/Falcon305/vibe-starter) — a secure,
legally-complete Next.js starter you drive with Claude Code, Codex, or any coding agent.

```bash
npx create-vibe-app my-app
cd my-app
pnpm install
cp .env.example .env.local
pnpm dev
```

You get a deployable site with a nonce-based CSP, hardened headers, GDPR/CCPA legal pages, and a
compliant consent banner — before writing a line of code. Then describe your business to the
`/vibe-starter` skill (or run `pnpm vibe list`) to compose auth, payments, blog, AI chat, and more
from the 24-module registry.

Prefer no CLI? The repo is a GitHub template — click "Use this template" on
[vibe-starter](https://github.com/Falcon305/vibe-starter), or clone it directly.
