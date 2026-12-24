---
"@thebestdev/md-to-docx": patch
---

Slim down the published package: runtime dependencies are bundled into `dist` instead of being installed by consumers, and source maps are no longer published. Also pin TypeScript to a `typescript-eslint`-compatible version so `npm install` resolves cleanly.
