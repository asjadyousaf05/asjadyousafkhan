import { useEffect } from 'react';
import { getProjectBySlug, projects } from '../data/projects';
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  OG_IMAGE,
  PROJECTS_DESCRIPTION,
  PROJECTS_TITLE,
  SITE_NAME,
  SITE_URL,
  absoluteImage,
  breadcrumbNode,
  faqNode,
  itemListNode,
  personNode,
  projectDescription,
  projectNode,
  projectTitle,
  truncate,
  websiteNode,
} from '../data/seo';

interface SEOProps {
  pathname: string;
}

/**
 * Keeps head tags in sync during client-side navigation.
 * Values mirror scripts/prerender.mjs so crawlers and browsers agree.
 */
const SEO: React.FC<SEOProps> = ({ pathname }) => {
  useEffect(() => {
    const path = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const slug = path.startsWith('/projects/') ? decodeURIComponent(path.slice(10)) : '';
    const project = slug ? getProjectBySlug(slug) : undefined;
    const isProjects = path === '/projects';
    const title = project ? projectTitle(project) : isProjects ? PROJECTS_TITLE : HOME_TITLE;
    const description = truncate(
      project ? projectDescription(project) : isProjects ? PROJECTS_DESCRIPTION : HOME_DESCRIPTION,
    );
    const canonical = `${SITE_URL}${path}`;
    const image = project ? absoluteImage(project.image) : OG_IMAGE;
    const type = project ? 'article' : 'website';

    const upsertMeta = (attribute: 'name' | 'property', value: string, content: string) => {
      let meta = document.head.querySelector(
        `meta[${attribute}="${value}"]`,
      ) as HTMLMetaElement | null;
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, value);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };
    const upsertLink = (rel: string, href: string, hreflang?: string) => {
      const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]`;
      let link = document.head.querySelector(selector) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', rel);
        if (hreflang) link.setAttribute('hreflang', hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    document.title = title;
    document.documentElement.setAttribute('lang', 'en');
    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'keywords',
      project
        ? `${project.title}, ${project.category}, ${project.techStack.join(', ')}, Asjad Yousaf Khan`
        : 'Asjad Yousaf Khan, Software Engineer, AI Developer, SaaS Developer, Machine Learning, Computer Vision, RAG, Full-Stack Developer, Novalix, Dine3D, WarshaRun, Tool Mixo',
    );
    upsertMeta('name', 'author', SITE_NAME);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:alt', title);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', 'en_US');
    if (project) upsertMeta('property', 'article:author', SITE_NAME);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);
    upsertMeta('name', 'twitter:image:alt', title);
    upsertLink('canonical', canonical);
    upsertLink('alternate', canonical, 'en');
    upsertLink('alternate', canonical, 'x-default');
    upsertLink('sitemap', `${SITE_URL}/sitemap.xml`);

    const webpage = {
      '@type': project ? 'WebPage' : isProjects ? 'CollectionPage' : 'ProfilePage',
      '@id': `${canonical === `${SITE_URL}/` ? `${SITE_URL}/` : canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': project ? `${SITE_URL}/projects/${project.slug}#project` : `${SITE_URL}/#person` },
      primaryImageOfPage: image,
      inLanguage: 'en',
    };
    const graph: unknown[] = [personNode(), websiteNode(), webpage];
    if (project) graph.push(breadcrumbNode(project), projectNode(project));
    else if (isProjects) graph.push(itemListNode(projects));
    else graph.push(itemListNode(projects.filter((p) => p.featuredHome)), faqNode());

    let script = document.getElementById('seo-json-ld') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'seo-json-ld';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }, [pathname]);

  return null;
};

export default SEO;
