---
name: add-portfolio-item
description: Add a new Selected Work, Other Project, or Contribution to the portfolio with properly organized assets and typed data. Use when adding or updating portfolio entries, projects, or work history.
---

# Add Portfolio Item

## Workflow

1. **Identify the category** and inspect its type in `src/pages/home/types.ts`:
   - Selected Work → `SelectedWork` (`src/pages/home/data/selectedWorks.ts`)
   - Other Project → `OtherProject` (`src/pages/home/data/otherProjects.ts`)
   - Contribution → `Contribution` (`src/pages/home/data/contributions.ts`)

2. **Organize image assets** under `src/assets/images/`:
   - Use **kebab-case** for all folder and file names (e.g., `src/assets/images/projects/<project-slug>/icon.png`).
   - Prefer compressed, web-appropriate image sizes.

3. **Add the typed data entry**:
   - Import images via static ES imports so Vite bundles and hashes them.
   - Write concise, descriptive `alt` text for every screenshot/icon.
   - Ensure all external URLs use `https://`.

4. **Verify**:
   ```bash
   bun run typecheck && bun run lint && bun run build
   ```
