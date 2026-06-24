# CLAUDE.md

Guidance for Claude Code (and other AI assistants) working in this repository.

## What this is

PomTimer is a Pomodoro-technique timer built as a learning project for React + TypeScript +
Vite. It is intentionally small and styled with plain CSS (no Tailwind/CSS-in-JS/UI kit). The
`about` page in the app states its purpose explicitly: a playground for React 18+/TS, Vite,
hooks/Context API, modern CSS (glassmorphism), and agentic AI collaboration. Keep that spirit —
favor simple, readable code over heavy abstractions or new dependencies.

## Stack

- React 19 + TypeScript, built with Vite (using `rolldown-vite` via the `vite` npm alias/override
  in `package.json` — don't "fix" this by removing the override, it's intentional).
- Routing: `react-router-dom` (`BrowserRouter`), routes defined in `src/App.tsx`.
- No test framework, no state management library beyond React Context — state lives in
  `TimerContext` + the `useTimer` hook.
- Styling is hand-written CSS in `src/index.css` using CSS custom properties (`--primary`,
  `--bg-color`, etc. defined on `:root`) and BEM-ish class names (`.timer-card`, `.btn-primary`).
  `src/App.css` is essentially empty ("Cleared default styles") — add new styles to
  `src/index.css` unless there's a good reason to split.

## Commands

```bash
npm run dev       # start Vite dev server with HMR
npm run build     # tsc -b (project references) then vite build
npm run lint       # eslint .
npm run preview   # preview a production build
```

There is no test suite configured. Validate changes by running `npm run dev` and exercising the
UI, plus `npm run lint` and `npm run build` (which runs the TypeScript project-reference build via
`tsc -b`) to catch type errors.

## Project structure

```
src/
  main.tsx                 # ReactDOM root, wraps <App /> in StrictMode
  App.tsx                  # BrowserRouter + TimerProvider + route definitions
  index.css                # global styles, CSS variables, all component styling
  App.css                  # effectively empty
  contexts/
    TimerContext.tsx        # TimerProvider + useTimerContext — single source of truth for
                             # timer mode/duration/settings, wraps useTimer hook
  hooks/
    useTimer.ts              # low-level countdown hook (start/pause/reset/time/isActive)
  components/
    Navbar.tsx               # top nav, links to / (timer), /about, /links
    Clock.tsx                 # standalone live wall-clock, click to toggle 12h/24h
    TimerDisplay.tsx          # renders mm:ss + mode label from TimerContext
    Controls.tsx              # mode selector (Focus/Short/Long) + Start/Pause/Reset
    Button.tsx                 # shared button with `variant` prop (primary/secondary/danger/
                                 # icon/active-mode/inactive-mode), maps to `.btn-*` CSS classes
    About.tsx                  # /about route content
    Links.tsx                  # /links route content (external links)
```

### Routes (`src/App.tsx`)

- `/` — Home: `Clock` + `TimerDisplay` + `Controls` inside a `.timer-card`
- `/about` — `About`
- `/links` — `Links`

## Key conventions

- **Components**: named exports as `React.FC`, e.g. `export const Foo: React.FC = () => {...}`.
  One component per file, file name matches the export.
- **State for the timer lives in `TimerContext`**, not in individual components. Any
  component needing timer state/actions should use `useTimerContext()` (throws if used outside
  the provider) rather than re-implementing timer logic or duplicating `useTimer`.
- **`useTimer` is a generic countdown primitive** (`initialTime`, `onFinish` in; `time`,
  `isActive`, `start`, `pause`, `reset`, `setTime` out). Mode-specific behavior (focus/short/long
  durations, settings, progress %) belongs in `TimerContext`, not in the hook.
- **Styling**: use existing CSS variables and `.btn-*` / `.timer-*` classes where they fit before
  inventing new ones. Inline `style={{...}}` is used in a few places (`About.tsx`, `Links.tsx`,
  `Navbar.tsx` icons) for one-off styling — follow that existing pattern for similarly one-off
  cases, but prefer a CSS class in `index.css` for anything reused.
- **Icons** are inlined raw SVG (see `Navbar.tsx`), not an icon library — keep that approach
  rather than adding an icon package for small additions.
- **TypeScript**: `strict` mode is on with `noUnusedLocals`/`noUnusedParameters` — unused
  variables/imports will fail `npm run build`. `verbatimModuleSyntax` is enabled, so use
  `import { type Foo }` / `import type { Foo }` for type-only imports.
- **Imports**: no path aliases configured — use relative imports (`../contexts/TimerContext`).

## Known rough edges (don't be surprised by these)

- `useTimer.ts` has several stale comments debating Date.now()-delta vs. simple-decrement timing
  approaches; the actual implementation uses a hybrid (computes an `expectedEndTime` but still
  decrements `time` by 1 in the interval callback). `pause()` doesn't currently capture exact
  elapsed time. If you touch timer accuracy, address this deliberately rather than assuming the
  comments reflect the real behavior.
- `TimerContext`'s `onFinish` handler just `console.log`s — there's no real notification/sound yet.
- `Navbar.tsx` has "History" and "Profile" icon buttons that are not wired to anything yet.

## Git workflow

- Single contributor, trunk-style so far (one commit on `main` as of this writing). No CI,
  no PR template, no branch protection configured — use your judgment on commit granularity,
  but keep messages descriptive.
- `npm run lint` and `npm run build` are the only automated checks available locally; there is no
  CI pipeline to rely on, so run both before considering a change done.
