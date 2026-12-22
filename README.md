# gopelkujo.com

Personal portfolio website built with [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) and [Vite](https://vite.dev/), managed with [Bun](https://bun.sh/), styled with plain CSS Modules, deployed on Vercel.

## Getting Started

```bash
bun install
bun run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command             | Description                                   |
| ------------------- | --------------------------------------------- |
| `bun run dev`       | Start the development server                  |
| `bun run build`     | Type-check and build for production (`dist/`) |
| `bun run preview`   | Preview the production build locally          |
| `bun run lint`      | Lint the project with ESLint                  |
| `bun run typecheck` | Type-check the project with TypeScript        |

## Project Structure

```
├── index.html                  # HTML entry, SEO meta tags
├── public/                     # Static files served as-is (favicon, robots.txt, sitemap.xml)
└── src/
    ├── main.tsx                # App bootstrap
    ├── App.tsx                 # Root component
    ├── assets/images/          # Images imported by components (kebab-case)
    ├── components/
    │   ├── layout/             # Shared layout: MainLayout, Header, Footer
    │   └── ui/                 # Reusable UI primitives
    ├── pages/
    │   └── home/               # Page folder (kebab-case)
    │       ├── Home.tsx        # Page component (PascalCase)
    │       ├── components/     # Components used only by this page
    │       ├── data/           # Page content (camelCase)
    │       ├── styles/         # Page CSS Modules (kebab-case)
    │       └── types.ts        # Types for this page's data
    └── styles/                 # Global styles
```

### Naming Conventions

| Item                      | Convention           | Example                 |
| ------------------------- | -------------------- | ----------------------- |
| Components                | PascalCase `.tsx`    | `WorkCard.tsx`          |
| Data, hooks, utilities    | camelCase `.ts`      | `selectedWorks.ts`      |
| Folders, styles, assets   | kebab-case           | `multi-piranti-jaya/`   |
