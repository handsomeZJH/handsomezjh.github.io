import { defineConfig } from 'astro/config';

const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? 'handsomezjh/handsomezjh.github.io').split('/');
const account = owner.toLowerCase();
const userSite = repo.toLowerCase() === `${account}.github.io`;

export default defineConfig({
  site: `https://${account}.github.io`,
  base: userSite ? '/' : `/${repo}`,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
