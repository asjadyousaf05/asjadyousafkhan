import React from 'react';
import { BadgeCheck, CalendarDays, GraduationCap, MapPin } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const focusAreas = [
  'SaaS products end to end: roles, billing flows, dashboards, QR tracking and offline-first tills',
  'Full-stack engineering with Next.js, Node.js, PostgreSQL and clean, fast interfaces',
  'Machine learning and computer vision: detection, restoration, evaluation and honest metrics',
  'NLP and RAG systems grounded in real documents, with embeddings and semantic search',
];

const coursework = [
  'Machine Learning',
  'Artificial Intelligence',
  'Deep Learning',
  'Computer Vision',
  'Natural Language Processing',
  'Data Structures and Algorithms',
  'Database Systems',
  'Software Engineering',
];

const About: React.FC = () => {
  const [titleRef, isTitleVisible] = useScrollAnimation(0.2);
  const [contentRef, isContentVisible] = useScrollAnimation(0.2);

  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-shell">
        <div
          ref={titleRef}
          className={`text-center transition-all duration-1000 ${
            isTitleVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <h2 className="section-title">
            About <span className="text-blue-600 dark:text-blue-300">Me</span>
          </h2>
          <p className="section-subtitle">
            Software engineer and AI developer building SaaS products businesses run on, backed by
            machine learning, computer vision and RAG work.
          </p>
        </div>

        <div
          ref={contentRef}
          className={`mt-10 grid gap-10 border-y border-slate-200/80 py-10 dark:border-slate-700/70 lg:grid-cols-[1.15fr_0.85fr] transition-all duration-1000 ${
            isContentVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
        >
          <article>
            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Professional Summary
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              I am a software engineer, AI developer and Computer Science graduate from
              Quaid-i-Azam University. I founded Novalix, a software house, and build my own
              products: Dine3D, a restaurant operating system, WarshaRun, a workshop management
              SaaS, and Tool Mixo, 109 free tools in eight languages.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Alongside the products, my AI work covers object and face detection, document
              question answering with RAG, image restoration, sentiment analysis, disease
              prediction and deepfake detection, each documented as a full case study.
            </p>

            <div className="mt-7 divide-y divide-slate-200/80 dark:divide-slate-700/70">
              {focusAreas.map((area) => (
                <div
                  key={area}
                  className="flex items-start gap-3 py-3"
                >
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-300" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{area}</p>
                </div>
              ))}
            </div>
          </article>

          <aside className="divide-y divide-slate-200/80 dark:divide-slate-700/70">
            <section className="pb-6">
              <h4 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                Education
              </h4>
              <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                  BS Computer Science
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                  Quaid-i-Azam University
                </div>
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-blue-600 dark:text-blue-300" />
                  Islamabad, Pakistan
                </div>
              </div>
            </section>

            <section className="py-6">
              <h4 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                Certifications
              </h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li>Google Certified Professional Machine Learning Engineer</li>
                <li>Udemy Certificate</li>
              </ul>
            </section>

            <section className="py-6">
              <h4 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                Coursework
              </h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {coursework.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>

            <section className="pt-6">
              <h4 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                Current Focus
              </h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                <li>Shipping Dine3D and WarshaRun to real businesses</li>
                <li>Growing Tool Mixo with researched, SEO-led tools and guides</li>
                <li>Client websites and AI automation through Novalix</li>
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
