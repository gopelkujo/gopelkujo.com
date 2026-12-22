# gopelkujo.com

Personal portfolio website built with [React](https://react.dev/) and [Vite](https://vite.dev/), styled with plain CSS Modules, deployed on Vercel.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Build for production into `dist/`    |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Lint the project with ESLint         |

## Project Structure

```
├── index.html                  # HTML entry, SEO meta tags
├── public/                     # Static files served as-is (favicon, robots.txt, sitemap.xml)
└── src/
    ├── main.jsx                # App bootstrap
    ├── App.jsx                 # Root component
    ├── assets/images/          # Images imported by components (kebab-case)
    ├── components/
    │   ├── layout/             # Shared layout: MainLayout, Header, Footer
    │   └── ui/                 # Reusable UI primitives
    ├── pages/
    │   └── home/               # Page folder (kebab-case)
    │       ├── Home.jsx        # Page component (PascalCase)
    │       ├── components/     # Components used only by this page
    │       ├── data/           # Page content (camelCase)
    │       └── styles/         # Page CSS Modules (kebab-case)
    └── styles/                 # Global styles
```

### Naming Conventions

| Item                      | Convention           | Example                 |
| ------------------------- | -------------------- | ----------------------- |
| Components                | PascalCase `.jsx`    | `WorkCard.jsx`          |
| Data, hooks, utilities    | camelCase `.js`      | `selectedWorks.js`      |
| Folders, styles, assets   | kebab-case           | `multi-piranti-jaya/`   |
