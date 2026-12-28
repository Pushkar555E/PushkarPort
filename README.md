# Pushkar Biswas — Developer Portfolio

Personal developer portfolio for **Pushkar Biswas**, built with HTML5, CSS3, Vanilla JavaScript (ES Modules), and Vite, deployed at [https://pushkar-port.vercel.app/](https://pushkar-port.vercel.app/).

## Pages

- `index.html` — Home (Hero, coding footprint, selected work, portfolio gateway)
- `pages/about.html` — About Me & Core Values
- `pages/skills.html` — Technical Skill Map
- `pages/projects.html` — Filterable Project Showcase
- `pages/blog.html` — Tech & Developer Log
- `pages/journey.html` — Learning Timeline & Goals
- `pages/contact.html` — Contact Channels & Message Form
- `pages/404.html` — Custom Not Found Page

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Contact delivery

Set VITE_FORMSPREE_ID to the public identifier of a verified Formspree form in the build environment. Optionally set VITE_CONTACT_EMAIL to the public contact address. Rebuild after changing either variable. Never put secrets in VITE_ variables. Without a form ID, the page offers clipboard drafting and a LinkedIn link. Before publishing, check the generated résumé and replace it under public/ when needed.
