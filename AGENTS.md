# AGENTS.md

Single-page React + Vite app (ATS resume simulator). UI text is Spanish.

## Commands
- Package manager: **pnpm** (`pnpm-lock.yaml`). Do not use npm/yarn.
- `pnpm dev` — Vite dev server
- `pnpm build` — production build (only verification step besides lint)
- `pnpm lint` — ESLint (covers `**/*.{js,jsx}`, ignores `dist`)
- `pnpm preview` — serve built output
- No test runner and no typecheck script exist. Do not invent them; verify with `pnpm lint` + `pnpm build`.

## Toolchain quirks
- Plain JavaScript/JSX, **no TypeScript**. Match existing style (single quotes, 2-space indent in utils, 4-space in some components).
- React Compiler is enabled in `vite.config.js` via `@rolldown/plugin-babel` + `reactCompilerPreset()`. Don't hand-add memoization that the compiler already handles.
- Tailwind v4 is wired through `@tailwindcss/vite`; the `@import "tailwindcss"` directive lives in **`src/App.css`**, not `src/index.css` (which is empty). Put Tailwind theme/base tweaks in `App.css`.
- PDF text extraction uses `pdfjs-dist` with the worker imported as `pdfjs-dist/build/pdf.worker.min.mjs?url` (see `src/utils/pdfParser.js:3`). Preserve the `?url` import pattern or the worker breaks.

## Architecture
- Entry: `src/main.jsx` → `src/App.jsx`.
- `ctxViewTexto` (React context, `[state, setState]`) lives in `src/context/viewTextoContext.js` and is provided by `App.jsx`. Keep it out of component files or the `react-refresh` lint rule fails.
- `src/components/sections/FilesLoads.jsx` is the **active** PDF uploader; it writes extracted text into the context.
- `src/components/sections/ViewTexto.jsx` renders that text in a `<textarea>`.
- `App.jsx` also contains a duplicate/unused `handleFileChange` + state — edit the upload flow in `FilesLoads.jsx`, not there.
- `src/utils/matcher.js` (`compareCvWithJob`) and `src/utils/segmenter.js` (`segmentResume`) are implemented but **not imported anywhere** — dead code, not live features. Wire them in before assuming they run.
- `src/utils/pdfParser.js` returns `{ rawText, pageCount, isLikelyScanned }`; page breaks are marked `--- PÁGINA N ---`.
