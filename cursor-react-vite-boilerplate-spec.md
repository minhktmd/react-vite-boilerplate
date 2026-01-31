# React + Vite Boilerplate Spec (for Cursor)

> Goal: generate a **front-end-only** React boilerplate optimized for **vibe coding** in Cursor: fast scaffolding, lean dependencies, scalable architecture, and clear guardrails.

---

## 0) Tech Stack (fixed)

### Core

- **React + TypeScript** (SPA)
- **Vite**
- **Tailwind CSS v4**
- **shadcn/ui**
- **TanStack Query v5**
- **Zod** (runtime schema validation)

### UI/UX helpers

- **Icons: `lucide-react`** _(recommended)_
  - Rationale: React SVG components, easy to size/color, strong ESM tree-shaking → smaller bundles.
- **Notifications: `sonner`** _(recommended)_
  - Rationale: lightweight, modern UX, integrates well with the shadcn ecosystem (simple setup, flexible styling).

### Code quality

- **ESLint 9** (flat config)
- **Prettier 3**
- **Husky**
- **lint-staged**
- **Knip**

> Optional (recommended for typical SPA apps):

- **react-router-dom** (routing)
- `clsx` + `tailwind-merge` (standard `cn()` pattern for Tailwind class composition)
- HTTP client: `fetch` wrapper / `ky` (light) / `axios` (heavier but familiar)

---

## 1) Architecture Choice

### Recommendation

- **Feature-oriented** (default best choice for FE apps)
  - Each feature is a cohesive module (API/schemas/hooks/components/types/utils)
  - Scales well for teams and refactors
- **Atomic design**
  - Use mainly if you're building a dedicated design system/component library.
  - For most apps it adds classification overhead (atoms/molecules) with limited payoff.

### Global component layers

- `src/components/ui` → shadcn primitives (Button, Dialog, ...)
- `src/components/common` → reusable app-level components (Header, EmptyState, ...)
- `src/components/layout` → layout shells

---

## 2) High-level Folder Structure (project)

```txt
src/
  app/
    providers/
      QueryProvider.tsx
      ToasterProvider.tsx
      RouterProvider.tsx         # if using react-router
      index.tsx
    router/
      routes.tsx                 # app routes composed from features
    App.tsx

  shared/
    api/
      http.ts                    # fetch/ky wrapper
      queryClient.ts             # TanStack Query client config
    config/
      env.ts                     # parse/validate import.meta.env
    lib/
      cn.ts                      # clsx + tailwind-merge helper
      toast.ts                   # sonner wrapper
    types/
      common.ts
    utils/
      format.ts

  components/
    ui/                          # shadcn/ui components
    common/
    layout/

  features/
    <feature>/
      ... (see section 3)

  styles/
    globals.css

  main.tsx
```

---

## 3) Feature Folder Template (options)

### Option A — Lean (default for small/medium features)

```txt
features/
  auth/
    api/
      auth.api.ts                # raw API calls
      auth.keys.ts               # query keys (TanStack Query)
    components/
      LoginForm.tsx              # feature/domain UI
      AuthGuard.tsx
    hooks/
      useLogin.ts                # wraps useMutation/useQuery
      useLogout.ts
    schemas/
      auth.schema.ts             # zod runtime schemas
    types/
      auth.types.ts              # TypeScript compile-time types
    utils/
      auth.utils.ts              # pure helpers
    index.ts                     # feature public exports
```

### Option B — Standard (when you need provider/state/routing)

```txt
features/
  auth/
    api/
      auth.api.ts
      auth.keys.ts
      auth.mappers.ts            # DTO -> Model mapping
    components/
      LoginForm.tsx
      AuthLayout.tsx
      AuthGuard.tsx
    context/
      auth.context.ts            # createContext + types
      AuthProvider.tsx           # provider
      useAuth.ts                 # typed consumer hook
    hooks/
      useLogin.ts
      useLogout.ts
      useSession.ts
    routes/
      auth.routes.tsx            # feature routes export
    schemas/
      auth.schema.ts
    store/                       # optional (zustand/jotai/reducer)
      auth.store.ts
    types/
      auth.types.ts
      auth.dto.ts
    utils/
      auth.utils.ts
    constants.ts                 # storage keys, defaults, etc.
    index.ts
```

### Option C — Large / Domain-heavy (feature as a mini-app)

```txt
features/
  trade/
    domain/
      models.ts
      errors.ts
      rules.ts
      selectors.ts
    api/
      trade.api.ts
      trade.keys.ts
      trade.mappers.ts
    application/
      usecases/
        placeOrder.ts
      hooks/
        usePlaceOrder.ts
    ui/
      components/
      pages/
      providers/
    schemas/
      trade.schema.ts
    constants.ts
    index.ts
```

**How to choose**

- Start with **Option A**, evolve to **Option B** when you need provider/routing/state.
- Use **Option C** only for very large features or when you need strict separation.

---

## 4) Types vs Schemas (Zod) — avoid conflicts

### Recommendation

- Keep **`schemas/` and `types/` separate**.
- Schema = runtime contract; Type = compile-time contract.

### Naming convention (to prevent collisions)

- Schemas: `XxxSchema`, `XxxInputSchema`, `XxxDtoSchema`
- Types: `Xxx`, `XxxInput`, `XxxDto`, `XxxModel`

Example:

```ts
// features/auth/schemas/auth.schema.ts
import { z } from 'zod'

export const LoginInputSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

export type LoginInput = z.infer<typeof LoginInputSchema>
```

> If a type is only `z.infer<>`, keeping it in the same file under `schemas/` is acceptable; still keep folder separation for clarity.

---

## 5) Helpers, utils, lib & side effects

### What is a side effect?

A function is **side-effecting / impure** if it:

- reads/writes browser storage (`localStorage`, cookies, IndexedDB)
- performs network calls (e.g., `fetch`)
- touches DOM/window (`document`, `window.location`, clipboard)
- triggers global UI (toast), analytics, logging
- mutates input objects/arrays in-place
- depends on external state like `Date.now()` or `Math.random()` (impure in the strict sense)

### Placement rules

Use **two dimensions** to decide placement:

1. Scope: feature-only vs shared
2. Purity: pure vs side-effecting

**Recommended mapping**

- Pure helpers → `utils/`
- Side-effect wrappers/adapters → `lib/`
- React-specific helpers → `hooks/`

**Feature-only**

```txt
features/<feature>/
  utils/     # pure
  lib/       # side-effecting (storage, feature-specific adapters)
  hooks/     # React hooks
```

**Shared**

```txt
src/shared/
  utils/
  lib/
```

### utils vs lib (quick rule)

- `utils/`: pure functions, easy to test, no runtime dependencies
- `lib/`: wrappers/adapters/infrastructure, typically side-effecting or runtime-dependent

---

## 6) TanStack Query v5 skeleton (minimal)

```ts
// src/shared/api/queryClient.ts
import { QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
})
```

```tsx
// src/app/providers/QueryProvider.tsx
import { QueryClientProvider } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { queryClient } from '@/shared/api/queryClient'

export const QueryProvider = ({ children }: { children: ReactNode }) => {
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
}
```

---

## 7) Sonner + Lucide usage (minimal)

```tsx
// src/app/providers/ToasterProvider.tsx
import { Toaster } from 'sonner'

export const ToasterProvider = () => {
  return <Toaster richColors position="top-right" />
}
```

```ts
// src/shared/lib/toast.ts
import { toast } from 'sonner'

export const notify = {
  success: (msg: string) => toast.success(msg),
  error: (msg: string) => toast.error(msg),
}
```

Icons:

```tsx
import { Search } from 'lucide-react'

export const SearchButton = () => <Search className="text-muted-foreground h-4 w-4" />
```

---

## 8) Code Quality Setup

### ESLint 9 (flat config) — baseline

```js
// eslint.config.js
import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'react-hooks': reactHooks, 'react-refresh': reactRefresh },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    },
  },
  { ignores: ['dist', 'node_modules'] }
)
```

### Prettier

- Use Prettier 3.
- Add `prettier-plugin-tailwindcss` for Tailwind class sorting.
- For Tailwind v4, ensure the plugin knows your Tailwind stylesheet entry if required by your setup.

### Husky + lint-staged (scripts)

```json
{
  "scripts": {
    "lint": "eslint .",
    "format": "prettier . --write",
    "typecheck": "tsc -p tsconfig.json --noEmit",
    "knip": "knip",
    "prepare": "husky"
  },
  "lint-staged": {
    "*.{ts,tsx,js,jsx}": ["eslint --fix", "prettier --write"],
    "*.{css,md,json}": ["prettier --write"]
  }
}
```

### Knip (minimal)

```json
{
  "$schema": "https://unpkg.com/knip@5/schema.json",
  "entry": ["src/main.tsx"],
  "project": ["src/**/*.{ts,tsx}"]
}
```

---

## 9) Vibe Coding Enablement: MCP + Rules + Skills (Cursor)

### 9.1 Cursor Rules (recommended)

Create `.cursor/rules/*.mdc` to enforce conventions.

Suggested files:

```txt
.cursor/rules/
  00-project.mdc                 # fixed stack + constraints
  10-architecture-feature.mdc    # feature template + export rules
  20-react-typescript.mdc        # TS/React conventions
  30-data-fetching-query.mdc     # TanStack Query + Zod contract
  40-ui-shadcn-tailwind.mdc      # UI layer rules, cn(), shadcn usage
  90-quality-eslint-prettier.mdc # lint/typecheck/format workflow
```

Core rules to include:

- No cross-import between `features/*` except via `shared/*` or via a feature's `index.ts`
- Query keys must live in `*.keys.ts`
- API calls live in `api/`; mapping in `*.mappers.ts`
- Zod schemas in `schemas/`, TS types in `types/` (with naming conventions)
- Helpers: pure in `utils/`, side-effecting in `lib/`, React helpers in `hooks/`
- Feature public surface must be exported through `features/<feature>/index.ts`

### 9.2 Skills (playbooks)

Add `skills/` with reusable recipes so agents scaffold correctly.

Suggested skills:

```txt
skills/
  feature-template/              # generate Option A/B skeletons
  query-zod-contract/            # DTO schema -> infer -> mapper -> model
  shadcn-patterns/               # table/form/dialog patterns
  quality-workflow/              # lint/typecheck/knip fix loop
```

Each skill should include:

- When to use (trigger phrases)
- Checklist
- Templates/snippets
- Anti-patterns

### 9.3 MCP (tools)

Use MCP to give agents capability, but apply guardrails:

- Prefer minimal servers: filesystem (repo only), git, github (optional), web search (optional).
- Apply least privilege: require a plan + file list before multi-file changes.
- Pin versions; avoid enabling risky exec/shell unless truly needed.

---

## 10) Feature public API rule (exports)

`features/<feature>/index.ts` should export only what the app needs:

- route config/page component
- provider (if any)
- a few primary hooks/components

Example:

```ts
export * from './routes/auth.routes'
export * from './context/AuthProvider'
export * from './hooks/useLogin'
export * from './components/AuthGuard'
```

Avoid re-exporting everything; keep the boundary refactor-friendly.

---

## 11) Cursor Deliverable (what to generate)

Cursor should generate:

1. Vite React TS project with alias `@` → `src`
2. Tailwind v4 + `styles/globals.css`
3. shadcn/ui initialization + `src/components/ui` base components
4. TanStack Query `QueryProvider` + `queryClient`
5. Sonner `ToasterProvider` + `src/shared/lib/toast.ts`
6. `src/shared/lib/cn.ts` (`clsx` + `tailwind-merge`)
7. Feature folder skeleton templates (Option A + Option B)
8. ESLint 9 flat config + Prettier 3 + Tailwind sorting plugin
9. Husky + lint-staged hooks
10. Knip config
11. `.cursor/rules/*.mdc` + `skills/` scaffolds

---

## 12) Defaults (if not specified)

- Default package manager: **Yarn** (change to pnpm if preferred)
- Default router: **react-router-dom** (standard for SPAs)
- Keep dependencies lean; add libraries only with clear justification.
