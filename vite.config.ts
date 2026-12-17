import { existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const PUBLIC_RESUME_REL = 'public/resume/Gokulakrishnan_K_Resume_Public.pdf';
const PUBLIC_RESUME_URL = '/resume/Gokulakrishnan_K_Resume_Public.pdf';

function getResumeMeta() {
  const fullPath = resolve(__dirname, PUBLIC_RESUME_REL);
  if (existsSync(fullPath)) {
    const { size } = statSync(fullPath);
    const kb = Math.max(1, Math.round(size / 1024));
    return {
      available: true,
      url: PUBLIC_RESUME_URL,
      sizeBytes: size,
      sizeLabel: `${kb} KB`,
    };
  }
  return {
    available: false,
    url: null,
    sizeBytes: 0,
    sizeLabel: '',
  };
}

export default defineConfig(({ command, isSsrBuild }) => {
  const resumeMeta = getResumeMeta();
  const buildDateIso = new Date().toISOString().slice(0, 10);

  if (command === 'build' && !isSsrBuild) {
    if (!resumeMeta.available) {
      console.warn(
        `\n[RESUME WARNING] Public resume PDF not found at "${PUBLIC_RESUME_REL}".\n` +
          `  -> Rendering "View LinkedIn profile" fallback CTA instead of a dead download link.\n` +
          `  -> See docs/CONTENT_GUIDE.md for instructions on supplying a sanitized public PDF.\n`,
      );
    }

    const rawSiteUrl = process.env.VITE_SITE_URL?.trim();
    if (!rawSiteUrl) {
      if (process.env.REQUIRE_SITE_URL === 'true') {
        throw new Error(
          '[SEO ERROR] VITE_SITE_URL is required when REQUIRE_SITE_URL=true. Set VITE_SITE_URL to your production origin (e.g. https://yourdomain.com).',
        );
      }
      console.warn(
        '\n[SEO WARNING] VITE_SITE_URL is not set. Canonical URLs, absolute og:url tags, and sitemap.xml entries will be omitted.\n',
      );
    }
  }

  return {
    plugins: [tailwindcss(), react()],
    define: {
      __BUILD_DATE__: JSON.stringify(buildDateIso),
      __RESUME_META__: JSON.stringify(resumeMeta),
    },
    build: {
      sourcemap: false,
    },
  };
});
