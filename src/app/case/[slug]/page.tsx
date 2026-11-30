import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { caseStudies } from '../../../types/portfolio';

export async function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({
    slug: caseStudy.slug,
  }));
}

const icons = {
  arrowLeft: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12 19 5 12 12 5" />
    </svg>
  ),
  target: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  search: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  layers: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  checkCircle: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  ),
  calendar: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  building: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  user: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  clock: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  download: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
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
};

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = caseStudies.find((c) => c.slug === slug);

  if (!caseStudy) {
    return {
      title: 'Case Not Found — Bruno Entringer',
    };
  }

  return {
    title: `${caseStudy.title} — Bruno Entringer`,
    description: `${caseStudy.subtitle} | ${caseStudy.company} | ${caseStudy.role} | ${caseStudy.period}`,
    openGraph: {
      title: `${caseStudy.title} — Bruno Entringer`,
      description: `${caseStudy.subtitle} | ${caseStudy.company}`,
      type: 'article',
      images: [{ url: caseStudy.heroImage, width: 1200, height: 630, alt: caseStudy.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${caseStudy.title} — Bruno Entringer`,
      description: caseStudy.subtitle,
      images: [caseStudy.heroImage],
    },
    other: {
      'theme-color': '#141A24',
    },
  };
}

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((c) => c.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <article className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-sticky bg-semantic-background/90 backdrop-blur-sm border-b border-semantic-border">
        <nav className="container-custom flex items-center justify-between h-16" aria-label="Navegação principal">
          <Link href="/" className="font-heading font-bold text-heading-lg text-semantic-text-primary" aria-label="Bruno Entringer — Início">
            BE
          </Link>
          <Link href="#projects" className="btn btn-ghost btn-sm hidden md:flex items-center gap-2">
            {icons.arrowLeft}
            Voltar aos Cases
          </Link>
        </nav>
      </header>

      <main className="flex-1 pt-16">
        {/* Hero */}
        <section className="section min-h-[60vh] flex items-center" aria-labelledby="case-hero-title">
          <div className="container-custom">
            <div className="max-w-4xl animate-fade-in">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="badge badge-brand">{caseStudy.company.split(' ')[0]}</span>
                <span className="badge badge-accent">{caseStudy.role}</span>
                <span className="badge badge-neutral">{caseStudy.period}</span>
              </div>
              <h1 id="case-hero-title" className="hero-title mb-4 text-balance">
                {caseStudy.title}
              </h1>
              <p className="hero-subtitle mb-8 max-w-2xl">
                {caseStudy.subtitle}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-body-sm">
                <div className="flex items-center gap-2 text-semantic-text-secondary">
                  {icons.calendar}
                  <span>{caseStudy.period}</span>
                </div>
                <div className="flex items-center gap-2 text-semantic-text-secondary">
                  {icons.building}
                  <span>{caseStudy.company}</span>
                </div>
                <div className="flex items-center gap-2 text-semantic-text-secondary">
                  {icons.user}
                  <span>{caseStudy.role}</span>
                </div>
                <div className="flex items-center gap-2 text-semantic-text-secondary">
                  {icons.clock}
                  <span>{caseStudy.duration}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hero Image */}
        <section className="section bg-semantic-surface" aria-label="Imagem do projeto">
          <div className="container-custom">
            <div className="aspect-video max-w-5xl mx-auto rounded-card overflow-hidden bg-neutral-100 dark:bg-neutral-800">
              <div className="absolute inset-0 flex items-center justify-center text-semantic-text-tertiary">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* Overview */}
        <section className="section" aria-labelledby="overview-title">
          <div className="container-custom">
            <div className="section-narrow max-w-3xl">
              <h2 id="overview-title" className="section-title mb-6">Visão Geral</h2>
              <div className="prose prose-neutral dark:prose-invert max-w-none">
                <p className="card-body text-body-lg mb-6">{caseStudy.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div>
                    <h3 className="card-title mb-3 flex items-center gap-2">
                      {icons.target}
                      Desafio
                    </h3>
                    <p className="card-body">{caseStudy.challenge}</p>
                  </div>
                  <div>
                    <h3 className="card-title mb-3 flex items-center gap-2">
                      {icons.search}
                      Abordagem
                    </h3>
                    <p className="card-body">{caseStudy.approach}</p>
                  </div>
                </div>

                <div>
                  <h3 className="card-title mb-3 flex items-center gap-2">
                    {icons.layers}
                    Solução
                  </h3>
                  <p className="card-body mb-6">{caseStudy.solution}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Metrics */}
        <section className="section bg-semantic-surface" aria-labelledby="metrics-title">
          <div className="container-custom">
            <div className="section-narrow mb-12">
              <h2 id="metrics-title" className="section-title mb-4">Métricas de Impacto</h2>
              <p className="section-subtitle">Resultados mensuráveis validados em produção.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
              {caseStudy.metrics.map((metric, index) => (
                <div key={index} className="card p-6 text-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div className="metric-value text-accent-600 dark:text-accent-400 mb-2">
                    {metric.value}
                  </div>
                  <div className="metric-label">{metric.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="section" aria-labelledby="deliverables-title">
          <div className="container-custom">
            <div className="section-narrow max-w-3xl mb-12">
              <h2 id="deliverables-title" className="section-title mb-4">Entregáveis</h2>
              <p className="section-subtitle">Artefatos de PM e Design produzidos durante o projeto.</p>
            </div>
            <div className="max-w-3xl">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3" role="list">
                {caseStudy.deliverables.map((deliverable, index) => (
                  <li key={index} className="flex items-start gap-3 p-4 card rounded-card animate-slide-up" style={{ animationDelay: `${index * 50}ms` }}>
                    <div className="w-6 h-6 rounded-full bg-brand-100 dark:bg-brand-800/30 flex items-center justify-center text-brand-700 dark:text-brand-200 flex-shrink-0 mt-0.5">
                      {icons.checkCircle}
                    </div>
                    <span className="card-body">{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Skills & Tools */}
        <section className="section bg-semantic-surface" aria-labelledby="skills-tools-title">
          <div className="container-custom">
            <div className="section-narrow max-w-3xl mb-12">
              <h2 id="skills-tools-title" className="section-title mb-4">Skills & Ferramentas</h2>
              <p className="section-subtitle">Competências e stack utilizadas neste projeto.</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <div>
                <h3 className="card-title mb-4 flex items-center gap-2">
                  {icons.target}
                  PM Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.pmTags.slice(0, 12).map((tag) => (
                    <span key={tag} className="tag tag-brand">{tag}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="card-title mb-4 flex items-center gap-2">
                  {icons.layers}
                  Design Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.designTags.slice(0, 12).map((tag) => (
                    <span key={tag} className="tag tag-accent">{tag}</span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="card-title mb-4 flex items-center gap-2">
                  {icons.search}
                  Ferramentas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.tools.map((tool) => (
                    <span key={tool} className="tag tag-neutral">{tool}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section" aria-labelledby="cta-title">
          <div className="container-custom">
            <div className="card-elevated p-8 md:p-12 text-center max-w-2xl mx-auto">
              <h2 id="cta-title" className="section-title mb-4">Gostou deste case?</h2>
              <p className="card-body mb-8 max-w-lg mx-auto">
                Vamos conversar sobre como posso trazer resultados similares para seu produto.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="#contact" className="btn btn-primary btn-lg">
                  Entrar em Contato
                  {icons.externalLink}
                </Link>
                <Link href="#projects" className="btn btn-secondary btn-lg">
                  Ver Outros Cases
                  {icons.chevronRight}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-semantic-surface border-t border-semantic-border" role="contentinfo">
        <div className="container-custom py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="footer-text">© 2025 Bruno Entringer. Todos os direitos reservados.</p>
            <div className="flex items-center gap-6">
              <a href="https://www.linkedin.com/in/entringerbru" target="_blank" rel="noopener noreferrer" className="footer-text hover:text-semantic-text-primary transition-colors" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a href="mailto:bru.entringer@gmail.com" className="footer-text hover:text-semantic-text-primary transition-colors" aria-label="Email">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </article>
  );
}