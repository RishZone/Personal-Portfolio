# Rishabh Chaudhary – Portfolio (React + TypeScript + Vite)

## Run locally
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # outputs dist/
    npm run preview

## Edit content
Text, links and projects live in `src/data.ts`. Replace the resume at `public/Rishabh_Chaudhary_Resume.pdf`.

## Contact form
It validates input, then opens the visitor's email app addressed to you (no backend or env vars needed).
For direct delivery, swap the `submit` handler in `src/App.tsx` for a Formspree/EmailJS call.

## Deploy
Vercel/Netlify: build command `npm run build`, output directory `dist`.
GitHub Pages: set `base: "/<repo>/"` in `vite.config.ts`, build, publish `dist/`.
