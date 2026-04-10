# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### AI Tools Directory (`artifacts/ai-tools-directory`)
- **Type**: react-vite, fully static
- **Preview path**: `/` (root)
- **Description**: A modern, minimal AI tools directory website
- **Features**:
  - Dark mode toggle (default dark), using `Instrument Serif` for headings and `Inter` for body
  - Navbar with logo and dark/light toggle
  - Hero section with large serif heading and search bar (UI only)
  - Categories section in a responsive grid (8 categories, hardcoded)
  - Trending tools vertical list with rank, name, description, tag, pricing, and rating
  - Footer with minimal branding
  - All data hardcoded in `src/data/tools.ts`
  - Reusable components: `ToolCard`, `CategoryCard`, `Navbar`, `Hero`, `Footer`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
