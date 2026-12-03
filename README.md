# Kashif Ansari — Engineering Portfolio

A complete, responsive personal portfolio built with Next.js App Router, React, TypeScript, Motion, and Three.js. The content is based on the résumé supplied for this build.

## What is included

- Editorial dark-first visual system with an optional light theme.
- Interactive 3D network hero with a CSS fallback, responsive rendering, visibility pausing, pointer influence, reduced-motion handling, and proper WebGL resource cleanup.
- Responsive navigation and a `Ctrl/Cmd + K` command palette.
- Project gallery with working discipline filters.
- Five individual, statically generated engineering case studies.
- Interactive six-domain capability explorer with skills and project evidence.
- Limited portfolio command interface (`help`, `about`, `skills`, `projects`, `contact`, `github`, `linkedin`, `resume`, `clear`). It is not a shell and does not execute system commands.
- Experience, education, achievements, and certification sections.
- Direct email contact, GitHub, LinkedIn, résumé download, sitemap, robots route, metadata, and social preview graphic.
- Responsive layouts and `prefers-reduced-motion` support.

## Requirements

- Node.js 22 or later
- npm 10 or later

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

On Windows, you can also run `start-portfolio.bat` or `start-portfolio.ps1` from the extracted project folder.

## Production verification

```bash
npm run typecheck
npm run build
npm run start
```

## Deploy

The project is ready to deploy to Vercel or another Node.js hosting provider.

1. Create a new empty GitHub repository.
2. Extract this project folder.
3. In the extracted folder, initialize Git and push the code:

```bash
git init
git add .
git commit -m "Build Kashif Ansari engineering portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

4. Import the repository into Vercel and deploy.
5. Set `NEXT_PUBLIC_SITE_URL` to the real public site origin, for example `https://your-domain.example`, after you have configured your domain. Do not leave the localhost fallback in production if you want absolute canonical and sitemap URLs.

## Content updates

Most editable portfolio content lives in:

- `src/content/site.ts` — profile, skills, projects, metrics, experience, education, certifications, achievements, principles.
- `src/app/globals.css` — design tokens, styling, responsive behavior, and themes.
- `src/components/ThreeField.tsx` — Three.js hero scene.

Project case studies are generated from the `projects` array in `src/content/site.ts`. Add a project there and its detail route is generated automatically.

## Important content and measurement notes

- Project descriptions, links, metrics, education, experience, certifications, and achievements were transcribed from the supplied résumé.
- Performance and accuracy metrics are explicitly presented as reported project results. Each detailed case study includes a note about the supporting evaluation evidence that should accompany the claim.
- Clinical AI work is described as a portfolio project and not as a clinically validated medical device.
- Replace the default site URL with the actual custom domain only after it exists.
- Review every live demo and source link before publishing; links were taken from the résumé and were not independently audited as part of this local build.

## Design notes

The visual system uses custom CSS rather than a large component library. Motion powers entrance, filter, and capability transitions; Three.js is isolated to the hero so the rest of the site remains usable when WebGL is unavailable or reduced motion is requested.
