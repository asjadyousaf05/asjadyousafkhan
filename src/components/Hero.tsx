import React from 'react';
import { ArrowDownRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import MyCV from './asjad_yousaf_khan.pdf';
import profileImage from '../profile.jpg';
import { navigateTo } from '../utils/navigation';

const stats = [
  { value: '29', label: 'Projects' },
  { value: '5', label: 'Own Products' },
  { value: '109', label: 'Live Tools' },
];

const Hero: React.FC = () => {
  const [copyRef, isCopyVisible] = useScrollAnimation(0.25);
  const [mediaRef, isMediaVisible] = useScrollAnimation(0.2);

  return (
    <section id="hero" className="relative pb-20 pt-16 sm:pb-24 sm:pt-20">
      <div className="section-shell relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
          <div
            ref={copyRef}
            className={`transition-all duration-700 ${
              isCopyVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <span className="chip">
              <Sparkles className="mr-2 h-3.5 w-3.5" />
              Software Engineer · AI Developer · Founder, Novalix
            </span>

            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-6xl">
              I build SaaS products and{' '}
              <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                AI systems
              </span>{' '}
              businesses run on.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
              Founder of Novalix and builder of Dine3D, a restaurant operating system, WarshaRun,
              a workshop management SaaS, and Tool Mixo, 109 free tools in eight languages.
              Computer Science graduate from Quaid-i-Azam University, with hands-on machine
              learning, computer vision and RAG work behind the products.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => navigateTo('/projects')} className="btn-primary">
                View Projects
                <ArrowDownRight className="ml-2 h-4 w-4" />
              </button>
              <a href={MyCV} download className="btn-secondary">
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://github.com/asjadyousaf05"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-4"
              >
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/asjad-yousaf-khan-066680269"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-4"
              >
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <div
            ref={mediaRef}
            className={`transition-all duration-700 ${
              isMediaVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <div className="glass-panel soft-ring overflow-hidden rounded-3xl p-3">
              <img
                src={profileImage}
                alt="Asjad Yousaf Khan"
                className="h-[360px] w-full rounded-2xl object-cover sm:h-[440px]"
                loading="eager"
              />
            </div>

            <div className="mt-5 grid grid-cols-3 divide-x divide-slate-200/80 border-y border-slate-200/80 py-4 text-center dark:divide-slate-700/70 dark:border-slate-700/70">
              {stats.map((stat) => (
                <div key={stat.label} className="px-3">
                  <p className="font-display text-2xl font-semibold text-blue-600 dark:text-blue-300">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
