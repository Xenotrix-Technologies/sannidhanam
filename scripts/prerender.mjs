import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceMetaTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Expected HTML pattern not found during prerender: ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const template = fs.readFileSync(templatePath, 'utf-8');

  const vite = await createServer({
    root: ROOT_DIR,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'silent',
  });

  try {
    const { App } = await vite.ssrLoadModule('/src/App.tsx');
    const { ROUTE_PATHS, ROUTE_SEO, SITE_URL } = await vite.ssrLoadModule('/src/utils/routes.ts');

    const routes = Object.keys(ROUTE_PATHS);
    for (const route of routes) {
      const seo = ROUTE_SEO[route];
      const routePath = ROUTE_PATHS[route];
      const appHtml = renderToString(React.createElement(App, { initialPage: route }));

      let pageHtml = template;
      pageHtml = replaceMetaTag(
        pageHtml,
        /<div id="root"><\/div>/,
        () => `<div id="root">${appHtml}</div>`
      );
      pageHtml = replaceMetaTag(
        pageHtml,
        /<title>[\s\S]*?<\/title>/,
        () => `<title>${escapeHtml(seo.title)}</title>`
      );
      pageHtml = replaceMetaTag(
        pageHtml,
        /<meta name="description" content="[^"]*"\s*\/?>/,
        () => `<meta name="description" content="${escapeHtml(seo.description)}" />`
      );
      pageHtml = replaceMetaTag(
        pageHtml,
        /<link rel="canonical" href="[^"]*"\s*\/?>/,
        () => `<link rel="canonical" href="${escapeHtml(seo.canonicalUrl)}" />`
      );
      pageHtml = replaceMetaTag(
        pageHtml,
        /<meta property="og:url" content="[^"]*"\s*\/?>/,
        () => `<meta property="og:url" content="${escapeHtml(seo.canonicalUrl)}" />`
      );
      pageHtml = replaceMetaTag(
        pageHtml,
        /<meta property="og:title" content="[^"]*"\s*\/?>/,
        () => `<meta property="og:title" content="${escapeHtml(seo.title)}" />`
      );
      pageHtml = replaceMetaTag(
        pageHtml,
        /<meta property="og:description" content="[^"]*"\s*\/?>/,
        () => `<meta property="og:description" content="${escapeHtml(seo.description)}" />`
      );
      pageHtml = replaceMetaTag(
        pageHtml,
        /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
        () => `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`
      );
      pageHtml = replaceMetaTag(
        pageHtml,
        /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
        () => `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`
      );

      if (route !== 'home') {
        const homeBreadcrumbBlock = new RegExp(
          escapeRegExp(`"@id": "${SITE_URL}/#breadcrumb",`) +
            `[\\s\\S]*?` +
            escapeRegExp(`"item": "${SITE_URL}/"\n            }\n          ]`)
        );
        const pageBreadcrumb = `"@id": "${seo.canonicalUrl}#breadcrumb",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "${SITE_URL}/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "${seo.breadcrumbName}",
              "item": "${seo.canonicalUrl}"
            }
          ]`;
        if (homeBreadcrumbBlock.test(pageHtml)) {
          pageHtml = pageHtml.replace(homeBreadcrumbBlock, () => pageBreadcrumb);
        }
      }

      const outFile =
        routePath === '/'
          ? path.join(DIST_DIR, 'index.html')
          : path.join(DIST_DIR, routePath.replace(/^\/+/, ''), 'index.html');

      fs.mkdirSync(path.dirname(outFile), { recursive: true });
      fs.writeFileSync(outFile, pageHtml, 'utf-8');
      console.log(`Prerendered ${routePath} -> ${path.relative(ROOT_DIR, outFile)}`);
    }
  } finally {
    await vite.close();
  }
}

run().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
