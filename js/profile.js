export default {
  first: 'Pushkar',
  name: 'Pushkar Biswas',
  role: 'Full-stack developer',
  goal: 'Software engineering internships',
  skills: 'TypeScript, JavaScript, React, Node.js, C, REST APIs, Google Cloud, Git and Vite',
  degree: 'Computer Science & Engineering',
  user: 'Pushkar555E',
  host: 'pushkar-port',
  mail: 'pushkarbusiness05@gmail.com',
  profile: 'https://www.skills.google/public_profiles/0bf53d26-b063-4304-bab5-7b7240ff364e',
  lab: 'Build lab',
  bio: 'I build web applications that turn complex choices into clear next steps, from comparing careers to understanding spending.',
  work: [
    {
      title: 'Career AI',
      url: '/pages/case-career.html',
      stack: 'TypeScript · Vercel',
    },
    {
      title: 'Finance Tracker',
      url: '/pages/case-finance.html',
      stack: 'JavaScript · Client state',
    },
    {
      title: 'Weather Prototype',
      url: '/pages/case-weather.html',
      stack: 'JavaScript · REST API',
    },
  ],
  availability: 'Open to internships',
  resume: '/Pushkar-Biswas.html',
  pdf: '/Pushkar-Biswas.pdf',
  count: 114,
  projects: [
    ['Career AI', '/pages/case-career.html'],
    ['Finance Tracker', '/pages/case-finance.html'],
    ['Growth Marketing Project', '/pages/case-growth.html'],
    ['Developer portfolio', '/pages/case-portfolio.html'],
    ['Tube', '/pages/case-tube.html'],
    ['Weather Prototype', '/pages/case-weather.html'],
    ['Movie App', '/pages/case-movie.html'],
    ['Sike', '/pages/case-sike.html'],
    ['Nextgen Speed Test', '/pages/case-speed.html'],
  ],
  descriptions: {
    'Career AI':
      'TypeScript · Vercel · I used typed filters to compare interests with role requirements. The comparison and study plan read the same skill list so a change to one selection updates both views.',
    'Finance Tracker':
      'JavaScript · Client state · I separated ledger updates from chart rendering. The dashboard calculates summaries from the current entries instead of storing a second set of balances that could drift.',
    'Growth Marketing Project':
      'JavaScript · Responsive UI · I split the landing page into reusable sections with a consistent heading hierarchy. Navigation targets the same sections at every screen size.',
    'Developer portfolio':
      'Vite · ES modules · I separated page content from shared interactions. The command palette runs locally and the contact form sends only after validation. Each case study has its own indexable URL.',
    Tube: 'TypeScript · Media UI · I split search, results and playback into typed views. The grid preserves thumbnail proportions as the number of columns changes.',
    'Weather Prototype':
      'JavaScript · REST API · I separated city lookup from rendering and handled loading and invalid searches independently. Current conditions and the five-day forecast use the same location.',
    'Movie App':
      'JavaScript · Fetch API · I kept the query separate from the poster template. Successful results use a responsive grid while empty results and request failures have their own messages.',
    Sike: 'CSS Grid · JavaScript · I used CSS Grid for the main composition and small DOM transitions for individual controls. This keeps layout decisions in CSS.',
    'Nextgen Speed Test':
      'JavaScript · Performance API · I separated round-trip timing from transfer speed. Browser timings include network and server conditions, so each result describes one sample.',
  },
};
