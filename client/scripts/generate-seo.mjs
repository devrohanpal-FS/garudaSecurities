import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  HOMEPAGE_SEO,
  SEO_SERVICES,
  SEO_LOCATIONS,
  STATIC_PAGES_SEO,
} from '../src/data/seoConfig.js';
import { blogsData, getBlogPath } from '../src/data/blogsData.js';
import {
  getOrganizationSchema,
  getWebSiteSchema,
  getLocalBusinessSchema,
  getServiceSchema,
  getBreadcrumbSchema,
  getArticleSchema,
  getFAQSchema,
} from '../src/utils/schemaGenerator.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientRoot = path.resolve(__dirname, '..');
const distDir = path.join(clientRoot, 'dist');
const distSsrDir = path.join(clientRoot, 'dist-ssr');
const publicDir = path.join(clientRoot, 'public');

const todayIso = new Date().toISOString().split('T')[0];

const escapeAttr = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const buildRouteEntries = () => {
  const entries = [
    {
      path: '/',
      title: HOMEPAGE_SEO.title,
      description: HOMEPAGE_SEO.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: true,
      priority: '1.0',
      changefreq: 'weekly',
      lastmod: todayIso,
      schemas: [getOrganizationSchema(), getWebSiteSchema(), getLocalBusinessSchema()],
    },
    {
      path: STATIC_PAGES_SEO.about.path,
      title: STATIC_PAGES_SEO.about.title,
      description: STATIC_PAGES_SEO.about.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: true,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: todayIso,
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'About Us', url: `${SITE_URL}${STATIC_PAGES_SEO.about.path}` },
        ]),
        getOrganizationSchema(),
      ],
    },
    {
      path: STATIC_PAGES_SEO.servicesIndex.path,
      title: STATIC_PAGES_SEO.servicesIndex.title,
      description: STATIC_PAGES_SEO.servicesIndex.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: true,
      priority: '0.9',
      changefreq: 'weekly',
      lastmod: todayIso,
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Services', url: `${SITE_URL}${STATIC_PAGES_SEO.servicesIndex.path}` },
        ]),
      ],
    },
    ...SEO_SERVICES.map((srv) => {
      const url = `${SITE_URL}${srv.path}`;
      return {
        path: srv.path,
        title: srv.seoTitle,
        description: srv.seoDescription,
        ogType: 'website',
        ogImage: srv.image,
        indexable: true,
        priority: '0.9',
        changefreq: 'weekly',
        lastmod: todayIso,
        schemas: [
          getBreadcrumbSchema([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Services', url: `${SITE_URL}/services/` },
            { name: srv.title, url },
          ]),
          getServiceSchema({
            name: srv.h1,
            description: srv.seoDescription,
            url,
            serviceType: srv.primaryKeyword,
            image: srv.image,
          }),
        ],
      };
    }),
    ...SEO_LOCATIONS.map((loc) => {
      const url = `${SITE_URL}${loc.path}`;
      return {
        path: loc.path,
        title: loc.seoTitle,
        description: loc.seoDescription,
        ogType: 'website',
        ogImage: DEFAULT_OG_IMAGE,
        indexable: true,
        priority: '0.9',
        changefreq: 'weekly',
        lastmod: todayIso,
        schemas: [
          getBreadcrumbSchema([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: `CCTV Installation in ${loc.cityName}`, url },
          ]),
          getLocalBusinessSchema([loc.cityName], url),
          getServiceSchema({
            name: `CCTV Installation in ${loc.cityName}`,
            description: loc.seoDescription,
            url,
            serviceType: loc.primaryKeyword,
            areaServed: [loc.cityName],
          }),
        ],
      };
    }),
    {
      path: STATIC_PAGES_SEO.products.path,
      title: STATIC_PAGES_SEO.products.title,
      description: STATIC_PAGES_SEO.products.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: true,
      priority: '0.8',
      changefreq: 'weekly',
      lastmod: todayIso,
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Products', url: `${SITE_URL}${STATIC_PAGES_SEO.products.path}` },
        ]),
      ],
    },
    {
      path: STATIC_PAGES_SEO.projects.path,
      title: STATIC_PAGES_SEO.projects.title,
      description: STATIC_PAGES_SEO.projects.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: true,
      priority: '0.8',
      changefreq: 'weekly',
      lastmod: todayIso,
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Projects', url: `${SITE_URL}${STATIC_PAGES_SEO.projects.path}` },
        ]),
      ],
    },
    {
      path: STATIC_PAGES_SEO.blogIndex.path,
      title: STATIC_PAGES_SEO.blogIndex.title,
      description: STATIC_PAGES_SEO.blogIndex.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: true,
      priority: '0.8',
      changefreq: 'weekly',
      lastmod: todayIso,
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Blog', url: `${SITE_URL}${STATIC_PAGES_SEO.blogIndex.path}` },
        ]),
        {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: STATIC_PAGES_SEO.blogIndex.title,
          description: STATIC_PAGES_SEO.blogIndex.description,
          url: `${SITE_URL}${STATIC_PAGES_SEO.blogIndex.path}`,
          inLanguage: 'en-IN',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: blogsData.length,
            itemListElement: blogsData.slice(0, 40).map((blog, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${SITE_URL}${getBlogPath(blog)}`,
              name: blog.title,
            })),
          },
        },
      ],
    },
    ...blogsData.map((blog) => {
      const blogPath = getBlogPath(blog);
      const url = `${SITE_URL}${blogPath}`;
      const wordCount = blog.content.trim().split(/\s+/).filter(Boolean).length;
      const faqSchema = blog.faqs?.length ? getFAQSchema(blog.faqs) : null;
      return {
        path: blogPath,
        title: blog.seoTitle || `${blog.title} | ${SITE_NAME}`,
        description: blog.excerpt,
        ogType: 'article',
        ogImage: blog.image,
        indexable: true,
        priority: blog.isRootPage ? '0.8' : '0.7',
        changefreq: 'monthly',
        lastmod: blog.updatedAt || blog.publishedAt || todayIso,
        schemas: [
          getBreadcrumbSchema([
            { name: 'Home', url: `${SITE_URL}/` },
            { name: 'Blog', url: `${SITE_URL}/blog/` },
            { name: blog.title, url },
          ]),
          getArticleSchema({
            title: blog.title,
            description: blog.excerpt,
            url,
            image: blog.image,
            datePublished: blog.publishedAt,
            dateModified: blog.updatedAt || blog.publishedAt,
            authorName: blog.author,
            keywords: blog.keywords,
            articleSection: blog.category,
            wordCount,
          }),
          faqSchema,
        ].filter(Boolean),
      };
    }),
    {
      path: STATIC_PAGES_SEO.contact.path,
      title: STATIC_PAGES_SEO.contact.title,
      description: STATIC_PAGES_SEO.contact.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: true,
      priority: '0.8',
      changefreq: 'monthly',
      lastmod: todayIso,
      schemas: [
        getBreadcrumbSchema([
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Contact', url: `${SITE_URL}${STATIC_PAGES_SEO.contact.path}` },
        ]),
        getLocalBusinessSchema(undefined, `${SITE_URL}${STATIC_PAGES_SEO.contact.path}`),
      ],
    },
    {
      path: STATIC_PAGES_SEO.privacyPolicy.path,
      title: STATIC_PAGES_SEO.privacyPolicy.title,
      description: STATIC_PAGES_SEO.privacyPolicy.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: false,
      noindex: true,
      schemas: [],
    },
    {
      path: STATIC_PAGES_SEO.termsOfService.path,
      title: STATIC_PAGES_SEO.termsOfService.title,
      description: STATIC_PAGES_SEO.termsOfService.description,
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: false,
      noindex: true,
      schemas: [],
    },
    {
      path: '/404',
      outputFile: '404.html',
      title: 'Page Not Found | Garuda Security Services',
      description: 'The requested page could not be found on Garuda Security Services.',
      ogType: 'website',
      ogImage: DEFAULT_OG_IMAGE,
      indexable: false,
      noindex: true,
      schemas: [],
    },
  ];

  return entries;
};

const generateSitemapXml = (entries) => {
  const indexableEntries = entries.filter((entry) => entry.indexable !== false);
  const urlNodes = indexableEntries
    .map((entry) => {
      const loc = `${SITE_URL}${entry.path}`;
      return [
        '  <url>',
        `    <loc>${loc}</loc>`,
        `    <lastmod>${entry.lastmod}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urlNodes,
    '</urlset>',
    '',
  ].join('\n');
};

const injectRouteHtml = (templateHtml, entry, renderedBodyHtml) => {
  const canonicalUrl = `${SITE_URL}${entry.path}`;
  const titleEscaped = escapeAttr(entry.title);
  const descEscaped = escapeAttr(entry.description);
  const imgEscaped = escapeAttr(entry.ogImage || DEFAULT_OG_IMAGE);
  const urlEscaped = escapeAttr(canonicalUrl);
  const typeEscaped = escapeAttr(entry.ogType || 'website');
  const robotsContent = entry.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const jsonLdScripts = (entry.schemas || [])
    .map(
      (schema) =>
        `    <script data-rh="true" type="application/ld+json">${JSON.stringify(schema)}</script>`
    )
    .join('\n');

  let html = templateHtml;
  html = html.replace(
    /<title data-rh="true">[\s\S]*?<\/title>/,
    `<title data-rh="true">${titleEscaped}</title>`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="robots" content="${robotsContent}" />`
  );

  if (entry.noindex) {
    html = html.replace(/<link\s+data-rh="true"\s+rel="canonical"\s+href="[^"]*"\s*\/?>\s*\n?/, '');
  } else {
    html = html.replace(
      /<link\s+data-rh="true"\s+rel="canonical"\s+href="[^"]*"\s*\/?>/,
      `<link data-rh="true" rel="canonical" href="${urlEscaped}" />`
    );
  }

  html = html.replace(
    /<meta\s+data-rh="true"\s+property="og:type"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:type" content="${typeEscaped}" />`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:title" content="${titleEscaped}" />`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:url" content="${urlEscaped}" />`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" property="og:image" content="${imgEscaped}" />`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="twitter:title" content="${titleEscaped}" />`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="twitter:description" content="${descEscaped}" />`
  );
  html = html.replace(
    /<meta\s+data-rh="true"\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta data-rh="true" name="twitter:image" content="${imgEscaped}" />`
  );

  if (jsonLdScripts) {
    html = html.replace('</head>', `${jsonLdScripts}\n  </head>`);
  }

  if (renderedBodyHtml) {
    html = html.replace('<div id="root"></div>', `<div id="root">${renderedBodyHtml}</div>`);
  }

  return html;
};

const run = async () => {
  const entries = buildRouteEntries();
  const sitemapXml = generateSitemapXml(entries);

  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');

  if (!fs.existsSync(distDir)) {
    console.warn('[SEO Generator] dist/ directory not found; updated public/sitemap.xml only.');
    return;
  }

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  let ssrRender = null;
  const ssrEntryPath = path.join(distSsrDir, 'entry-server.js');
  if (fs.existsSync(ssrEntryPath)) {
    const mod = await import(pathToFileURL(ssrEntryPath).href);
    ssrRender = mod.render;
  } else {
    console.warn('[SEO Generator] dist-ssr/entry-server.js not found; skipping body prerender.');
  }

  const templatePath = path.join(distDir, 'index.html');
  const templateHtml = fs.readFileSync(templatePath, 'utf8');

  let prerenderedCount = 0;

  for (const entry of entries) {
    let renderedBody = '';
    if (ssrRender) {
      const rendered = ssrRender(entry.path);
      renderedBody = rendered?.html || '';
      if (renderedBody) prerenderedCount += 1;
    }

    const routeHtml = injectRouteHtml(templateHtml, entry, renderedBody);
    if (entry.outputFile) {
      fs.writeFileSync(path.join(distDir, entry.outputFile), routeHtml, 'utf8');
    } else if (entry.path === '/') {
      fs.writeFileSync(templatePath, routeHtml, 'utf8');
    } else {
      const cleanRel = entry.path.replace(/^\/+|\/+$/g, '');
      const targetDir = path.join(distDir, cleanRel);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
    }
  }

  if (fs.existsSync(distSsrDir)) {
    fs.rmSync(distSsrDir, { recursive: true, force: true });
  }

  const indexableCount = entries.filter((e) => e.indexable !== false).length;
  console.log(
    `[SEO Generator] Generated sitemap.xml (${indexableCount} indexable URLs) and full SSG HTML for ${prerenderedCount}/${entries.length} routes in dist/.`
  );
};

run();
