import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// On GitHub Actions the site is served from https://<user>.github.io/<repo>/,
// so assets must be prefixed with the repository name. Locally we serve from '/'.
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || 'FASTgo_web';

export default defineConfig({
  base: isGithubActions ? `/${repoName}/` : '/',
  plugins: [react(), tailwindcss()],
});
