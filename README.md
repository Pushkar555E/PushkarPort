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

The default form opens a prefilled draft in the visitor’s email app. The visitor must send it there. The public recipient is set in index.html and pages/contact.html. VITE_CONTACT_EMAIL overrides the address when JavaScript is enabled.

For direct delivery, set VITE_FORMSPREE_ID to a verified public form ID or https://formspree.io/f/ URL and rebuild. Never use private keys in VITE_ variables.
