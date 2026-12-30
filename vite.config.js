import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { defineConfig } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default defineConfig({
  preview: { open: false },
  worker: { format: 'es' },
  build: {
    rollupOptions: {
      input: {
        future: resolve(__dirname, 'pages/workspace.html'),
        'lab': resolve(__dirname, 'pages/lab.html'),
        'recruiter': resolve(__dirname, 'pages/recruiter.html'),
        'case-aspira': resolve(__dirname, 'pages/case-aspira.html'),
        'case-career': resolve(__dirname, 'pages/case-career.html'),
        'case-finance': resolve(__dirname, 'pages/case-finance.html'),
        'case-growth': resolve(__dirname, 'pages/case-growth.html'),
        'case-portfolio': resolve(__dirname, 'pages/case-portfolio.html'),
        'case-tube': resolve(__dirname, 'pages/case-tube.html'),
        'case-weather': resolve(__dirname, 'pages/case-weather.html'),
        'case-movie': resolve(__dirname, 'pages/case-movie.html'),
        'case-sike': resolve(__dirname, 'pages/case-sike.html'),
        'case-speed': resolve(__dirname, 'pages/case-speed.html'),
        main:     resolve(__dirname, 'index.html'),
        about:    resolve(__dirname, 'pages/about.html'),
        skills:   resolve(__dirname, 'pages/skills.html'),
        projects: resolve(__dirname, 'pages/projects.html'),
        blog:     resolve(__dirname, 'pages/blog.html'),
        journey:  resolve(__dirname, 'pages/journey.html'),
        contact:  resolve(__dirname, 'pages/contact.html'),
        notFound: resolve(__dirname, 'pages/404.html'),
      },
    },
  },
});
