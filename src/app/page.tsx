'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  heroContent,
  caseStudies,
  processSteps,
  toolsStack,
  aboutData,
  education,
  certifications,
  personalProjects,
  contactInfo,
} from '../types/portfolio';

const icons = {
  compass: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polygon points="12 2 15 12 12 22 9 12 12 2" />
    </svg>
  ),
  search: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  'pen-tool': (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 19l7-7 3 3-7 7-3-3z" />
      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
      <path d="M2 2l7.586 7.586" />
      <circle cx="11" cy="11" r="2" />
    </svg>
  ),
  layers: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  'check-circle': (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  sun: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  ),
  moon: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  ),
  globe: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  mail: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  linkedin: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  download: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  briefcase: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  target: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  globe2: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  ),
  layers2: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  calendar: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  award: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="7" />
      <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  ),
  rocket: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c1.26-1.5-.5-3.74-2-5z" />
      <path d="M12 15h.01" />
      <path d="M12 13.25V9.5" />
      <path d="M9 14a5 5 0 0 1 6 0" />
      <path d="M12 4.75V1.5" />
      <path d="M9.5 3a2.5 2.5 0 0 1 5 0" />
    </svg>
  ),
  externalLink: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  chevronRight: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  building: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  ),
};

// BE Logo Options - 3 proposals for approval
// Proposta 1: Monogram interligado (letras B e E compartilhando traço)
const logoProposal1 = (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1D4ED8" />
        <stop offset="100%" stopColor="#E06B0D" />
      </linearGradient>
    </defs>
    <path d="M8 8V32M8 8H20M8 20H18" stroke="url(#logoGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M22 8V32M22 8H34M22 20H32" stroke="url(#logoGradient)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    <line x1="20" y1="20" x2="22" y2="20" stroke="url(#logoGradient)" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
  </svg>
);

// Proposta 2: Geométrico minimalista (B e E como formas negativas)
const logoProposal2 = (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="4" y="4" width="32" height="32" rx="6" fill="#141A24" />
    <path d="M12 10V30M12 10H22M12 20H20" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M26 10V30M26 10H34M26 20H32" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="24" cy="20" r="2" fill="#E06B0D" />
  </svg>
);

// Proposta 3: Typographic ligature (BE como uma palavra única)
const logoProposal3 = (
  <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <text x="20" y="28" fontFamily="Inter, system-ui, sans-serif" fontSize="24" fontWeight="700" fill="#141A24" textAnchor="middle" letterSpacing="-2">BE</text>
    <path d="M12 30 Q20 34 28 30" stroke="#E06B0D" strokeWidth="3" fill="none" strokeLinecap="round" />
  </svg>
);

// Active logo (new approved logo from Nexo/Artes)
const ActiveBELogo = (
  <img
    src="/BrunoEntringer-logo.png"
    alt="Bruno Entringer logo"
    className="h-8 w-auto object-contain"
    loading="eager"
    decoding="async"
  />
);

// IntersectionObserver hook for scroll animations
function useScrollAnimation(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

// Animated skill bar component
function SkillBar({ skill, percentage }: { skill: string; percentage: number }) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div ref={ref} className="w-full min-w-0">
      <div className="flex justify-between text-body-sm mb-2 flex-wrap gap-2">
        <span className="font-medium text-semantic-text-primary truncate flex-1 min-w-0">{skill}</span>
        <span className="text-semantic-text-tertiary font-mono whitespace-nowrap">{percentage}%</span>
      </div>
      <div className="h-3 bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden relative min-w-0">
        <div
          className="h-full bg-gradient-to-r from-accent-500 to-accent-600 rounded-full transition-all duration-1000 ease-out"
          style={{
            width: isVisible ? `${percentage}%` : '0%',
          }}
        />
        {/* Glow effect at the end of the bar */}
        {isVisible && percentage > 80 && (
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-accent-400 rounded-full blur opacity-60" />
        )}
      </div>
    </div>
  );
}

// Process step card component
function ProcessStepCard({ step, index }: { step: typeof processSteps[0]; index: number }) {
  return (
    <div key={step.id} className="card p-6 animate-slide-up flex flex-col min-w-0" style={{ animationDelay: `${index * 150}ms` }}>
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-brand-100 dark:bg-brand-800/30 flex items-center justify-center text-brand-700 dark:text-brand-200 flex-shrink-0">
          {icons[step.icon as keyof typeof icons]}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="card-title">{step.phase}. {step.title}</h3>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-body-sm">
        <div className="min-w-0">
          <p className="font-medium text-semantic-text-tertiary uppercase tracking-wider text-xs mb-1">PM Outcome</p>
          <p className="text-semantic-text-secondary text-safe">{step.pmOutcome}</p>
        </div>
        <div className="min-w-0">
          <p className="font-medium text-semantic-text-tertiary uppercase tracking-wider text-xs mb-1">Design Deliverable</p>
          <p className="text-semantic-text-secondary text-safe">{step.designDeliverable}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {step.companies.map((company, i) => (
          <span key={i} className="tag tag-brand flex items-center gap-1 text-xs">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
            {company}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<'pt' | 'en'>('pt');

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialDark = savedTheme ? savedTheme === 'dark' : prefersDark;
    setDarkMode(initialDark);
    document.documentElement.classList.toggle('dark', initialDark);
  }, []);

  useEffect(() => {
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'pt' ? 'en' : 'pt'));
  };

  // Skills data for the Skills section
  const pmSkills = [
    { skill: 'Product Strategy & Vision', pct: 95 },
    { skill: 'Discovery & Opportunity Solution Tree', pct: 90 },
    { skill: 'Roadmapping & Prioritization (RICE, ICE, WSJF)', pct: 90 },
    { skill: 'OKRs & North Star Metrics', pct: 95 },
    { skill: 'PLG & Growth Loops', pct: 85 },
    { skill: 'GTM Strategy & Launch', pct: 85 },
    { skill: 'Stakeholder Alignment & Leadership', pct: 90 },
    { skill: 'A/B Testing & Experimentation', pct: 90 },
    { skill: 'Funnel Analysis & Cohort Analysis', pct: 90 },
    { skill: 'Retention, Churn, Activation', pct: 95 },
    { skill: 'SQL for Product Analytics', pct: 85 },
    { skill: 'Amplitude, Mixpanel, BigQuery, GA, Looker', pct: 90 },
  ];

  const designSkills = [
    { skill: 'Visual Design', pct: 90 },
    { skill: 'Interaction Design', pct: 85 },
    { skill: 'Design Systems & Design Tokens (Figma)', pct: 95 },
    { skill: 'Component Library & Design Handoff', pct: 90 },
    { skill: 'Accessibility (WCAG 2.1 AA)', pct: 95 },
    { skill: 'Service Design', pct: 90 },
    { skill: 'User Research (JTBD, interviews)', pct: 85 },
    { skill: 'Journey Mapping & Service Blueprint', pct: 90 },
    { skill: 'Prototyping (lo-fi → hi-fi)', pct: 90 },
    { skill: 'Usability Testing', pct: 85 },
    { skill: 'UX Writing', pct: 80 },
    { skill: 'Design QA & Review Process', pct: 85 },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-sticky bg-semantic-background/90 backdrop-blur-sm border-b border-semantic-border">
        <nav className="container-custom flex items-center justify-between h-16" aria-label="Navegação principal">
          <Link href="/" className="flex items-center gap-2" aria-label="Bruno Entringer — Início">
            {ActiveBELogo}
            <span className="font-heading font-bold text-heading-lg text-semantic-text-primary hidden sm:block">
              Bruno Entringer
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#projects" className="nav-link">Cases</a>
            <a href="#process" className="nav-link">Processo</a>
            <a href="#tools" className="nav-link">Ferramentas</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#about" className="nav-link">Sobre</a>
            <a href="#contact" className="nav-link">Contato</a>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="btn btn-ghost btn-sm text-body-sm"
              aria-label={language === 'pt' ? 'Change to English' : 'Mudar para Português'}
            >
              {language.toUpperCase()}
            </button>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="btn btn-ghost btn-sm p-2"
              aria-label={darkMode ? 'Modo claro' : 'Modo escuro'}
            >
              {darkMode ? icons.sun : icons.moon}
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section id="home" className="section min-h-[calc(100vh-4rem)] flex items-center" aria-labelledby="hero-title">
          <div className="container-narrow w-full">
            <div className="max-w-4xl animate-fade-in">
              <p className="section-eyebrow">Portfolio</p>
              <h1 id="hero-title" className="hero-title mb-6 text-balance">
                {heroContent.headline}
              </h1>
              <p className="hero-subtitle mb-8 max-w-2xl text-safe">
                {heroContent.subheadline}
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  href={heroContent.ctaPrimary.href}
                  className="btn btn-primary btn-lg"
                >
                  {heroContent.ctaPrimary.label}
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <a
                  href={heroContent.ctaSecondary.href}
                  className="btn btn-secondary btn-lg"
                  download
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {heroContent.ctaSecondary.label}
                </a>
              </div>
              <div className="flex flex-wrap gap-3 text-body-sm text-semantic-text-tertiary">
                <span className="badge badge-brand">PM & Designer</span>
                <span className="badge badge-neutral">7+ anos exp.</span>
                <span className="badge badge-neutral">São Paulo, BR</span>
                <span className="badge badge-neutral">Remote-first</span>
                <span className="badge badge-neutral">PT/EN/DE</span>
              </div>
            </div>
          </div>
        </section>

        {/* Projects / Cases */}
        <section id="projects" className="section bg-semantic-surface" aria-labelledby="projects-title">
          <div className="container-custom">
            <div className="section-narrow mb-16">
              <p className="section-eyebrow">Projetos Selecionados</p>
              <h2 id="projects-title" className="section-title mb-4">5 Cases com Métricas Validadas</h2>
              <p className="section-subtitle">Cada case combina Product Management e Product Design end-to-end — do discovery ao ship, com métricas de negócio mensuráveis.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {caseStudies.map((caseStudy, index) => {
                // Map case study to logo file
                const logoMap: Record<string, string> = {
                  'eudora-app': '/eudora-logo.png',
                  'data-lake-zahg': '/zahg-logo.png',
                  'analytics-governance-bank': '/Accenture-logo.png',
                  'cross-sell-daki': '/daki-logo.png',
                  'job-board-novo-mercado': '/novomercado-logo.png',
                };
                const logoSrc = logoMap[caseStudy.id] || null;

                return (
                  <article
                    key={caseStudy.id}
                    className="card-interactive group animate-slide-up flex flex-col"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="aspect-video bg-neutral-100 dark:bg-neutral-800 rounded-t-card overflow-hidden relative flex-shrink-0">
                      <div className="absolute inset-0 flex items-center justify-center text-semantic-text-tertiary">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <polyline points="21 15 16 10 5 21" />
                        </svg>
                      </div>
                      {/* Company logo - assets from Nexo/Artes - 15% larger */}
                      {logoSrc && (
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <Image
                            src={logoSrc}
                            alt={`${caseStudy.company} logo`}
                            width={46}
                            height={46}
                            className="w-11.5 h-11.5 object-contain"
                            priority={index < 3}
                          />
                        </div>
                      )}
                      <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-1.5">
                        <span className="tag tag-brand text-safe">{caseStudy.company.split(' ')[0]}</span>
                        <span className="tag tag-accent text-safe">{caseStudy.role}</span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1 min-w-0">
                      <h3 className="card-title mb-2 text-safe">{caseStudy.title}</h3>
                      <p className="text-body-sm text-semantic-text-tertiary mb-4 text-safe">{caseStudy.subtitle}</p>
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {caseStudy.metrics.slice(0, 2).map((metric, i) => (
                          <div key={i} className="text-body-sm flex items-center gap-1 min-w-0">
                            <span className="font-semibold text-semantic-text-primary whitespace-nowrap">{metric.value}</span>
                            <span className="text-semantic-text-tertiary text-safe">{metric.label}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-4 flex-safe">
                        {caseStudy.pmTags.slice(0, 4).map((tag) => (
                          <span key={tag} className="tag tag-brand text-safe">{tag}</span>
                        ))}
                        {caseStudy.designTags.slice(0, 2).map((tag) => (
                          <span key={tag} className="tag tag-accent text-safe">{tag}</span>
                        ))}
                      </div>
                      <Link
                        href={`/case/${caseStudy.slug}`}
                        className="btn btn-ghost btn-sm w-full justify-start group-hover:text-brand-900 dark:group-hover:text-brand-100 mt-auto"
                      >
                        Ver case completo
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* Tools Stack */}
        <section id="tools" className="section" aria-labelledby="tools-title">
          <div className="container-custom">
            <div className="section-narrow mb-12">
              <p className="section-eyebrow">Stack</p>
              <h2 id="tools-title" className="section-title mb-4">Ferramentas do Dia a Dia</h2>
              <p className="section-subtitle">Stack consolidada para PM analytics-led e Design systems-first.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 flex-safe">
              {toolsStack.map((tool, index) => (
                <span key={tool.name} className="tag tag-neutral text-safe transition-colors hover:bg-brand-100 dark:hover:bg-brand-800 hover:text-brand-900 dark:hover:text-brand-100">
                  {tool.name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Process - Responsive card layout */}
        <section id="process" className="section bg-semantic-surface" aria-labelledby="process-title">
          <div className="container-custom">
            <div className="section-narrow mb-16">
              <p className="section-eyebrow">Metodologia</p>
              <h2 id="process-title" className="section-title mb-4">Processo em 5 Fases</h2>
              <p className="section-subtitle">Dual-track contínuo: Discovery e Delivery integrados. Cada fase conecta outcomes de PM + deliverables de Design às empresas onde foram aplicados.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
              {processSteps.map((step, index) => (
                <ProcessStepCard key={step.id} step={step} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Skills - with animated bars */}
        <section id="skills" className="section" aria-labelledby="skills-title">
          <div className="container-custom">
            <div className="section-narrow mb-16">
              <p className="section-eyebrow">Competências</p>
              <h2 id="skills-title" className="section-title mb-4">Skills PM & Design</h2>
              <p className="section-subtitle">Competências validadas em produção. Barras indicam nível de proficiência (auto-avaliação baseada em entregas reais).</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Product Management Skills */}
              <div className="card p-6 md:p-8 min-w-0">
                <h3 className="card-title mb-6 flex items-center gap-2 flex-wrap">
                  <span className="w-10 h-10 rounded-lg bg-brand-100 dark:bg-brand-800/30 flex items-center justify-center text-brand-700 dark:text-brand-200 flex-shrink-0">
                    {icons.target}
                  </span>
                  Product Management
                </h3>
                <div className="space-y-5">
                  {pmSkills.map((item) => (
                    <SkillBar key={item.skill} skill={item.skill} percentage={item.pct} />
                  ))}
                </div>
              </div>
              
              {/* Product Design Skills */}
              <div className="card p-6 md:p-8 min-w-0">
                <h3 className="card-title mb-6 flex items-center gap-2 flex-wrap">
                  <span className="w-10 h-10 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center text-accent-700 dark:text-accent-200 flex-shrink-0">
                    {icons.layers2}
                  </span>
                  Product Design
                </h3>
                <div className="space-y-5">
                  {designSkills.map((item) => (
                    <SkillBar key={item.skill} skill={item.skill} percentage={item.pct} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="section bg-semantic-surface" aria-labelledby="certifications-title">
          <div className="container-custom">
            <div className="section-narrow mb-12">
              <p className="section-eyebrow">Certificações</p>
              <h2 id="certifications-title" className="section-title mb-4">Certificações Validadas</h2>
              <p className="section-subtitle">Formações e credenciais reconhecidas pelo mercado.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {certifications.map((cert, index) => (
                <article key={index} className="card p-6 animate-slide-up flex flex-col min-w-0" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-brand-100 dark:bg-brand-800/30 flex items-center justify-center text-brand-700 dark:text-brand-200 flex-shrink-0">
                      {icons.award}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="card-title mb-1 text-safe">{cert.name}</h4>
                      <p className="text-body-sm text-semantic-text-secondary mb-2 text-safe">{cert.provider} • {cert.date}</p>
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-body-sm text-semantic-text-link hover:underline flex items-center gap-1"
                        >
                          Ver credencial
                          {icons.externalLink}
                        </a>
                      )}
                      {cert.expired && (
                        <span className="badge badge-neutral text-xs mt-1">Expirado</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Personal Projects */}
        <section id="personal-projects" className="section" aria-labelledby="personal-projects-title">
          <div className="container-custom">
            <div className="section-narrow mb-12">
              <p className="section-eyebrow">Projetos Pessoais</p>
              <h2 id="personal-projects-title" className="section-title mb-4">Vibe Coding & AI-Assisted Development</h2>
              <p className="section-subtitle">Experimentos com orquestração de agentes AI para desenvolvimento assistido.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {personalProjects.map((project, index) => (
                <article key={index} className="card-interactive p-6 animate-slide-up flex flex-col min-w-0" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center text-accent-700 dark:text-accent-200 flex-shrink-0">
                      {icons.rocket}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="card-title mb-1 text-safe">{project.name}</h3>
                      <p className="text-body-sm text-semantic-text-tertiary text-safe">{project.highlight}</p>
                    </div>
                  </div>
                  <p className="card-body mb-4 text-safe flex-1">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4 flex-safe">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="tag tag-accent text-safe">{tech}</span>
                    ))}
                  </div>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost btn-sm justify-start mt-auto"
                  >
                    Ver projeto
                    {icons.externalLink}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section bg-semantic-surface" aria-labelledby="about-title">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2 min-w-0">
                <p className="section-eyebrow">Sobre</p>
                <h2 id="about-title" className="section-title mb-6">{aboutData.headline}</h2>
                <div className="prose prose-neutral dark:prose-invert max-w-none mb-8 text-safe">
                  <p dangerouslySetInnerHTML={{ __html: aboutData.body }} className="card-body" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                  {aboutData.metrics.map((metric) => (
                    <div key={metric.label} className="text-center p-4 min-w-0">
                      <div className="metric-value">{metric.value}</div>
                      <div className="metric-label mt-1">{metric.label}</div>
                    </div>
                  ))}
                </div>
                <div className="space-y-6">
                  {[
                    { icon: icons.briefcase, title: 'Product Design Leadership', description: '8+ anos liderando design end-to-end para produtos complexos B2B/B2C em fintech, edtech, marketplace, healthtech. Experiência escalando design systems em 7 mercados internacionais.' },
                    { icon: icons.target, title: 'Product Management & Strategy', description: 'Dual-track PM com resultados: churn -21%, AOV +27%, base +40%. Expert em OKRs, Discovery, analytics (Amplitude, BigQuery), roadmaps data-driven.' },
                    { icon: icons.globe2, title: 'Service Design & Systems Thinking', description: 'Service Design practitioner aplicando visão holística a plataformas multi-sided. Service blueprints, ecosystem mapping, design para redes complexas de stakeholders.' },
                    { icon: icons.layers2, title: 'Design Systems & Accessibility', description: 'Construí e governei design systems com 200+ components servindo 4M+ usuários. Advocacia WCAG 2.1 AA. Design tokens, component architecture, adoção cross-team.' },
                  ].map((item, index) => (
                    <div key={index} className="flex gap-4 animate-slide-up min-w-0" style={{ animationDelay: `${index * 100}ms` }}>
                      <div className="w-12 h-12 rounded-lg bg-brand-100 dark:bg-brand-800/30 flex items-center justify-center text-brand-700 dark:text-brand-200 flex-shrink-0">
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <h4 className="card-title mb-1 text-safe">{item.title}</h4>
                        <p className="card-body text-safe">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="space-y-8 min-w-0">
                <div className="card p-6 min-w-0">
                  <h3 className="card-title mb-4 flex items-center gap-2 flex-wrap">
                    <span className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-800/30 flex items-center justify-center text-brand-700 dark:text-brand-200 flex-shrink-0">
                      {icons.calendar}
                    </span>
                    Formação
                  </h3>
                  <ul className="space-y-4">
                    {education.map((edu) => (
                      <li key={edu.degree} className="flex flex-col gap-1 min-w-0">
                        <span className="font-medium text-semantic-text-primary text-safe">{edu.degree}</span>
                        <span className="text-body-sm text-semantic-text-tertiary text-safe">{edu.institution}</span>
                        {edu.period && <span className="text-body-sm text-semantic-text-tertiary text-safe">{edu.period}</span>}
                        {edu.status && <span className="badge badge-brand text-xs mt-1">{edu.status}</span>}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card p-6 min-w-0">
                  <h3 className="card-title mb-4 flex items-center gap-2 flex-wrap">
                    <span className="w-8 h-8 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center text-accent-700 dark:text-accent-200 flex-shrink-0">
                      {icons.globe}
                    </span>
                    Idiomas
                  </h3>
                  <ul className="space-y-2">
                    {aboutData.languages.map((lang) => (
                      <li key={lang} className="flex items-center gap-2 text-body text-semantic-text-secondary min-w-0">
                        <span className="w-2 h-2 rounded-full bg-brand-500 flex-shrink-0" aria-hidden="true" />
                        <span className="text-safe">{lang}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section" aria-labelledby="contact-title">
          <div className="container-custom">
            <div className="section-narrow text-center mb-12">
              <p className="section-eyebrow">Contato</p>
              <h2 id="contact-title" className="section-title mb-4">Vamos Conversar?</h2>
              <p className="section-subtitle">Aberto a oportunidades como Product Manager, Growth PM, Product Lead, Staff Product Designer ou Design Lead. Remote-first, global.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <a
                href={`mailto:${contactInfo.email}`}
                className="card p-6 text-center hover:shadow-card-hover transition-shadow min-w-0"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-100 dark:bg-brand-800/30 flex items-center justify-center text-brand-700 dark:text-brand-200 mx-auto mb-4">
                  {icons.mail}
                </div>
                <h3 className="card-title mb-1">Email</h3>
                <p className="card-body text-semantic-text-link hover:underline text-safe">{contactInfo.email}</p>
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="card p-6 text-center hover:shadow-card-hover transition-shadow min-w-0"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-100 dark:bg-brand-800/30 flex items-center justify-center text-brand-700 dark:text-brand-200 mx-auto mb-4">
                  {icons.linkedin}
                </div>
                <h3 className="card-title mb-1">LinkedIn</h3>
                <p className="card-body text-semantic-text-link hover:underline text-safe">linkedin.com/in/entringerbru</p>
              </a>
              <a
                href={contactInfo.cv}
                download
                className="card p-6 text-center hover:shadow-card-hover transition-shadow min-w-0"
              >
                <div className="w-12 h-12 rounded-lg bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center text-accent-700 dark:text-accent-200 mx-auto mb-4">
                  {icons.download}
                </div>
                <h3 className="card-title mb-1">Baixar CV</h3>
                <p className="card-body text-semantic-text-link">PDF otimizado para ATS</p>
              </a>
            </div>
            <p className="footer-text text-center mt-8 text-safe">
              {contactInfo.location} • {contactInfo.languages.join(' / ')} • {aboutData.availability}
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-semantic-surface border-t border-semantic-border" role="contentinfo">
        <div className="container-custom py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 min-w-0">
              <Image
                src="/BrunoEntringer-logo.png"
                alt="Bruno Entringer logo"
                width={32}
                height={32}
                className="w-8 h-8 object-contain flex-shrink-0"
              />
              <p className="footer-text text-safe">© 2025 Bruno Entringer. Todos os direitos reservados.</p>
            </div>
            <div className="flex items-center gap-6">
              <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="footer-text hover:text-semantic-text-primary transition-colors" aria-label="LinkedIn">
                {icons.linkedin}
              </a>
              <a href={`mailto:${contactInfo.email}`} className="footer-text hover:text-semantic-text-primary transition-colors" aria-label="Email">
                {icons.mail}
              </a>
              <a href={contactInfo.portfolio} className="footer-text hover:text-semantic-text-primary transition-colors" aria-label="Portfolio">
                {icons.globe}
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}