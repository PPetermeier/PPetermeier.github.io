import { execSync } from 'node:child_process';

// The last commit dates the published content; fall back to the build date outside git.
const commitDate = (() => {
  try {
    return execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return '';
  }
})();

const datetime = commitDate || new Date().toISOString().slice(0, 10);

export const siteUpdated = {
  datetime,
  label: new Date(`${datetime}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
} as const;
