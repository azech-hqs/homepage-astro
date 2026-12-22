# CLAUDE.md

Personal website of Alexander Zech, live at https://www.azech.tech/. Static site built with Astro 7,
React 19 and Tailwind CSS 4.

## Commands

```sh
npm run dev           # development server on http://localhost:4321
npm run lint          # ESLint for src and cypress
npm run format        # Prettier check for src (format:write fixes)
npm run build         # type check, then build to dist/
npm run preview       # serve dist/ on http://localhost:4321
npx cypress run       # end-to-end tests, need a running preview
npx tsc -p cypress --noEmit   # type check the tests
```

- Build before running Cypress. CI tests the production build, not the dev server.
- When an AI agent runs `astro preview`, it starts in the background. Stop it with
  `npx astro preview stop`.
- The pre-commit hook runs ESLint and Prettier on staged files, including files outside `src` that
  `npm run format` does not cover.

## Structure

- `src/pages/`: `index.astro` (home) and `publications.mdx`.
- `src/layouts/BaseLayout.astro`: layout for Markdown and MDX pages. The home page does not use it
  and has its own page structure.
- `src/components/`: use Astro components by default. Use React only for parts that need state in the
  browser, currently the navbar and the privacy modal. These need a `client:*` directive where they
  are used.
- `src/styles/global.css`: Tailwind setup. There is no `tailwind.config` file.
- `public/`: files copied to the site unchanged, including `social-preview.jpg`, the image for shared
  links.

## Adding a publication

Add an entry to `src/assets/publications.json`. The page shows entries in file order, newest first.
Copy the format of an existing entry: all values are strings, and keywords start with `#`.

## Conventions

- The typography plugin overrides margin utilities such as `my-4` on elements inside `prose`. Add
  `not-prose` to the element when it needs its own spacing.
- Cypress tests must wait for hydration before clicking a React component: Astro removes the `ssr`
  attribute from the surrounding `astro-island` once it is ready. See `cypress/e2e/navbar.cy.ts`.

## Deployment

Every change goes through a branch and a pull request. A push to `main` runs
`.github/workflows/ci.yml`: lint, format check, build and Cypress. If they pass, `dist/` is committed
to the `deploy` branch, and Hostinger copies that branch to `public_html`.

- Never edit `deploy` by hand. The next publish overwrites it.
- Files the server needs, such as `.htaccess`, belong in `public/`. A deploy may delete anything on
  the server that is not in the branch.
- To undo a release, revert the commit on `main`.

## Version constraints

- **Node:** 24, set in `.nvmrc`, which both `fnm` and CI read. Astro 7 needs at least 22.23.4.
- **TypeScript:** stay on 6.0.x. As of December 2026, `typescript-eslint` requires `<6.1.0` and
  `@astrojs/check` supports only 5 and 6. Check both before moving to 7.
