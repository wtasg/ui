# Docs API & Agent Artifacts

`@wtasnorg/ui` generates a versioned, static-first JSON Docs API (`docs/api/v1/`) and agent artifacts (`llms.txt`, `llms-full.txt`, `catalog.json`, `catalog.schema.json`) directly from TypeScript source via `npm run build:docs`.

- **GitHub Pages endpoints (published via `npm run deploy`):**
    - Index: `https://wtasg.github.io/ui/api/v1/index.json`
    - Category: `https://wtasg.github.io/ui/api/v1/categories/{id}.json`
    - Module: `https://wtasg.github.io/ui/api/v1/modules/{docName}.json`
    - Tokens: `https://wtasg.github.io/ui/api/v1/tokens.json`
    - Recipes: `https://wtasg.github.io/ui/api/v1/recipes.json`
    - Search index: `https://wtasg.github.io/ui/api/v1/search-index.json`
    - OpenAPI 3.1: `https://wtasg.github.io/ui/api/v1/openapi.json`
    - Agent index: `https://wtasg.github.io/ui/llms.txt` (`llms-full.txt` for full single-file context)

```bash
# Fetch static metadata from GitHub Pages
curl https://wtasg.github.io/ui/api/v1/modules/Button.json

# Run the local CORS-enabled server with dynamic search (?q=&category=&status=&limit=)
npm run api:serve
curl "http://127.0.0.1:4174/api/v1/search?q=datagrid&category=primitives"
```

```ts
const res = await fetch("https://wtasg.github.io/ui/api/v1/index.json");
const api = await res.json();
// All `apiUrl` and `docsUrl` fields are relative to `api.baseUrl` (the site root).
const buttonUrl = new URL(api.modules[0].apiUrl, api.baseUrl);
```

If you need public dynamic `?q=` filtering, wrap `searchDocsIndex()` from `scripts/lib/docs-api.js` inside a Cloudflare Worker or Vercel Edge route backed by `search-index.json`.

For local AI editor integration (Claude Desktop, Cursor, VS Code, Gemini/Antigravity CLI), see the repo-local zero-dependency MCP server in [`src/packages/mcp/README.md`](./src/packages/mcp/README.md) (`npm run mcp`).

## DX CLI (`--json` mode, repo-local)

```bash
npm run dx -- doctor [dir] [--json]
npm run dx -- list [--category=auth] [--json]
npm run dx -- search fullWidth [--json]
npm run dx -- snippet app-shell [--json]
npm run dx -- codemod button-props ./src --dry-run [--json]
```
