---
name: github publishing
description: state of pushing this project to github and how screenshots/readme were produced
---
- As of 2026-11-06 the GitHub connector shows "authorized" and addIntegration reports attached, but its status stays `connect` and listConnections("github-source-control") returns nothing, so the agent cannot reach the GitHub API from this Repl. Reauthorize is not offered (canReconnect false, savedStatus healthy).
  **Why:** a push was requested and failed for this reason; don't loop on addIntegration.
  **How to apply:** recheck searchIntegrations status first; if still not `ready`, point the user at the Git pane (connect GitHub, then create the `intern` repo and push), no force push.
- The README screenshots in docs/screenshots were taken by driving headless chromium (`/repl/tools/bin/chromium`) over the devtools protocol from a node script, because the screenshot tool can't press keys to reveal the mind map.
