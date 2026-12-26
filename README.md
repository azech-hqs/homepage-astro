# azech.tech

Source code of my personal website, [www.azech.tech](https://www.azech.tech/). It is a static site
built with [Astro](https://astro.build/), [React](https://react.dev/) and
[Tailwind CSS](https://tailwindcss.com/).

## Setup

You need the Node version from `.nvmrc` and [pnpm](https://pnpm.io/installation). With `fnm`:

```sh
fnm use
pnpm install
pnpm run dev
```

The development server runs at <http://localhost:4321>.

## Commands

| Command                 | Action                                    |
| :---------------------- | :---------------------------------------- |
| `pnpm run dev`          | Start the development server              |
| `pnpm run build`        | Check types and build the site to `dist/` |
| `pnpm run preview`      | Serve the built site locally              |
| `pnpm run lint`         | Run ESLint                                |
| `pnpm run format`       | Check formatting                          |
| `pnpm run format:write` | Fix formatting                            |
| `pnpm exec cypress run` | Run the end-to-end tests                  |

The Cypress tests need a running site, so start `pnpm run preview` in another terminal first.

## Publications

The publications page is generated from `src/assets/publications.json`. To add a publication, add an
entry there.

## Deployment

Every push to `main` runs the checks and tests in GitHub Actions. If they pass, the built site is
committed to the `deploy` branch, and Hostinger copies that branch to the web server.

Do not edit `deploy` by hand, because the next deployment overwrites it. To undo a release, revert
the commit on `main`.
