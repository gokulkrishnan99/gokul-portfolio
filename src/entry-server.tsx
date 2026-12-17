import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { AppRoutes } from './App';
import { siteConfig } from './data/config';
import { buildSitemapXml, getRouteMeta, renderHeadTags, STATIC_ROUTES } from './lib/seo';
import { THEME_INIT_SCRIPT } from './lib/theme';

export { STATIC_ROUTES, siteConfig, THEME_INIT_SCRIPT, buildSitemapXml };

export function renderRoute(url: string, siteUrl: string | null) {
  const appHtml = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  );

  const meta = getRouteMeta(url, siteUrl);
  const headHtml = renderHeadTags(meta, siteUrl);

  return { appHtml, headHtml, meta };
}
