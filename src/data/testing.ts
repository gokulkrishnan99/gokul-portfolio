export interface TestingCheckItem {
  id: string;
  tool: string;
  scope: string;
  description: string;
}

export const siteTestingChecks: TestingCheckItem[] = [
  {
    id: 'vitest',
    tool: 'Vitest + React Testing Library',
    scope: 'Unit & component tests',
    description:
      'Verifies build-time experience calculation, SEO/sitemap behavior, theme persistence fallbacks, resume CTA states, EvidenceBadge rendering, and strict content-integrity rules.',
  },
  {
    id: 'playwright',
    tool: 'Playwright E2E',
    scope: '320, 375, 768, 1024, 1440, 1920 px',
    description:
      'Tests every prerendered route against the production preview server for zero horizontal overflow, navigation, mobile focus trap, theme toggle, JS-disabled readability, reduced-motion, CSP compliance, and real HTTP 404 responses.',
  },
  {
    id: 'axe',
    tool: '@axe-core/playwright',
    scope: 'Every route (dark & light)',
    description: 'Audits WCAG 2.2 AA rules across all static routes in both dark and light themes.',
  },
  {
    id: 'lighthouse',
    tool: 'Lighthouse CI (@lhci/cli)',
    scope: 'Performance, A11y, Best Practices, SEO',
    description:
      'Runs headless Chrome audits against the production preview server with asserted minimum thresholds.',
  },
  {
    id: 'linkinator',
    tool: 'Link checker',
    scope: 'Prerendered internal links & assets',
    description:
      'Crawls the served production build to catch broken route links, missing assets, or invalid fragment targets.',
  },
];
