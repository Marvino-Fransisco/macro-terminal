<!-- bokman:begin -->
## Frontend

This project follows the bokman rules. Before writing code, use the `bokman-frontend` skill to decide where it belongs. After every change run `bokman check` and the build; `bokman explain BKUnnn` explains a violation. Never lower a severity or disable a rule to make a check pass.

End a code change with a reading order: group the files by feature, number them dependency-first, and give each its path and a one-line role.
<!-- bokman:end -->

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
