# Piyush Singh's portfolio

A React and TypeScript portfolio built with Vite. Includes the current skills,
project links, experience timeline, and one photo for each experience.

## Development

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:3000).

## Checks and production build

```sh
npm test
npm run build
npm run preview
```

The build runs strict TypeScript checks and generates `build/`. Deploy that
folder with a static host. Generated output and `node_modules/` are ignored by
Git; edit source files, then rebuild. `npm test` checks rendered content, local
images, project links, skill categories, and section navigation. It does not
replace browser visual testing.

Use `npm run format` to format the maintained source files. `src/index.css` is
the original precompiled utility stylesheet, retained for the existing design;
write app-specific CSS in `src/site.css` or the relevant component stylesheet.

## Updating the portfolio

| Content                                   | File                             |
| ----------------------------------------- | -------------------------------- |
| Experience titles, dates, bullets, photos | `src/data/experiences.ts`        |
| Project descriptions, technologies, links | `src/data/projects.ts`           |
| Skill categories and logos                | `src/data/skills.ts`             |
| Introduction and capabilities             | `src/components/About.tsx`       |
| Hero and navigation                       | `src/components/Hero.tsx`        |
| Contact details                           | `src/components/Contact.tsx`     |
| Experience photos                         | `public/experience/`             |
| Local technology logos                    | `public/logos/`                  |
| Downloadable resume                       | `public/resume/Piyush_Singh.pdf` |

Replace the PDF at the same path to update both the View Resume and Download
PDF links. The Resume navigation item leads to the section above Contact.

`src/App.tsx` composes the sections. Each section has one active component;
there are no parallel legacy versions of the portfolio content.

Experience photos use their native aspect ratios. Set `src`, `alt`, `width`,
and `height` on each experience's `photo` object. The original uploaded photos
remain unchanged; the hero portrait is resized for the web with transparency
preserved.

## Motion

`src/motion.css` controls scroll entrances and hover treatments. Add
`data-reveal="up"`, `"heading"`, or `"photo"` to an element, with an optional
`data-reveal-delay` in milliseconds (capped at 300). Add `data-hover-card` for
the cursor highlight. `src/lib/motion.ts` uses one IntersectionObserver,
unobserves elements after their first entrance, and cleans up on unmount.

Content remains visible without observer support, when reduced motion is
requested, and when printing. Keyboard focus reveals the enclosing content.
Hover effects only run for a fine pointer; scrolling uses the native browser
behavior. No animation dependencies are required.
