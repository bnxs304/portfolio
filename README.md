# Bianca Miller portfolio

Personal site for graduate software engineering applications.

Recruiters can open `/recruiter` for a conventional profile with CV, education, flagship projects, GitHub, LinkedIn, and a connect form. `/universe` holds the interactive 3D scene. `/stack` is Stack the tech: build a tower and don't let it fall. The rest of the site holds case studies, engineering decision logs, and an optional constellation map.

## Run locally

```bash
npm install
npm run dev
```

The development server uses [http://localhost:5190/](http://localhost:5190/).

## Test and build

```bash
npm test
npm run build
npm run preview
```

## Where to update content

- Profile, projects, decision logs, education, and timeline: `src/data/site.js`
- Downloadable CV: `public/Bianca-Miller-CV.pdf`
- Contact links: GitHub, LinkedIn, and email in `src/data/site.js`

API keys are not stored in this repository. Live project secrets stay in those projects' own environment settings.

## Launch notes

A custom domain and public deployment are still to be added. After a domain exists, add a sitemap with absolute URLs.
