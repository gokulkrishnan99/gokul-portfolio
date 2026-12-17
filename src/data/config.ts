import { formatExperienceLabel } from '../lib/experience';

export interface SiteConfig {
  features: {
    enterpriseCaseStudy: boolean;
    cloudflareWebAnalyticsToken: string | null;
  };
  resume: {
    available: boolean;
    url: string | null;
    sizeBytes: number;
    sizeLabel: string;
  };
  buildDate: string;
  experienceLabel: string;
  siteUrl: string | null;
  repoUrl: string;
  repoFiles: {
    workflowPath: string;
    testReportPath: string;
  };
}

function normalizeSiteUrl(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

const buildDate = typeof __BUILD_DATE__ !== 'undefined' ? __BUILD_DATE__ : '2026-12-18';
const resumeMeta =
  typeof __RESUME_META__ !== 'undefined'
    ? __RESUME_META__
    : { available: false, url: null, sizeBytes: 0, sizeLabel: '' };

export const siteConfig: SiteConfig = {
  features: {
    enterpriseCaseStudy: true,
    cloudflareWebAnalyticsToken: null,
  },
  resume: resumeMeta,
  buildDate,
  experienceLabel: formatExperienceLabel(buildDate),
  siteUrl: normalizeSiteUrl(import.meta.env.VITE_SITE_URL),
  repoUrl: 'https://github.com/gokulkrishnan99/gokul-portfolio',
  repoFiles: {
    workflowPath: '.github/workflows/ci.yml',
    testReportPath: 'docs/TEST_REPORT.md',
  },
};
