# CLAUDE.md

@AGENTS.md

Rules for AI coding agents working in this repository. Read this before planning any change.

## Project

Personal developer portfolio. Statically generated, content-driven, no backend.
Stack: Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4, Lucide icons, pnpm.
Human-facing setup and deployment docs live in `README.md`.

## Commands

| Command          | Use it                                                   |
| ---------------- | -------------------------------------------------------- |
| `pnpm dev`       | Local dev server on http://localhost:3000                |
| `pnpm check`     | Lint + type check + unit tests. Run after every change   |
| `pnpm test`      | Unit and component tests only (Vitest)                   |
| `pnpm test:e2e`  | Production build + Playwright e2e. Run for any UI, route or layout change |
| `pnpm typecheck` | Route type generation + TypeScript check                 |

First e2e run only: `pnpm exec playwright install chromium`.

## Workflow

1. **Plan first.** Before writing code, state which files you will touch and why. For anything larger than a small fix, wait for approval of the plan.
2. **Small diffs.** One concern per change. Do not refactor, rename or reformat files that are not part of the task.
3. **Tests come with the change.** New logic gets a unit test in `tests/unit`; new user-facing behaviour gets coverage in `tests/e2e` when it affects navigation, routes or accessibility.
4. **Verify before saying done.** Run `pnpm check`, and `pnpm test:e2e` for UI changes. Report what you ran and the result. Never claim a check passed without running it.
5. **Stop and ask** when the task is ambiguous, when a change needs a new dependency, or when a test fails for a reason you don't understand.

## Architecture rules

- **All content lives in `src/data/`** (`profile.ts`, `navigation.ts`, `projects.ts`, `skills.ts`, `experience.ts`). Components contain no personal text. Never hardcode names, texts or links in components.
- **Shared types** go in `src/types/`; **helpers** in `src/lib/`; reuse existing helpers before writing new ones.
- Components are grouped by role: `layout/`, `sections/`, `projects/`, `seo/`, `ui/`. Put new components in the matching folder and reuse `ui/` primitives (`Button`, `Badge`, `Container`, `Section`, ...).
- **Styling:** Tailwind and the design tokens (CSS variables) in `src/app/globals.css`. No hardcoded colours; every token needs both a light (`:root`) and dark (`[data-theme="dark"]`) value.
- **SEO is generated** from content (`src/lib/metadata.ts`, `src/lib/structured-data.ts`, `sitemap.ts`, `robots.ts`). Don't hand-edit generated output; change the source.
- Absolute URLs come from `NEXT_PUBLIC_SITE_URL` via the existing site URL helper. Never assume a domain.

## TypeScript

- Strict mode. No `any`, no `@ts-ignore`, no non-null assertions to silence errors. Fix the type instead.
- Prefer explicit types for exported functions and data shapes.

## Accessibility

- The axe WCAG 2.2 AA audit must pass in both themes, and every focusable element must keep a visible focus indicator.
- Interactive elements need accessible names; images need meaningful `alt` text.

## Content and assets

- Use only real screenshots of real products. Never generate mockups or fake images. A project without a cover image gets the illustrated cover built from its data (`ProjectArtwork`, configured by `artwork` in `projects.ts`); the Screenshots section is hidden until a real image exists.
- Set `demoUrl` / `githubUrl` only for links that actually work. All external links must be https.
- No client names, personal data or confidential details in content or images.

## Never

- Add a dependency without asking.
- Disable, skip or weaken a test to make it pass.
- Commit secrets or `.env*` files (only `.env.example` is committed).
- Change CI (`.github/workflows/ci.yml`) unless the task is about CI.
- Push to `main` directly; work on a branch.
