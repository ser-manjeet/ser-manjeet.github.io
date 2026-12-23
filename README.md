# Portfolio
Next.js, React, TypeScript, Tailwind CSS and Vitest.

## Run locally (Node 22.12 or newer)
    npm install
    npm run dev     # http://localhost:3000
    npm test

## Publish
1. Create a public repository named `ser-manjeet.github.io`.
2. In Settings > Pages, set Source to "GitHub Actions".
3. In this folder:

       git init -b main
       git add .
       git commit -m "Add portfolio"
       git remote add origin https://github.com/ser-manjeet/ser-manjeet.github.io.git
       git push -u origin main

Edit your content in `app/data.ts` and `app/page.tsx`.
