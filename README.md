# Duke Fitness Club — Premium Multi-Page Website

A cinematic, editorial React/Vite concept for **DUKE FITNESS CLUB — GET FIT WITH DUKE**.

## 1. Project overview

This is a multi-page client presentation website with:
- Premium cinematic homepage
- Philosophy / About page
- Interactive Training Lab
- Trainer directory + dynamic profiles
- Interactive monthly/yearly membership selector
- Duke AI front-end demo plan builder
- Day Access selector
- Working client-side contact form
- Location / map-ready page
- Animated mobile navigation
- Desktop custom cursor
- Framer Motion page/section transitions
- Centralized content/data
- Responsive mobile/tablet/desktop layouts
- 404 page

## 2. Installation

Requirements:
- Node.js 18+
- npm

```bash
npm install
```

## 3. Run locally

```bash
npm run dev
```

## 4. Production build

```bash
npm run build
```

Output directory:

`dist`

Preview it with:

```bash
npm run preview
```

## 5. Render deployment

Create a Static Site on Render.

Build Command:

```bash
npm install && npm run build
```

Publish Directory:

```text
dist
```

`public/_redirects` is included so direct SPA routes can be rewritten to `/index.html` on static hosts that support `_redirects`.

For Render, if history fallback is not automatically enabled for the chosen static configuration, add a rewrite rule:

- Source: `/*`
- Destination: `/index.html`
- Action: Rewrite

## 6. Replace the logo

Current demo logo:

`public/images/logo.jpg`

Replace that file with the real Duke logo, keeping the same filename, or update:

`src/data/site.js`

inside the `images.logo` value.

## 7. Replace founder / team image

The current presentation uses the supplied team photo in the Behind the Idea section.

If the real founder portrait is supplied, add:

`public/images/founder.jpg`

and update:

`src/data/site.js`

so `images.founder` points to it. Then use `images.founder` in the Behind the Idea section.

## 8. Replace gym imagery

Current client-supplied images:

- `public/images/gym-interior-01.jpg`
- `public/images/gym-interior-02.jpg`
- `public/images/gym-interior-03.jpg`
- `public/images/team.jpg`

Replace these files directly or update the references in:

`src/data/site.js`

## 9. Edit trainer data

Open:

`src/data/trainers.js`

Trainer fields include:
- slug
- name
- role
- experience
- specialties
- bio
- philosophy
- quote
- image

Demo profiles are intentionally marked as editable/demo content.

## 10. Edit programs

Open:

`src/data/programs.js`

Change names, descriptions, difficulty, focus and example weeks there.

## 11. Edit membership pricing

Open:

`src/data/memberships.js`

Change monthly/yearly prices, labels, descriptions and features there.

Day-pass pricing is in the same file.

## 12. Edit contact information

Open:

`src/data/site.js`

Change:
- location
- hours
- email
- phone
- social links
- creator information

## 13. Customize branding

Global design tokens are near the top of:

`src/styles/globals.css`

Main variables:
- `--black`
- `--ink`
- `--white`
- `--muted`
- `--line`
- `--lightline`

Typography uses:
- Barlow Condensed — display
- Inter — body

## 14. Important demo-content note

This project deliberately does not invent real credentials, certifications or verified achievements. Replace all `[EDITABLE ...]` content and demo trainer details with the client's confirmed information before launch.

The Duke AI feature is a front-end demonstration. It does not call a real AI service.

The contact form demonstrates validation and success UI only. It does not send an email until connected to a backend/email provider.

The location page includes a map integration placeholder rather than a fake map.

## 15. GitHub

Do not commit:

`node_modules/`

The project is structured so the following can be committed:

`package.json`
`vite.config.js`
`index.html`
`public/`
`src/`
`README.md`

## 16. Routes

- `/`
- `/about`
- `/programs`
- `/trainer`
- `/trainers/:slug`
- `/membership`
- `/ai-plan`
- `/day-pass`
- `/contact`
- `/location`
- `*` → 404

## 17. Client asset system

All supplied client imagery is centralized under:

`public/images/`

Content references are centralized in:

`src/data/site.js`

This makes the visual assets easy to swap during the client handoff.
