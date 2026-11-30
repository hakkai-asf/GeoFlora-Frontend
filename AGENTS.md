# GeoFlora frontend instructions

The GeoFlora design vault is at `C:/Users/mluff/OneDrive/문서/ChatGPT/Geoflora UI-UX`. Read its `AGENTS.md`, `DESIGN.md` and `geoflora-landing-page-plan.md` for design authority, project-local skills and landing requirements. Follow the current design phase and apply the user’s approved visual decisions.

## Live browser verification

- Automatically start the project’s local dev server or connect to the existing instance whenever you build a UI feature, modify styling or layout, or fix a frontend or API bug. Use the actual local URL and exercise the affected route or API through the app when it has a UI.
- Before reporting completion, use **Playwright MCP** to inspect the live DOM and exercise affected clicks, forms, validation, keyboard focus and other relevant states. Check responsive layout at **1440 px desktop** and **390 px mobile**, plus **360 px** and **768 px** for public extension routes.
- Use **Chrome DevTools MCP** on the same local routes to inspect the DOM, Console and Network. Check for runtime errors, failing requests, unexpected HTTP responses and regressions in loading or layout.
- Fix issues in scope, rerun the affected checks with both MCP servers, and report the URLs, widths, flows and Console and Network results actually verified. Report any unavailable checks and their cause.

Use the vault’s `agent-browser` workflow for live inspiration references and the additional visual checks in the vault rules.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
