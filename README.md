# EdisHub

EdisHub is a Next.js Pages Router app for curated learning resources. It uses React 19, Faust 4, Apollo, and styled-components 6.

Use Node.js 22.13+ or 24+ and npm. `package-lock.json` is the dependency lockfile.

## Run the local preview

```sh
npm ci
npm run dev:local
```

Open http://127.0.0.1:3000. This command starts the app and a local GraphQL fixture on port 4010. It uses sample WordPress data and does not connect to a live WordPress site. Press Ctrl+C to stop both servers.

Try `/posts`, `/categories`, `/category/development`, and `/product/graphql-fundamentals`. The existing landing page and dashboard still contain placeholder content. The login and signup screens do not implement authentication.

## Connect WordPress

Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_WORDPRESS_URL` to your WordPress site URL, including `https://`. The backend needs WPGraphQL and the WooCommerce GraphQL schema used by the resource queries. Install the FaustWP plugin and set `FAUST_SECRET_KEY` if you enable Faust authentication features.

```sh
npm run dev
```

The app uses `NEXT_PUBLIC_WORDPRESS_URL` for all WordPress requests. The old `NEXT_PUBLIC_WORDPRESS_SITE_URL` variable is no longer needed.

## Check and build

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check JavaScript and React Hooks |
| `npm run typecheck` | Check TypeScript |
| `npm test` | Build the production app against the local fixture, then run browser tests |
| `npm run build` | Build against the configured WordPress backend |
| `npm start` | Serve the production build |

Install the test browser once before running `npm test`:

```sh
npx playwright install chromium --only-shell
```

The tests use ports 3217 and 4010. They cover page rendering, posts, gallery navigation, image loading, missing products, server-rendered styles, and WooCommerce session handling. Test output stays in `test-results/`.

A production build needs a reachable WordPress backend because the category and product pages fetch data during the build. Deploy the app to a host that supports Next.js server rendering and API routes. The old GitHub Pages deployment command cannot serve these routes.

The local preview and tests set `EDISHUB_LOCAL_PREVIEW=1` to serve fixture images directly. Leave this variable unset when you build for deployment so Next.js optimizes images.
