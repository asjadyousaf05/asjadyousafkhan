/**
 * Prerenders crawlable HTML for every route after `vite build`.
 * Crawlers and AI answer engines get real content, unique meta and
 * JSON-LD per route; React replaces the static shell on mount.
 */
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import ts from 'typescript';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const templatePath = join(dist, 'index.html');
if (!existsSync(templatePath)) {
  console.error('prerender: dist/index.html missing, run vite build first');
  process.exit(1);
}
const template = readFileSync(templatePath, 'utf8');

// --- Load TS data modules by transpiling them to a temp dir ---------------
const tmp = join(dist, '.prerender-tmp');
mkdirSync(tmp, { recursive: true });
for (const name of ['projects', 'faq', 'seo']) {
  const source = readFileSync(join(root, 'src', 'data', `${name}.ts`), 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    fileName: `${name}.ts`,
  });
  writeFileSync(
    join(tmp, `${name}.mjs`),
    outputText.replace(/from\s+(['"])\.\/(faq|projects|seo)\1/g, "from './$2.mjs'"),
  );
}
const { projects } = await import(pathToFileURL(join(tmp, 'projects.mjs')).href);
const { faqItems } = await import(pathToFileURL(join(tmp, 'faq.mjs')).href);
const seo = await import(pathToFileURL(join(tmp, 'seo.mjs')).href);
rmSync(tmp, { recursive: true, force: true });

const {
  SITE_URL, SITE_NAME, HOME_TITLE, HOME_DESCRIPTION, PROJECTS_TITLE,
  PROJECTS_DESCRIPTION, OG_IMAGE, EMAIL, truncate, absoluteImage,
  projectTitle, projectDescription, personNode, websiteNode, faqNode,
  projectNode, breadcrumbNode, itemListNode,
} = seo;

// --- Helpers ---------------------------------------------------------------
const esc = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const list = (items) => `<ul>${items.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`;

const projectLinks = (items) =>
  `<ul>${items
    .map(
      (p) =>
        `<li><a href="/projects/${p.slug}">${esc(p.title)}</a> — ${esc(p.tagline)}</li>`,
    )
    .join('')}</ul>`;

const shell = (inner) =>
  `<div style="max-width:960px;margin:0 auto;padding:48px 24px;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.65;color:#0f172a">${inner}</div>`;

// --- Static body content per route ----------------------------------------
const featured = projects.filter((p) => p.featuredHome);
const homeBody = shell(`
  <header><p><strong>${esc(SITE_NAME)}</strong> · Software Engineer &amp; AI Developer · Founder, Novalix</p></header>
  <main>
    <h1>I build SaaS products and AI systems businesses run on.</h1>
    <p>Asjad Yousaf Khan is a software engineer and AI developer from Pakistan and a Computer Science graduate of Quaid-i-Azam University, Islamabad. He founded Novalix and builds complete products: Dine3D, a live restaurant operating system; WarshaRun, an auto workshop management SaaS currently in development and testing; Tool Mixo, 109 free online tools in eight languages; plus machine learning, computer vision and RAG systems.</p>
    <h2>Featured projects</h2>
    ${projectLinks(featured)}
    <h2>All projects</h2>
    ${projectLinks(projects)}
    <h2>Frequently asked questions</h2>
    ${faqItems.map((item) => `<h3>${esc(item.question)}</h3><p>${esc(item.answer)}</p>`).join('')}
    <h2>Contact</h2>
    <p>Email <a href="mailto:${EMAIL}">${EMAIL}</a> · <a href="https://github.com/asjadyousaf05">GitHub</a> · <a href="https://www.linkedin.com/in/asjad-yousaf-khan-066680269">LinkedIn</a> · <a href="https://novalix.tech">Novalix</a></p>
  </main>`);

const projectsBody = shell(`
  <main>
    <p><a href="/">Home</a> / Projects</p>
    <h1>Projects &amp; Case Studies by Asjad Yousaf Khan</h1>
    <p>${esc(PROJECTS_DESCRIPTION)}</p>
    ${projects
      .map(
        (p) => `<article>
          <h2><a href="/projects/${p.slug}">${esc(p.title)}</a></h2>
          <p><strong>${esc(p.category)}</strong>${p.status ? ` · ${esc(p.status)}` : ''}</p>
          <p>${esc(p.tagline)}</p>
          <p>${esc(p.summary)}</p>
          <p>Stack: ${esc(p.techStack.join(', '))}</p>
        </article>`,
      )
      .join('')}
  </main>`);

const projectBody = (project) => {
  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 3);
  const cs = project.caseStudy;
  return shell(`
  <main>
    <p><a href="/">Home</a> / <a href="/projects">Projects</a> / ${esc(project.title)}</p>
    <article>
      <p><strong>${esc(project.category)}</strong>${project.status ? ` · ${esc(project.status)}` : ''}</p>
      <h1>${esc(project.title)}</h1>
      <p><strong>${esc(project.tagline)}</strong></p>
      <p>${esc(project.summary)}</p>
      <p><img src="${esc(project.image)}" alt="${esc(project.title)}" style="max-width:100%;height:auto;border-radius:16px" /></p>
      ${project.liveUrl ? `<p><a href="${esc(project.liveUrl)}">Visit live project</a></p>` : ''}
      ${project.codeUrl ? `<p><a href="${esc(project.codeUrl)}">View source code</a></p>` : ''}
      <h2>Role</h2><p>${esc(cs.role)}</p>
      <h2>Overview</h2><p>${esc(cs.context)}</p>
      <h2>Challenge</h2><p>${esc(cs.challenge)}</p>
      <h2>Approach</h2>${list(cs.approach)}
      <h2>Key features</h2>${list(cs.features)}
      <h2>Results</h2>${list(cs.results)}
      <h2>Technologies</h2><p>${esc(project.techStack.join(', '))}</p>
    </article>
    ${related.length ? `<h2>Related projects</h2>${projectLinks(related)}` : ''}
    <p>Built by <a href="/">${esc(SITE_NAME)}</a>, software engineer and AI developer. Contact: <a href="mailto:${EMAIL}">${EMAIL}</a></p>
  </main>`);
};

// --- Head rewriting ---------------------------------------------------------
const stripHead = (html) =>
  html
    .replace(/<title>[\s\S]*?<\/title>/gi, '')
    .replace(/<meta[^>]+(?:name|property)="(?:description|keywords|author|robots|googlebot|application-name|theme-color|format-detection|referrer|twitter:[^"]+|og:[^"]+|article:[^"]+)"[^>]*>/gi, '')
    .replace(/<link[^>]+rel="(?:canonical|alternate|sitemap)"[^>]*>/gi, '')
    .replace(/<script[^>]+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi, '');

const renderPage = ({ route, title, description, image, type, graph, body, keywords }) => {
  const canonical = `${SITE_URL}${route === '/' ? '/' : route}`;
  const desc = truncate(description);
  const head = `
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(desc)}" />
    <meta name="keywords" content="${esc(keywords)}" />
    <meta name="author" content="${esc(SITE_NAME)}" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <meta name="googlebot" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <meta name="application-name" content="Asjad Yousaf Khan Portfolio" />
    <meta name="theme-color" content="#0f172a" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />
    <link rel="canonical" href="${canonical}" />
    <link rel="alternate" href="${canonical}" hreflang="en" />
    <link rel="alternate" href="${canonical}" hreflang="x-default" />
    <link rel="sitemap" type="application/xml" href="${SITE_URL}/sitemap.xml" />
    <meta property="og:title" content="${esc(title)}" />
    <meta property="og:description" content="${esc(desc)}" />
    <meta property="og:type" content="${type}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:alt" content="${esc(title)}" />
    <meta property="og:image:type" content="image/jpeg" />
    ${image === OG_IMAGE ? '<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />' : ''}
    <meta property="og:site_name" content="${esc(SITE_NAME)}" />
    <meta property="og:locale" content="en_US" />
    ${type === 'article' ? `<meta property="article:author" content="${esc(SITE_NAME)}" />` : ''}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(title)}" />
    <meta name="twitter:description" content="${esc(desc)}" />
    <meta name="twitter:image" content="${esc(image)}" />
    <meta name="twitter:image:alt" content="${esc(title)}" />
    <script id="seo-json-ld" type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>
  </head>`;
  return stripHead(template)
    .replace('</head>', head)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
};

const baseKeywords =
  'Asjad Yousaf Khan, Software Engineer, AI Developer, SaaS Developer, Machine Learning, Computer Vision, RAG, Full-Stack Developer, Novalix, Dine3D, WarshaRun, Tool Mixo';

const pages = [
  {
    route: '/',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    image: OG_IMAGE,
    type: 'website',
    keywords: baseKeywords,
    graph: [
      personNode(),
      websiteNode(),
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: HOME_TITLE,
        description: truncate(HOME_DESCRIPTION),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        primaryImageOfPage: OG_IMAGE,
        inLanguage: 'en',
      },
      itemListNode(featured),
      faqNode(),
    ],
    body: homeBody,
  },
  {
    route: '/projects',
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    image: OG_IMAGE,
    type: 'website',
    keywords: baseKeywords,
    graph: [
      personNode(),
      websiteNode(),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/projects#webpage`,
        url: `${SITE_URL}/projects`,
        name: PROJECTS_TITLE,
        description: truncate(PROJECTS_DESCRIPTION),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'en',
      },
      itemListNode(projects),
    ],
    body: projectsBody,
  },
  ...projects.map((project) => ({
    route: `/projects/${project.slug}`,
    title: projectTitle(project),
    description: projectDescription(project),
    image: absoluteImage(project.image),
    type: 'article',
    keywords: `${project.title}, ${project.category}, ${project.techStack.join(', ')}, Asjad Yousaf Khan`,
    graph: [
      personNode(),
      websiteNode(),
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/projects/${project.slug}#webpage`,
        url: `${SITE_URL}/projects/${project.slug}`,
        name: projectTitle(project),
        description: projectDescription(project),
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/projects/${project.slug}#project` },
        primaryImageOfPage: absoluteImage(project.image),
        inLanguage: 'en',
      },
      breadcrumbNode(project),
      projectNode(project),
    ],
    body: projectBody(project),
  })),
];

for (const page of pages) {
  const outDir = page.route === '/' ? dist : join(dist, page.route);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), renderPage(page));
}

// --- Sitemap (regenerated so it can never drift from project data) ---------
const lastmod = '2026-12-27';
const urlEntry = (loc, priority, changefreq, image, imageTitle) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>${
      image
        ? `
    <image:image>
      <image:loc>${esc(image)}</image:loc>
      <image:title>${esc(imageTitle)}</image:title>
    </image:image>`
        : ''
    }
  </url>`;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlEntry(`${SITE_URL}/`, '1.0', 'weekly', OG_IMAGE, 'Asjad Yousaf Khan, Software Engineer and AI Developer')}
${urlEntry(`${SITE_URL}/projects`, '0.9', 'weekly')}
${projects
  .map((p) =>
    urlEntry(
      `${SITE_URL}/projects/${p.slug}`,
      p.featuredHome ? '0.8' : '0.7',
      'monthly',
      p.image.startsWith('/') ? absoluteImage(p.image) : null,
      p.title,
    ),
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

console.log(`prerender: wrote ${pages.length} routes + sitemap.xml (${projects.length} projects)`);
