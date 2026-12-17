import { siteConfig } from '../data/config';
import { profile } from '../data/profile';
import { agenticPipelineProject, healTriageProject } from '../data/projects';

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  robots?: string;
  ogType?: 'website' | 'article';
  jsonLd?: Record<string, unknown>[];
}

export const STATIC_ROUTES = [
  '/',
  '/about',
  '/projects',
  '/projects/agentic-qa-pipeline',
  '/projects/healtriage-qa',
  '/contact',
] as const;

function buildPersonJsonLd(siteUrl: string | null): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.fullName,
    alternateName: profile.displayName,
    jobTitle: profile.roleTitle,
    description: profile.heroSupport,
    ...(siteUrl ? { url: siteUrl } : {}),
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    sameAs: [profile.links.linkedin, profile.links.github, profile.links.credly],
    knowsAbout: [
      'Software Development Engineer in Test (SDET)',
      'AI-Augmented Test Automation',
      'Java',
      'Selenium',
      'REST Assured',
      'Playwright',
      'Python',
      'Model Context Protocol',
      'GitHub Actions',
      'WireMock',
    ],
  };
}

function buildHealTriageJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: healTriageProject.title,
    description: healTriageProject.summary,
    codeRepository: healTriageProject.repositoryUrl,
    programmingLanguage: ['Python'],
    author: {
      '@type': 'Person',
      name: profile.fullName,
    },
  };
}

function buildAgenticPipelineJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: agenticPipelineProject.title,
    description: agenticPipelineProject.summary,
    author: {
      '@type': 'Person',
      name: profile.fullName,
    },
  };
}

export function getRouteMeta(
  pathname: string,
  siteUrl: string | null = siteConfig.siteUrl,
): RouteMeta {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  switch (cleanPath) {
    case '/':
      return {
        path: '/',
        title: `${profile.fullName} — ${profile.roleTitle}`,
        description:
          'Portfolio of K Gokulakrishnan, SDET & AI-Augmented Test Automation Engineer. Evidence-backed test automation, agentic QA workflows, and HealTriage-QA.',
        ogType: 'website',
        jsonLd: [buildPersonJsonLd(siteUrl)],
      };
    case '/about':
      return {
        path: '/about',
        title: `About — ${profile.fullName}`,
        description:
          'Background, domain versatility across Communications and IoT middleware, technical expertise, education, and how this portfolio is tested.',
        ogType: 'website',
        jsonLd: [buildPersonJsonLd(siteUrl)],
      };
    case '/projects':
      return {
        path: '/projects',
        title: `Case Studies & Projects — ${profile.fullName}`,
        description:
          'Deep-dive case studies: sanitized enterprise Agentic QA Pipeline and HealTriage-QA personal self-healing test triage project.',
        ogType: 'website',
      };
    case '/projects/agentic-qa-pipeline':
      return {
        path: '/projects/agentic-qa-pipeline',
        title: `${agenticPipelineProject.title} — ${profile.fullName}`,
        description: agenticPipelineProject.summary,
        ogType: 'article',
        jsonLd: [buildAgenticPipelineJsonLd()],
      };
    case '/projects/healtriage-qa':
      return {
        path: '/projects/healtriage-qa',
        title: `${healTriageProject.shortTitle} — ${profile.fullName}`,
        description: healTriageProject.summary,
        ogType: 'article',
        jsonLd: [buildHealTriageJsonLd()],
      };
    case '/contact':
      return {
        path: '/contact',
        title: `Contact — ${profile.fullName}`,
        description:
          'Connect with K Gokulakrishnan for remote, hybrid, and on-site SDET or AI-augmented QA automation roles across Bengaluru, Coimbatore, Kochi, Chennai, and global teams.',
        ogType: 'website',
      };
    default:
      return {
        path: cleanPath || '/404',
        title: `Page Not Found (404) — ${profile.fullName}`,
        description: 'The requested page could not be found.',
        robots: 'noindex, nofollow',
        ogType: 'website',
      };
  }
}

function escapeAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function safeJsonLd(obj: Record<string, unknown>): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function renderHeadTags(meta: RouteMeta, siteUrl: string | null): string {
  const ogImageUrl = siteUrl ? `${siteUrl}/images/og-image.png` : '/images/og-image.png';
  const canonicalUrl =
    siteUrl && meta.robots !== 'noindex, nofollow'
      ? `${siteUrl}${meta.path === '/' ? '/' : meta.path}`
      : null;

  const lines: string[] = [
    `<title>${escapeAttr(meta.title)}</title>`,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`,
    meta.robots
      ? `<meta name="robots" content="${escapeAttr(meta.robots)}" />`
      : `<meta name="robots" content="index, follow" />`,
    ...(canonicalUrl ? [`<link rel="canonical" href="${escapeAttr(canonicalUrl)}" />`] : []),
    `<meta property="og:site_name" content="${escapeAttr(profile.fullName)}" />`,
    `<meta property="og:type" content="${meta.ogType ?? 'website'}" />`,
    `<meta property="og:title" content="${escapeAttr(meta.title)}" />`,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`,
    ...(canonicalUrl ? [`<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`] : []),
    `<meta property="og:image" content="${escapeAttr(ogImageUrl)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escapeAttr(`${profile.fullName} — ${profile.roleTitle}`)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeAttr(meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`,
    `<meta name="twitter:image" content="${escapeAttr(ogImageUrl)}" />`,
  ];

  if (meta.jsonLd) {
    for (const block of meta.jsonLd) {
      lines.push(`<script type="application/ld+json">${safeJsonLd(block)}</script>`);
    }
  }

  return lines.join('\n    ');
}

export function buildSitemapXml(siteUrl: string | null, buildDate: string): string | null {
  if (!siteUrl) return null;
  const routes = STATIC_ROUTES.filter((r) =>
    siteConfig.features.enterpriseCaseStudy ? true : r !== '/projects/agentic-qa-pipeline',
  );
  const urls = routes
    .map(
      (route) => `  <url>
    <loc>${escapeAttr(`${siteUrl}${route}`)}</loc>
    <lastmod>${buildDate}</lastmod>
  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}
