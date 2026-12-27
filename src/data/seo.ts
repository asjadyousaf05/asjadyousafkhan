import { faqItems } from './faq';
import type { Project } from './projects';

export const SITE_URL = 'https://www.asjadyousaf.me';
export const SITE_NAME = 'Asjad Yousaf Khan';
export const HOME_TITLE = 'Asjad Yousaf Khan | Software Engineer & AI Developer';
export const HOME_DESCRIPTION =
  'Software engineer and AI developer building SaaS products businesses run on: Dine3D restaurant OS, WarshaRun workshop SaaS and Tool Mixo, plus ML, computer vision and RAG systems.';
export const PROJECTS_TITLE = 'Projects & Case Studies | Asjad Yousaf Khan';
export const PROJECTS_DESCRIPTION =
  '29 projects by Asjad Yousaf Khan: SaaS products Dine3D, WarshaRun and Tool Mixo, marketplaces, client websites, and AI/ML, computer vision and RAG case studies.';
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const EMAIL = 'asjadyousafkhan07@gmail.com';

export const truncate = (text: string, max = 160): string => {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 80 ? lastSpace : cut.length).replace(/[.,;:]+$/, '')}…`;
};

export const absoluteImage = (image: string): string =>
  image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`;

export const projectTitle = (project: Project): string =>
  `${project.title} Case Study | Asjad Yousaf Khan`;

export const projectDescription = (project: Project): string =>
  truncate(`${project.tagline} ${project.summary}`);

export const personNode = () => ({
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'Asjad Yousaf Khan',
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  jobTitle: 'Software Engineer & AI Developer',
  description:
    'Software engineer and AI developer from Pakistan, founder of Novalix, builder of Dine3D, WarshaRun and Tool Mixo, working across SaaS products, machine learning, computer vision, NLP and RAG systems.',
  email: `mailto:${EMAIL}`,
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Quaid-i-Azam University Islamabad',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'Novalix',
    url: 'https://novalix.tech',
  },
  address: { '@type': 'PostalAddress', addressCountry: 'PK' },
  sameAs: [
    'https://github.com/asjadyousaf05',
    'https://www.linkedin.com/in/asjad-yousaf-khan-066680269',
    'https://novalix.tech',
  ],
  knowsAbout: [
    'SaaS Product Development',
    'Software Engineering',
    'Machine Learning',
    'Deep Learning',
    'Computer Vision',
    'Natural Language Processing',
    'Retrieval-Augmented Generation',
    'LangChain',
    'Full-Stack Web Development',
    'Search Engine Optimization',
    'E-commerce Development',
  ],
  knowsLanguage: ['English', 'Urdu'],
});

export const websiteNode = () => ({
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: HOME_TITLE,
  description: HOME_DESCRIPTION,
  publisher: { '@id': `${SITE_URL}/#person` },
  inLanguage: 'en',
});

export const faqNode = () => ({
  '@type': 'FAQPage',
  '@id': `${SITE_URL}/#faq`,
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});

export const projectNode = (project: Project) => ({
  '@type': project.category === 'SaaS Products' ? 'SoftwareApplication' : 'CreativeWork',
  '@id': `${SITE_URL}/projects/${project.slug}#project`,
  name: project.title,
  description: project.summary,
  image: absoluteImage(project.image),
  url: `${SITE_URL}/projects/${project.slug}`,
  ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
  creator: { '@id': `${SITE_URL}/#person` },
  keywords: project.techStack.join(', '),
  genre: project.category,
  inLanguage: 'en',
});

export const breadcrumbNode = (project: Project) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
    {
      '@type': 'ListItem',
      position: 3,
      name: project.title,
      item: `${SITE_URL}/projects/${project.slug}`,
    },
  ],
});

export const itemListNode = (projects: Project[]) => ({
  '@type': 'ItemList',
  '@id': `${SITE_URL}/projects#itemlist`,
  name: 'Projects by Asjad Yousaf Khan',
  numberOfItems: projects.length,
  itemListElement: projects.map((project, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: project.title,
    url: `${SITE_URL}/projects/${project.slug}`,
  })),
});
