# AGENTS.md

Guidance for AI coding agents working on `gopelkujo.com` (personal portfolio website).

## Tech Stack

- **Runtime & Package Manager**: Bun (`bun@1.3.10`) — always use `bun` / `bun run`, never `npm`, `yarn`, or `pnpm`.
- **Framework**: React 19 + TypeScript 6 (`strict: true`, `verbatimModuleSyntax: true`) + Vite 8.
- **Styling**: Plain CSS Modules (`*.module.css`) + `src/styles/global.css`.
- **Linting**: ESLint 10 flat config (`eslint.config.js`).
- **Hosting**: Vercel (`vercel.json`).

## Commands

```bash
bun install          # Install dependencies
bun run dev          # Start Vite dev server
bun run typecheck    # Run tsc (noEmit)
bun run lint         # Run ESLint across the repo
bun run build        # Type-check and build production bundle (dist/)
bun run preview      # Preview production build locally
```

## Architecture & Conventions

```
src/
├── assets/images/        # Static images imported by components (kebab-case)
├── components/
│   ├── layout/           # MainLayout, Header, Footer, layout.module.css
│   └── ui/               # Reusable UI primitives (e.g. ExternalLink)
├── pages/
│   └── home/             # Feature/page folder (kebab-case)
│       ├── Home.tsx      # Page entry (PascalCase)
│       ├── components/   # Page-scoped components (PascalCase .tsx)
│       ├── data/         # Typed content modules (camelCase .ts)
│       ├── styles/       # Page CSS Modules (kebab-case .module.css)
│       └── types.ts      # Page data interfaces
└── styles/               # Global stylesheet
```

- **Components**: PascalCase `.tsx` (`WorkCard.tsx`).
- **Data, hooks, utilities**: camelCase `.ts` (`selectedWorks.ts`).
- **Folders, styles, assets**: kebab-case (`multi-piranti-jaya/`, `home.module.css`).

## Definition of Done

Before finishing any code change:
1. Run `bun run typecheck` — must pass with zero errors.
2. Run `bun run lint` — must pass with zero warnings/errors.
3. Run `bun run build` — must succeed cleanly when changes affect bundling, assets, or config.
4. Keep diffs focused, minimal, and free of dead code or unused dependencies.
