import React from 'react';
import {
  BrainCircuit,
  Code2,
  Database,
  Eye,
  Layers,
  Rocket,
  SearchCheck,
  Sparkles,
} from 'lucide-react';
import { useScrollAnimation, useStaggeredAnimation } from '../hooks/useScrollAnimation';

const skillGroups = [
  {
    title: 'SaaS Product Engineering',
    description:
      'Complete subscription products: roles and permissions, billing flows, dashboards, invoices and customer-facing tracking pages.',
    icon: <Layers className="h-5 w-5" />,
    color: 'from-emerald-500 to-teal-500',
    ring: 'hover:border-emerald-400/60 dark:hover:border-emerald-400/50',
    skills: [
      'Multi-tenant Workspaces',
      'Role-Based Access',
      'POS & Kitchen Systems',
      'QR Ordering & Tracking',
      'Offline-first Tills',
      'Invoice PDFs',
      'WhatsApp Approvals',
      'Super-admin Panels',
    ],
  },
  {
    title: 'Full-Stack Development',
    description:
      'Production web apps end to end, from database design and APIs to fast, polished interfaces people enjoy using.',
    icon: <Code2 className="h-5 w-5" />,
    color: 'from-blue-600 to-cyan-500',
    ring: 'hover:border-blue-400/60 dark:hover:border-blue-400/50',
    skills: [
      'Next.js & React',
      'Node.js & Express',
      'TypeScript',
      'PostgreSQL & Prisma',
      'Redis & Socket.IO',
      'REST APIs',
      'Electron Desktop Apps',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Machine Learning',
    description:
      'Model workflows from raw data to evaluated, deployable predictions, with honest metrics at every step.',
    icon: <Database className="h-5 w-5" />,
    color: 'from-sky-500 to-blue-600',
    ring: 'hover:border-sky-400/60 dark:hover:border-sky-400/50',
    skills: [
      'Supervised Learning',
      'Classification & Regression',
      'Feature Engineering',
      'Data Preprocessing',
      'Model Training',
      'Model Evaluation',
      'Scikit-learn',
      'Pandas & NumPy',
    ],
  },
  {
    title: 'Deep Learning & Vision',
    description:
      'Computer-vision systems for detection, restoration and verification, built and tested on real images.',
    icon: <Eye className="h-5 w-5" />,
    color: 'from-amber-500 to-orange-500',
    ring: 'hover:border-amber-400/60 dark:hover:border-amber-400/50',
    skills: [
      'TensorFlow',
      'PyTorch',
      'OpenCV',
      'Object Detection',
      'Face Detection',
      'Image Restoration',
      'Deepfake Detection',
      'Image Processing',
    ],
  },
  {
    title: 'NLP & Generative AI',
    description:
      'Language systems that answer from real documents: retrieval, embeddings and grounded generation.',
    icon: <BrainCircuit className="h-5 w-5" />,
    color: 'from-violet-500 to-fuchsia-500',
    ring: 'hover:border-violet-400/60 dark:hover:border-violet-400/50',
    skills: [
      'RAG Systems',
      'LangChain',
      'Vector Databases',
      'Embeddings',
      'Semantic Search',
      'Sentiment Analysis',
      'Text Classification',
      'Prompt Engineering',
    ],
  },
  {
    title: 'SEO, Stores & Growth',
    description:
      'Websites built to be found and to sell: technical SEO, programmatic pages and conversion-first storefronts.',
    icon: <SearchCheck className="h-5 w-5" />,
    color: 'from-rose-500 to-orange-500',
    ring: 'hover:border-rose-400/60 dark:hover:border-rose-400/50',
    skills: [
      'Technical & Local SEO',
      'Programmatic Pages',
      'Multilingual Sites',
      'Shopify Stores',
      'E-commerce UX',
      'Analytics & Search Console',
      'Performance Tuning',
      'Content Systems',
    ],
  },
];

const logoSkills = [
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'TensorFlow', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
  { name: 'PyTorch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
  { name: 'OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
  { name: 'Scikit-learn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
];

const proofPoints = [
  {
    title: 'Products people use daily',
    detail: 'Dine3D runs a real restaurant operation; Tool Mixo serves 109 free tools in eight languages.',
  },
  {
    title: 'Built, tested, shipped',
    detail: 'Offline tills, role permissions and approval flows are tested as owner, worker and customer before release.',
  },
  {
    title: 'Found on Google',
    detail: 'Programmatic SEO systems with sitemaps of 1,000+ URLs, structured data and Search Console monitoring.',
  },
  {
    title: 'AI with real data',
    detail: 'RAG, vision and ML projects documented with context, approach, results and stack, not just screenshots.',
  },
];

const metrics = [
  { value: '29', label: 'Projects Documented' },
  { value: '5', label: 'Own Products Built' },
  { value: '109', label: 'Live Tools on Tool Mixo' },
  { value: 'QAU', label: 'Computer Science Graduate' },
];

const Skills: React.FC = () => {
  const [titleRef, isTitleVisible] = useScrollAnimation(0.2);
  const [groupsRef, visibleGroups] = useStaggeredAnimation(skillGroups.length, 110);
  const [proofRef, isProofVisible] = useScrollAnimation(0.2);
  const [metricsRef, isMetricsVisible] = useScrollAnimation(0.2);

  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="skills-ambient skills-ambient-one" />
        <div className="skills-ambient skills-ambient-two" />
        <div className="skills-ambient skills-ambient-three" />
      </div>

      <div className="section-shell">
        <div
          ref={titleRef}
          className={`text-center transition-all duration-1000 ${
            isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-blue-700 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            What I do best
          </p>
          <h2 className="section-title">
            Technical <span className="text-blue-600 dark:text-blue-300">Capabilities</span>
          </h2>
          <p className="section-subtitle">
            SaaS products, full-stack engineering and applied AI, proven in live systems:
            a restaurant operating system, a workshop platform, marketplaces and tools used every day.
          </p>
        </div>

        <div
          className={`mt-8 transition-all duration-1000 ${
            isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <div className="skill-marquee glass-panel soft-ring rounded-2xl px-2 sm:px-3">
            <div className="skill-marquee-track">
              {[...logoSkills, ...logoSkills].map((skill, index) => (
                <span key={`${skill.name}-${index}`} className="skill-logo-tile">
                  <img src={skill.icon} alt="" className="h-8 w-8 object-contain" loading="lazy" />
                  <span>{skill.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div ref={groupsRef} className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <article
              key={group.title}
              className={`glass-panel soft-ring group flex flex-col rounded-3xl border border-transparent p-6 transition-all duration-700 hover:-translate-y-1 hover:shadow-2xl ${group.ring} ${
                visibleGroups[index] ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`rounded-2xl bg-gradient-to-br ${group.color} p-3 text-white shadow-lg transition-transform duration-300 group-hover:scale-105`}
                >
                  {group.icon}
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug text-slate-900 dark:text-slate-100">
                  {group.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {group.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={`${group.title}-${skill}`}
                    className="rounded-full border border-slate-200/80 bg-white/60 px-2.5 py-1 text-xs font-semibold text-slate-700 transition duration-300 hover:border-blue-300 hover:text-blue-700 dark:border-slate-700/70 dark:bg-slate-900/40 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div
          ref={proofRef}
          className={`mt-8 transition-all duration-1000 ${
            isProofVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <div className="glass-panel soft-ring rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-3 text-white shadow-lg">
                <Rocket className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  Execution Strength
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Not percentages on a bar. Proof from systems that are live right now.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {proofPoints.map((point, index) => (
                <div
                  key={point.title}
                  className={`border-l-2 border-blue-500/50 pl-4 transition-all duration-500 ${
                    isProofVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <p className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                    {point.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {point.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          ref={metricsRef}
          className={`mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 transition-all duration-1000 ${
            isMetricsVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`glass-panel soft-ring rounded-2xl px-4 py-5 text-center transition-all duration-500 ${
                isMetricsVisible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <p className="font-display text-3xl font-semibold text-blue-600 dark:text-blue-300">
                {metric.value}
              </p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
