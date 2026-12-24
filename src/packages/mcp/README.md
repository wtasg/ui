# `@wtasnorg/ui` MCP Server (`stdio`, repo-local)

Zero-dependency Model Context Protocol (MCP) server backed directly by the generated `docs/catalog.json`, `docs/llms.txt`, and `docs/*.md` artifacts.

> **Note:** Currently repo-local (runs from a clone of `wtasg/ui` with zero runtime or dev dependencies — `typescript` is not imported). Publishing as a standalone `@wtasnorg/ui-mcp` npm package is left for a follow-up.

## Run Locally

```bash
npm run mcp
```

Or invoke directly with Node:

```bash
node src/packages/mcp/server.js
```

## Client Configuration

Replace `/absolute/path/to/ui` with your local clone path.

### Claude Desktop (`claude_desktop_config.json`)

```json
{
    "mcpServers": {
        "wtasnorg-ui": {
            "command": "node",
            "args": ["/absolute/path/to/ui/src/packages/mcp/server.js"]
        }
    }
}
```

### Cursor (`.cursor/mcp.json`)

```json
{
    "mcpServers": {
        "wtasnorg-ui": {
            "command": "node",
            "args": ["/absolute/path/to/ui/src/packages/mcp/server.js"]
        }
    }
}
```

### VS Code (`.vscode/mcp.json`)

```json
{
    "servers": {
        "wtasnorg-ui": {
            "type": "stdio",
            "command": "node",
            "args": ["/absolute/path/to/ui/src/packages/mcp/server.js"]
        }
    }
}
```

### Gemini / Antigravity CLI (`mcp_config.json`)

```json
{
    "mcpServers": {
        "wtasnorg-ui": {
            "command": "node",
            "args": ["/absolute/path/to/ui/src/packages/mcp/server.js"]
        }
    }
}
```

## Tools

| Tool                  | Description                                                                                                                                                                                                                                                |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `search_components`   | Ranked search over names, descriptions, keywords, and `propNames` with optional `category`, `status`, and `limit`.                                                                                                                                         |
| `get_component`       | Full metadata (`importPath`, `clientBoundary`, props, types, exports, example, links).                                                                                                                                                                     |
| `list_categories`     | All 11 categories with descriptions and module counts.                                                                                                                                                                                                     |
| `get_tokens`          | Design tokens from `globals.css` and Theme Studio presets from `catalog.json`, filtered by `mode` and/or `preset`.                                                                                                                                         |
| `get_recipe`          | Ready-to-paste SaaS composition recipe by `name`.                                                                                                                                                                                                          |
| `validate_imports`    | Lightweight zero-dep heuristic (`maxLength: 200,000`) for static `@wtasnorg/ui/*` import/re-export forms (incl. `package.json` exports), static `zod` imports, and common deprecated Button-family JSX props (use `tsc --noEmit` for full TS/JSX parsing). |
| `get_migration_guide` | Available codemods and semver-filtered `CHANGELOG.md` highlights (`from`/`to`).                                                                                                                                                                            |

## Resources

- `ui://catalog` — full `docs/catalog.json`
- `ui://llms.txt` — concise agent index
- `ui://tokens` — theme tokens JSON
- `ui://docs/{name}` — module Markdown reference
