# CLAUDE.md: Pranav Ambre Portfolio

Single source of truth for this project. Update after every approved step.

## Project overview
- Multi-page personal portfolio presenting Pranav Ambre as a Software Developer.
- Audience: recruiters, hiring managers, technical professionals.
- Goal: identity, strengths, best projects, achievements, resume and contact are quick to find.

## Working rules (mandatory)
- One phase or task at a time. Explain goal, files, functionality and outcome, then wait for approval.
- After each step: provide complete code, ask Pranav to test, update this file, stop.
- COMPLETED only after Pranav confirms testing. Other statuses: IN PROGRESS, PENDING, BLOCKED.
- Use only supplied information. Never invent experience, statistics, achievements or links. Ask.
- Every button and link must work. No placeholder features presented as complete.
- Never silently change unrelated files. Preserve working functionality. Find the real cause of errors.
- Explanations in simple language, with exact file paths and install commands.
- Never delete recorded decisions.

## Technology stack (approved)
- Next.js App Router, React, TypeScript
- SCSS Modules (no Tailwind)
- GSAP + ScrollTrigger (scroll), Motion (interactions, page transitions), Lenis (smooth scroll)
- Lucide React for UI icons; own SVGs for GitHub and LinkedIn
- Contact form: server-side handler + Resend, validated with Zod
- Project content: typed data files, no CMS
- Deployment: Vercel

## Pages
Home `/`, About `/about`, Projects `/projects`, Project detail `/projects/[slug]`,
Achievements `/achievements`, Contact `/contact`

- Home: hero (photo, resume, socials, CTA), short about, featured projects, skills, achievements, contact CTA
- About: introduction, journey, education, skills, internship, interests
- Projects: introduction, gallery, category filters, detail pages (overview, problem, solution, features,
  stack, contribution, challenges, screenshots, GitHub, live)
- Achievements: introduction, hackathons, competitions, certifications
- Contact: introduction, details, validated working form, social links

## Project structure
```
portfolio/
  CLAUDE.md            this file
  package.json         scripts and pinned dependencies
  package-lock.json    locked dependency tree
  tsconfig.json        strict TypeScript, `@/*` maps to `src/*`
  next.config.ts       Next.js settings
  eslint.config.mjs    lint rules
  .gitignore
  src/app/
    layout.tsx         root layout and default metadata
    globals.scss       minimal reset (tokens come in Phase 2)
    page.tsx           Home (route only)
    about/page.tsx     route only
    projects/page.tsx  route only
    achievements/page.tsx  route only
    contact/page.tsx   route only
```
Planned as needed: `src/components`, `src/data`, `src/hooks`, `src/lib`, `src/styles`, `public`.

## Environment
- Developer OS: Windows. Developer Node.js: v22.23.2

## Technical decisions
- App Router with Server Components by default
- Installed: next 16.5.3, react and react-dom 19.3.1, sass, TypeScript 5, ESLint 9
- TypeScript 5 and ESLint 9 chosen over newer majors to stay on a compatible toolchain for Next.js tooling.
  npm reports ESLint 9 as no longer supported; revisit in Phase 10.
- GSAP, Motion, Lenis, Lucide, Resend and Zod are installed only in the phase that first uses them
- Commands: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`

## Design guidelines (approved direction)
- Light theme, based on the portrait: cool grey backdrop, navy suit, striped shirt.
- Colors: paper #F7F8F9, backdrop #CBCBCB (match exactly to photo), ink #141A2E,
  navy #232C52, stripe blue #5565A8
- Type: Bricolage Grotesque (headings), Instrument Sans (body), via next/font
- Signature element: portrait backdrop runs to the page edge as part of the hero layout
- Spacing: 4px base scale. Small radii, few shadows. No decorative gradients or glassmorphism.
- Motion: subtle and sparing; respect prefers-reduced-motion; clean up GSAP and listeners.
- Responsive: mobile-first; check mobile, tablet, laptop, desktop.
- Quality: semantic HTML, accessibility, metadata, Server Components by default.

## Verified content (from resume)
- Email: pranavambre9579@gmail.com (phone display: awaiting decision)
- B.E. Information Technology, JSPM's Jayawantrao Sawant College of Engineering, Pune, 2025 to present, CGPA 9.05
- Diploma in IT, Amrutvahini Polytechnic, Ahmednagar, 2022 to 2025, 90.19%
- Internship: Innovatus Technologies, Full Stack Development Intern; Core Python and Java Full Stack;
  built an Automatic Question Paper Generation System in Java
- Skills: Java, JavaScript, SQL, Python (basic); HTML, CSS, Tailwind CSS, React.js, Node.js, Express.js,
  REST APIs; MySQL, MongoDB; Git, GitHub, Postman, Vercel, Render; Gemini API, OpenAI API,
  Groq/Grok (confirm), Prompt Engineering; DSA (Java), DBMS, OS, Computer Networks
- Project: Barber Queue Management System (React, Vite, Tailwind, Node, Express, MySQL, JWT, SSE, Cloudinary, Groq)
- Project: SigmaGPT (React, Vite, Node, Express, MongoDB, Mongoose, Gemini API, JWT, Passport.js; Vercel, Render)
- Winner, state-level project competition
- Smart India Hackathon 2026 internal hackathon winner
- Full Stack Web Development Certification, Apna College

## Assets
- Portrait: WhatsApp_Image_2026-05-25_at_12_09_22_AM.jpeg (grey background)
- Resume PDF: not received

## Development progress
| Phase | Status |
|---|---|
| 0. Research and design planning | COMPLETED (approved) |
| 1. Project setup | IN PROGRESS (built; awaiting Pranav's test) |
| 2. Design system | PENDING |
| 3. Navbar and Footer | PENDING |
| 4. Home | PENDING |
| 5. About | PENDING |
| 6. Projects | PENDING |
| 7. Achievements | PENDING |
| 8. Contact | PENDING |
| 9. Animations and interactions | PENDING |
| 10. Testing, optimization, deployment | PENDING |

Phase 1 files created: all files listed under Project structure.
Checked on Linux, Node 22.24.0: install, lint, typecheck, production build; all five routes return 200.
Not yet tested on Windows.

## Known issues / missing information
- LinkedIn profile could not be read. Supplied URL: linkedin.com/in/pranav-ambre- (may be truncated)
- Reference site https://www.patilsham.in read as text only; its visuals were not seen
- Missing: GitHub, project repo and live URLs, full LinkedIn URL, resume PDF, screenshots
- Missing: internship dates, competition name/date/project, certificate date and link, SIH national round result
- Missing: project problem statements, personal contribution, challenges, team size
- Missing: developer journey, interests, career goal

## Next step
Pranav runs the project on Windows and confirms all five URLs open.
Then Phase 2 (design system): explain first, wait for approval. Expected files:
`src/styles/` (colors, type scale, spacing, breakpoints), `src/app/globals.scss`, `src/app/layout.tsx` (fonts).
Missing content details above do not block Phase 2.
