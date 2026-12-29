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

The contact form posts to the public Formspree endpoint in pages/contact.html. Manage the verified notification recipient in Formspree. The displayed email link is independent of this setting.

## Portfolio tools

Use `npm run editor` to edit the profile, case study summaries, skills, and verified career entries locally. It listens only on 127.0.0.1. Review the JSON changes and publish them through Git. The downloadable PDF remains a separate document.

The workspace includes job matching, printing, a multilingual topic guide and motion controls. Speech input depends on the browser and may use its speech service. Job text stays in memory. Offline access starts after service worker installation. Live GitHub data, first-time WebAssembly tools and form submissions require a connection.

Run `npm run refresh` to refresh public snapshots, then `npm run build`. The weekly GitHub workflow requires permission to update the two snapshots on main. Run `npx playwright install chromium`, `npm test` and `npm run audit:performance` for local checks. Audit output goes to reports/. Runtime logs include anonymous LCP and INP in milliseconds, CLS in thousandths and counts of script errors. The site never sends exception details or user text in these events.

Use Ctrl or Command + K to search. The recruiter overview lives at /pages/recruiter.html and the interactive demos at /pages/lab.html.

- Update availability in content/profile.json using the editor. Add only confirmed dates.
- js/credentials.json holds a snapshot of public Google Skills titles, dates and IDs. Update the displayed total when refreshing it. js/repositories.json is a dated fallback for the public GitHub API.
- The guide ranks curated examples locally. Questions stay in the browser.
- The production domains send page names to /api/visit. Filter Vercel runtime logs for pageview to see counts within log retention. No visitor identifier, query string or message is included in the event. DNT and GPC opt out. Setting VITE_WEB_ANALYTICS to enabled switches to Vercel Web Analytics if enabled for the project.
