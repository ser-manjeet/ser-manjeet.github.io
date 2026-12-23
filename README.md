# Portfolio
Next.js, React, TypeScript, Tailwind CSS and Vitest.

## Run locally (Node 22.12 or newer)
    npm install
    npm run dev     # http://localhost:3000
    npm test

## Publish
Push changes to `main`. GitHub Actions builds the static site and publishes it to
the `master` branch, which is configured as this repository's GitHub Pages source.
The portfolio is available at <https://ser-manjeet.github.io/>.

Edit your content in `app/data.ts` and `app/page.tsx`.
