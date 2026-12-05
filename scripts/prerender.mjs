import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr');
const TEMPLATE_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectHeadMetadata(template, meta, organization, schemas) {
  let html = template;

  const titleEscaped = escapeHtmlText(meta.title);
  const titleAttr = escapeHtmlAttr(meta.title);
  const descAttr = escapeHtmlAttr(meta.description);
  const canonicalAttr = escapeHtmlAttr(meta.canonical);
  const robotsAttr = escapeHtmlAttr(meta.noIndex ? 'noindex, follow' : 'index, follow');
  const logoAttr = escapeHtmlAttr(organization.logo);

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEscaped}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${descAttr}" />`,
  );
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/i,
    `<meta name="robots" content="${robotsAttr}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/>/i,
    `<link rel="canonical" href="${canonicalAttr}" />`,
  );

  // Open Graph
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${titleAttr}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${descAttr}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/>/i,
    `<meta property="og:url" content="${canonicalAttr}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/i,
    `<meta property="og:image" content="${logoAttr}" />`,
  );

  // Twitter
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${titleAttr}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${descAttr}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
    `<meta name="twitter:image" content="${logoAttr}" />`,
  );

  // Replace existing JSON-LD scripts cleanly
  html = html.replace(
    /\s*<script\s+type="application\/ld\+json"\s+data-aura-seo="jsonld">[\s\S]*?<\/script>/gi,
    '',
  );

  const jsonLdBlocks = schemas
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-aura-seo="jsonld">${JSON.stringify(schema)}</script>`,
    )
    .join('\n');

  html = html.replace('</head>', `${jsonLdBlocks}\n  </head>`);
  return html;
}

async function runPrerender() {
  if (!fs.existsSync(TEMPLATE_PATH)) {
    throw new Error(`Missing built template at ${TEMPLATE_PATH}. Run "vite build" first.`);
  }

  const ssrEntryPath = path.join(SSR_DIR, 'entry-server.js');
  if (!fs.existsSync(ssrEntryPath)) {
    throw new Error(`Missing SSR bundle at ${ssrEntryPath}. Run "vite build --ssr" first.`);
  }

  const template = fs.readFileSync(TEMPLATE_PATH, 'utf8');
  const ssrModule = await import(pathToFileURL(ssrEntryPath).href);
  const { render, PRERENDER_ROUTES, PAGE_SEO, ORGANIZATION, buildStructuredData } = ssrModule;

  for (const route of PRERENDER_ROUTES) {
    const appHtml = render(route);
    const meta = PAGE_SEO[route] || PAGE_SEO['/404'];
    const schemas = buildStructuredData(route);

    let pageHtml = injectHeadMetadata(template, meta, ORGANIZATION, schemas);
    pageHtml = pageHtml.replace('<!--app-html-->', appHtml);

    let outputFile;
    if (route === '/') {
      outputFile = path.join(DIST_DIR, 'index.html');
    } else if (route === '/404') {
      outputFile = path.join(DIST_DIR, '404.html');
    } else {
      const routeSegment = route.replace(/^\/|\/$/g, '');
      const routeDir = path.join(DIST_DIR, routeSegment);
      fs.mkdirSync(routeDir, { recursive: true });
      outputFile = path.join(routeDir, 'index.html');
    }

    fs.writeFileSync(outputFile, pageHtml, 'utf8');
    console.log(`[prerender] Wrote ${path.relative(ROOT_DIR, outputFile)} (${route})`);
  }

  // GitHub Pages static support files
  fs.writeFileSync(path.join(DIST_DIR, '.nojekyll'), '', 'utf8');
  fs.writeFileSync(path.join(DIST_DIR, 'CNAME'), 'auracommunityact.me\n', 'utf8');

  // Ensure .well-known/discord verification file is preserved in dist
  const publicDiscord = path.join(ROOT_DIR, 'public', '.well-known', 'discord');
  const distDiscordDir = path.join(DIST_DIR, '.well-known');
  const distDiscord = path.join(distDiscordDir, 'discord');
  if (fs.existsSync(publicDiscord) && !fs.existsSync(distDiscord)) {
    fs.mkdirSync(distDiscordDir, { recursive: true });
    fs.copyFileSync(publicDiscord, distDiscord);
  }

  // Clean up temporary SSR build folder
  fs.rmSync(SSR_DIR, { recursive: true, force: true });
  console.log('[prerender] Completed static HTML prerendering for all routes.');
}

runPrerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
