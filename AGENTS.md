# AGENTS.md

## Cursor Cloud specific instructions

This is a **Node-RED custom node package** (`@inductiv/node-red-openai-api`) that provides OpenAI API integration nodes for Node-RED flows.

### Quick reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Build | `npm run build` |
| Test | `npm test` |
| Run in Node-RED | Install globally: `npm i -g node-red`, then `cd ~/.node-red && npm install /workspace`, then `node-red` |

### Key notes

- **No linter is configured** — there is no ESLint, Prettier, or other lint tooling in this project.
- **No lockfile** — the repo does not commit a `package-lock.json`, `yarn.lock`, or `pnpm-lock.yaml`. Use `npm install` (npm is the implied package manager).
- **Build artifacts are committed** — `lib.js` and `node.html` are checked into git. Running `npm run build` regenerates them from `src/`.
- **The `prepare` script runs `npm run build`** — so `npm install` also triggers a full build automatically.
- **Node-RED is required for end-to-end testing** — install it globally (`npm i -g node-red`) and link this package into `~/.node-red/node_modules`. Then start Node-RED (`node-red --port 1880`) and open `http://localhost:1880`.
- **The hash-rate feature methods are synchronous** — they return plain objects, not Promises. They work fine via `npm test` (which uses `await` on non-Promise values) but will throw `TypeError: client[serviceName](...).then is not a function` if invoked through Node-RED's node handler. The OpenAI API methods (chat, embeddings, etc.) are async and work correctly through Node-RED.
- **An OpenAI API key (or compatible endpoint) is needed** for testing actual API calls (chat completions, embeddings, etc.). The hash-rate feature does not require a key.
