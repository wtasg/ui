# Consumer Agent Rules for `@wtasnorg/ui`

Drop-in rules you can copy into your application repository so AI coding assistants use `@wtasnorg/ui` accurately without hallucinating props or imports.

## Usage

- **Cursor:** copy `wtasnorg-ui.mdc` into `.cursor/rules/wtasnorg-ui.mdc`.
- **AGENTS.md / CLAUDE.md / GEMINI.md:** append the body of `wtasnorg-ui.mdc` (without the YAML frontmatter) to your repo's agent instructions file.
- **Full context:** point your agent at `https://wtasg.github.io/ui/llms.txt` (compact index), `https://wtasg.github.io/ui/llms-full.txt` (single-file consolidated reference for large-context agents), or `https://wtasg.github.io/ui/catalog.json` (structured metadata).
