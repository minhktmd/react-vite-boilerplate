# React + Vite Boilerplate

A front-end-only React boilerplate optimized for vibe coding in Cursor: fast scaffolding, lean dependencies, scalable architecture.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 7**
- **Tailwind CSS v4**
- **shadcn/ui** (new-york style)
- **TanStack Query v5**
- **Zod** (runtime schema validation)
- **React Router v7**
- **Lucide React** (icons)
- **Sonner** (notifications)
- **ky** (HTTP client)
- **ESLint 9** + **Prettier 3** + **Husky** + **lint-staged** + **Knip**

## Getting Started

```bash
pnpm install
pnpm dev
```

## Scripts

| Command          | Description               |
| ---------------- | ------------------------- |
| `pnpm dev`       | Start dev server          |
| `pnpm build`     | Production build          |
| `pnpm preview`   | Preview production build  |
| `pnpm lint`      | Run ESLint                |
| `pnpm format`    | Run Prettier              |
| `pnpm typecheck` | Run TypeScript check      |
| `pnpm knip`      | Find unused files/exports |

## Project Structure

```
src/
  app/           # App shell, providers, routes
  shared/        # API, config, lib, types, utils
  components/    # ui (shadcn), common, layout
  features/      # Feature modules (auth, etc.)
  styles/        # Global styles
```

See `cursor-react-vite-boilerplate-spec.md` for full architecture details.
