# Diego McCullough — Portfolio

Internship-ready personal portfolio built with React, Vite, and Tailwind CSS. Deploy-ready for Vercel.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Content & links

- Profile copy: `src/data/profile.js`
- Experience: `src/data/experience.js`
- Skills: `src/data/skills.js`
- Project case studies: `src/data/projects.js`
- URLs / media: `src/data/links.js`

CollegeSwipe technical walkthrough video stays hidden until `COLLEGESWIPE_WALKTHROUGH_VIDEO_SRC` (or a YouTube id via `VideoDemo`) is set.

## Résumé

Place the PDF at:

```
public/McCullough_Diego_Resume.pdf
```

## Deploy

Push to GitHub and import at [vercel.com/new](https://vercel.com/new). `vercel.json` already targets the Vite `dist` output.
