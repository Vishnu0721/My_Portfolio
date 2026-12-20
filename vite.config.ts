import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function getBuildMetadata() {
  let version = '1.0.0';
  try {
    const pkg = JSON.parse(readFileSync('./package.json', 'utf8')) as { version?: string };
    if (pkg.version) version = pkg.version;
  } catch {
    // Fallback to default version
  }

  let gitCommit = 'local';
  try {
    const rev = execSync('git rev-parse --short HEAD', {
      stdio: ['ignore', 'pipe', 'ignore'],
      encoding: 'utf8',
    }).trim();
    if (rev) gitCommit = rev;
  } catch {
    // Not a git checkout or git unavailable
  }

  const buildDate = new Date().toISOString().slice(0, 10);
  return { version, gitCommit, buildDate };
}

const buildMeta = getBuildMetadata();

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(buildMeta.version),
    __BUILD_DATE__: JSON.stringify(buildMeta.buildDate),
    __GIT_COMMIT__: JSON.stringify(buildMeta.gitCommit),
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
