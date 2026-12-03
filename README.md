# Kashif Ansari — Interactive Engineering Portfolio

A responsive, multi-page personal portfolio for AI systems engineering, cybersecurity, backend architecture, and full-stack product engineering. The profile, project descriptions, achievements, education, and credentials are based on the résumé supplied for this build.

## Experience and features

### Visual system
- Dark-first editorial design with persistent light/dark theme switching.
- System-font typography; no remote font request is required.
- Animated hero typography and rotating engineering-role descriptor.
- Custom CSS depth, lighting, orbital and grid treatments, section transitions, and project-specific system illustrations.
- Animated discipline ticker, reading progress indicator, and floating section navigator on larger screens.

### 3D and motion
- Three.js 3D hero field with a metallic central core, wireframe shells, orbital rings, satellites, connected node mesh, and a particle field.
- Pointer-reactive camera/scene movement and an interactive focus/collapse control.
- Three.js is loaded as a separate client-side chunk; the hero has a CSS visual fallback.
- Rendering pauses when the scene leaves the viewport or the document is hidden.
- Frame rate and pixel ratio are capped; coarse-pointer and low-memory devices use a lighter scene.
- WebGL resources, observers, listeners, and animation frames are cleaned up on unmount.
- `prefers-reduced-motion` is respected across motion, scroll, and CSS animation behavior.

### Navigation and interactions
- Responsive navigation, route-entry transitions, a pointer-magnetic primary CTA, and a keyboard-accessible `Ctrl/Cmd + K` command palette.
- Command palette supports search, arrow-key selection, Enter, Escape, focus restoration, and focus trapping.
- Theme preference is persisted when browser storage is available.
- Fine-pointer cursor lens that does not replace the native cursor or intercept input.
- Project gallery with search, discipline filters, grid/list layout, 3D pointer tilt, and spotlight response.
- Individual statically generated case-study pages for all five résumé projects, with architecture flows, security considerations, measurement caveats, external project links, and share/copy-link actions.
- Interactive six-domain capability constellation, selectable skills, project evidence links, and copy-toolkit action.
- Floating section rail with active-section indication and a back-to-top control.

### Interactive engineering studio
- Selectable architecture flows for email threat detection, zero-trust identity, and feedback-driven LLM improvement.
- Click individual architecture nodes to inspect responsibilities, boundaries, and engineering considerations.
- Browser-only email triage sandbox with sample messages, an editable input, a deterministic heuristic score, and an explanation of triggered signals.
- The triage sandbox is intentionally illustrative. It does **not** call the BERT model, a backend API, a URL reputation service, or any external model. It must not be represented as a real email-security product or a safety verdict.

### Portfolio utilities
- Read-only command interface (`help`, `about`, `skills`, `projects`, `contact`, `github`, `linkedin`, `resume`, `clear`). It is not a shell and cannot execute system commands.
- Direct email, GitHub, LinkedIn, and résumé links.
- Metadata, Open Graph image, favicon, web manifest, sitemap, robots route, and custom not-found page.
- No analytics/tracking service is configured.

## Technology

- Next.js `16.4.6`
- React / React DOM `19.3.1`
- Motion `14.14.0`
- Three.js `0.187.0`
- TypeScript `^5.9.3`
- Node.js `22` or later; npm `10` or later

All listed versions are pinned or range-constrained in `package.json`. The 3D dependency is isolated from the initial server-rendered page through a dynamic client import.

## Run locally on Windows, macOS, or Linux

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

On Windows, run `start-portfolio.bat` or `start-portfolio.ps1` from the extracted project folder if preferred.

## Verify a production build

```bash
npm run typecheck
npm run build
npm run start
```

The source was syntax-checked during generation. A dependency-installed production build could not be executed in the generation environment because its package registry connection was unavailable. Run the commands above after `npm install` on your machine and resolve any environment-specific output before deployment.

## Deploy

1. Create a new empty GitHub repository.
2. Extract this project and open a terminal in the project directory.
3. Initialize and push the repository:

```bash
git init
git add .
git commit -m "Build Kashif Ansari interactive engineering portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

4. Import the repository into Vercel or another Node.js hosting provider.
5. Set `NEXT_PUBLIC_SITE_URL` to your actual public website origin after configuring your domain. Do not leave the localhost fallback in production if you need canonical and sitemap URLs to use the public domain.

## Content and configuration

- `src/content/site.ts` — profile, capabilities, projects, metrics, case-study content, experience, education, certifications, achievements, and principles.
- `src/app/globals.css` — theme tokens, component styling, animations, effects, and responsive layouts.
- `src/components/ThreeField.tsx` — Three.js scene and rendering/performance controls.
- `src/components/EngineeringStudio.tsx` — architecture explorer and local email-triage demonstration.
- `src/components/SiteHeader.tsx` — navigation, theme preference, reading progress, and command palette.
- `.env.example` — public site URL configuration.

Add or edit project data in `src/content/site.ts`; case-study routes are generated from that array.

## Accuracy and publishing checklist

- Project metrics are presented as reported results from the supplied résumé, not independently audited benchmarks. Keep evaluation splits, datasets, scripts, load-test configuration, and measurement definitions available to support them.
- The healthcare project is presented as an engineering portfolio project, not as a clinically validated medical device.
- Review every live deployment and GitHub repository URL before publishing; the links were transcribed from the résumé and were not independently audited during this build.
- The contact action opens the visitor's email application. No server-side contact form or email-delivery service is configured.
- Confirm the résumé PDF is the version you want to publish before deploying.
- Replace the default site URL with your real domain before launch.
