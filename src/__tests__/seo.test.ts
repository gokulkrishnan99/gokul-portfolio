import { describe, expect, it } from 'vitest';
import { buildSitemapXml, getRouteMeta, renderHeadTags } from '../lib/seo';

describe('SEO metadata and sitemap generation', () => {
  it('omits canonical, absolute og:url, and sitemap when VITE_SITE_URL is unset', () => {
    const meta = getRouteMeta('/projects/healtriage-qa', null);
    const head = renderHeadTags(meta, null);

    expect(head).toContain('<title>HealTriage-QA — K Gokulakrishnan</title>');
    expect(head).not.toContain('<link rel="canonical"');
    expect(head).not.toContain('<meta property="og:url"');
    expect(head).toContain('content="/images/og-image.png"');
    expect(buildSitemapXml(null, '2026-12-18')).toBeNull();
  });

  it('emits canonical, og:url, and sitemap entries when siteUrl is configured', () => {
    const origin = 'https://gokul.example';
    const meta = getRouteMeta('/about', origin);
    const head = renderHeadTags(meta, origin);

    expect(head).toContain('<link rel="canonical" href="https://gokul.example/about" />');
    expect(head).toContain('<meta property="og:url" content="https://gokul.example/about" />');
    expect(head).toContain('content="https://gokul.example/images/og-image.png"');

    const xml = buildSitemapXml(origin, '2026-12-18');
    expect(xml).toContain('<loc>https://gokul.example/</loc>');
    expect(xml).toContain('<loc>https://gokul.example/projects/healtriage-qa</loc>');
    expect(xml).not.toContain('404');
  });

  it('marks 404 route as noindex, nofollow', () => {
    const meta = getRouteMeta('/unknown-path', 'https://gokul.example');
    const head = renderHeadTags(meta, 'https://gokul.example');

    expect(head).toContain('content="noindex, nofollow"');
    expect(head).not.toContain('<link rel="canonical"');
  });
});
