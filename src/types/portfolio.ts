export interface CaseStudy {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  company: string;
  role: string;
  period: string;
  thumbnail: string;
  heroImage: string;
  description: string;
  challenge: string;
  approach: string;
  solution: string;
  deliverables: string[];
  metrics: { label: string; value: string }[];
  pmTags: string[];
  designTags: string[];
  tools: string[];
  duration: string;
}

export interface ProcessStep {
  id: string;
  phase: number;
  title: string;
  pmOutcome: string;
  designDeliverable: string;
  icon: string;
  companies: string[];
}

export interface ToolSkill {
  name: string;
  category: 'PM & Analytics' | 'Design & Research' | 'Collaboration';
  icon?: string;
}

export interface SkillItem {
  name: string;
  category: 'PM' | 'Design';
  proficiency: number;
}

export interface SkillGroup {
  category: 'PM' | 'Design';
  skills: string[];
}

export interface AboutData {
  headline: string;
  body: string;
  metrics: { label: string; value: string }[];
  location: string;
  languages: string[];
  availability: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period?: string;
  status?: string;
}

export interface CertificationItem {
  name: string;
  provider: string;
  date: string;
  credentialUrl?: string;
  expired?: boolean;
}

export interface PersonalProject {
  name: string;
  description: string;
  url: string;
  techStack: string[];
  highlight: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  portfolio: string;
  cv: string;
  location: string;
  languages: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'eudora-app',
    slug: 'eudora-app',
    title: 'Eudora App (CI&T)',
    subtitle: 'MVP 90 dias; Revendedoras ativas +42%',
    company: 'CI&T (cliente Eudora/Boticário)',
    role: 'PM & Designer',
    period: 'Jan–Mar 2020',
    thumbnail: '/cases/eudora-thumb.jpg',
    heroImage: '/cases/eudora-hero.jpg',
    description: 'MVP de aplicativo mobile para revendedoras Eudora lançado em 90 dias. Uniu Product Discovery, OST, North Star e roadmap ágil com design de baixa fidelidade, pesquisa com usuários e service blueprint.',
    challenge: 'Lançar MVP mobile para 100k+ revendedoras em 90 dias, validando value proposition e usabilidade com recursos limitados. Necessidade de alinhar stakeholders de CI&T e Boticário em torno de North Star única.',
    approach: 'Product Discovery com Opportunity Solution Tree (OST), definição de North Star Metric, OKRs e roadmap 90 dias. Design: 15 entrevistas com revendedoras, JTBD, journey mapping, service blueprint, prototipação low-fi, validação de usabilidade, design handoff estruturado.',
    solution: 'MVP lançado no prazo com +42% revendedoras ativas vs baseline e renda média sustentada em 87% pré-crise. Estabeleceu processo de discovery contínuo e design system inicial para evolução do produto.',
    deliverables: [
      'Opportunity Solution Tree + North Star',
      'Roadmap 90 dias com priorização MVP',
      '15 entrevistas JTBD + Journey Maps',
      'Service Blueprint end-to-end',
      'Protótipos low-fi validados',
      'Design Handoff (Figma + specs)',
      'Design System v0.1 (tokens + components)',
    ],
    metrics: [
      { label: 'Tempo para MVP', value: '90 dias' },
      { label: 'Revendedoras ativas', value: '+42%' },
      { label: 'Renda média sustentada', value: '87%' },
      { label: 'Entrevistas usuários', value: '15' },
    ],
    pmTags: ['Product Strategy', 'Discovery', 'MVP', 'Opportunity Solution Tree', 'North Star', 'OKR', 'User Research', 'JTBD', 'Journey Mapping', 'Service Blueprint', 'Stakeholder Alignment', 'Prototyping', 'Low-fidelity Prototyping', 'Roadmapping', 'Prioritization', 'Cross-functional Leadership'],
    designTags: ['Design Systems', 'Design Tokens', 'Design Handoff', 'Component Library', 'Accessibility', 'WCAG', 'Amplitude', 'Mixpanel', 'SQL'],
    tools: ['Figma', 'Miro', 'Jira', 'Amplitude', 'Mixpanel', 'SQL', 'Notion'],
    duration: '90 dias',
  },
  {
    id: 'data-lake-zahg',
    slug: 'data-lake-zahg',
    title: 'Data Lake Zahg',
    subtitle: 'Reports 3 sem → 2h (-99.6%)',
    company: 'Zahg',
    role: 'PM & Designer',
    period: 'Jun 2021–Jun 2022',
    thumbnail: '/cases/zahg-thumb.jpg',
    heroImage: '/cases/zahg-hero.jpg',
    description: 'Produto de dados interno que reduziu tempo de geração de relatórios de 3 semanas para 2 horas, capacitando 12 analistas e reduzindo dependência de engenharia em 70%.',
    challenge: 'Analistas gastavam 3 semanas/mês extraindo e limpando dados manualmente. Engenharia era gargalo para novos relatórios. Falta de governança de dados e visualizações padronizadas.',
    approach: 'Product Strategy para Data Product: Discovery com stakeholders, North Star (data freshness), roadmap priorizado. Design: Service Blueprint do fluxo de dados, Data Visualization components, Design System para data viz, prototipação, testes de usabilidade com analistas.',
    solution: 'Pipeline automatizado + self-service BI. 12 analistas capacitados, dependência de eng -70%. Design system de componentes de data viz reutilizáveis.',
    deliverables: [
      'Product Strategy & North Star (Data Freshness)',
      'Service Blueprint fluxo de dados',
      'Design System Data Viz (components + tokens)',
      'Self-service BI interface',
      'Protótipos hi-fi + Usability Testing',
      'Design Handoff (Figma DevMode + Storybook)',
      'Training docs para 12 analistas',
    ],
    metrics: [
      { label: 'Tempo relatórios', value: '3 sem → 2h (-99.6%)' },
      { label: 'Analistas capacitados', value: '12' },
      { label: 'Dependência engenharia', value: '-70%' },
      { label: 'Componentes data viz', value: '25+' },
    ],
    pmTags: ['Product Strategy', 'Data Products', 'Discovery', 'User Research', 'JTBD', 'Journey Mapping', 'North Star', 'OKR', 'SQL', 'BigQuery', 'Analytics', 'Stakeholder Alignment', 'Training', 'A/B Testing', 'Amplitude', 'Mixpanel', 'Growth Loops', 'Retention', 'Churn', 'Activation', 'PLG'],
    designTags: ['Service Blueprint', 'Data Visualization', 'Design Systems', 'Design Tokens', 'Prototyping', 'Usability Testing', 'Design Handoff', 'Component Library'],
    tools: ['Figma', 'BigQuery', 'SQL', 'Amplitude', 'Mixpanel', 'Miro', 'Storybook', 'Notion'],
    duration: '12 meses',
  },
  {
    id: 'analytics-governance-bank',
    slug: 'analytics-governance-bank',
    title: 'Analytics Governance Banco',
    subtitle: 'Accuracy funis 100%',
    company: 'Accenture (Grande Banco)',
    role: 'PM & Designer',
    period: 'Ago 2018–Jul 2019',
    thumbnail: '/cases/bank-thumb.jpg',
    heroImage: '/cases/bank-hero.jpg',
    description: 'Auditoria de Google Analytics separou call center (38% sessions) vs usuários reais. Restaurou accuracy de funis em 100%. Implementou GTM server-side + data layer eliminando contaminação de dados.',
    challenge: 'Dados de analytics contaminados: 38% das sessões eram de call center, não usuários reais. Funis de conversão imprecisos. Falta de governança de tagging e data layer.',
    approach: 'Discovery com stakeholders de analytics, marketing e TI. Auditoria completa GA. Journey Mapping do fluxo de dados. Service Blueprint da implementação GTM server-side. Design: componentes acessíveis (WCAG 2.1 AA, usuários 65+), prototipação, design system acessível, design handoff.',
    solution: 'GTM server-side + data layer estruturada. Accuracy funis 100%. Governança de analytics implementada. Componentes acessíveis para dashboards internos.',
    deliverables: [
      'Analytics Audit completa',
      'GTM Server-side implementation',
      'Data Layer specification',
      'Service Blueprint implementação',
      'Design System acessível (WCAG 2.1 AA)',
      'Componentes dashboard acessíveis',
      'Protótipos + Design Handoff',
      'Documentação governança analytics',
    ],
    metrics: [
      { label: 'Sessões call center', value: '38% identificadas' },
      { label: 'Accuracy funis', value: '100% restaurada' },
      { label: 'Contaminação dados', value: 'Eliminada' },
      { label: 'Acessibilidade', value: 'WCAG 2.1 AA' },
    ],
    pmTags: ['Discovery', 'User Research', 'Analytics Audit', 'Requirements', 'Roadmap Analytics Governance', 'Stakeholder Management', 'Product Strategy', 'OKR', 'North Star', 'PLG', 'Growth Loops', 'Funnel', 'Cohort', 'A/B Testing', 'Amplitude', 'Mixpanel'],
    designTags: ['Journey Mapping', 'Service Blueprint', 'Accessibility', 'WCAG', 'Prototyping', 'Design Systems', 'Design Tokens', 'Design Handoff', 'Component Library', 'Senior Users'],
    tools: ['Figma', 'Google Analytics', 'GTM', 'BigQuery', 'Looker', 'Jira', 'Miro', 'Notion'],
    duration: '11 meses',
  },
  {
    id: 'cross-sell-daki',
    slug: 'cross-sell-daki',
    title: 'Cross-sell ML DAKI',
    subtitle: 'AOV +27% (p<0.01)',
    company: 'DAKI',
    role: 'PM & Designer',
    period: 'Mai–Dez 2022',
    thumbnail: '/cases/daki-thumb.jpg',
    heroImage: '/cases/daki-hero.jpg',
    description: 'Sistema de recomendação ML para cross-sell no checkout. AOV +27% com significância estatística (p<0.01), attach rate itens complementares +15%. Discovery JTBD com 12 usuários, A/B testing rigoroso.',
    challenge: 'Aumentar AOV sem prejudicar conversão. Necessidade de integrar modelo ML de recomendação no fluxo de checkout existente mantendo WCAG AA e performance.',
    approach: 'Discovery: 12 entrevistas JTBD. Growth: North Star (AOV), OKR, experimentação A/B. Design: Interaction Design do checkout flow, Recommendation UX, Design Tokens para recommendation cards, WCAG AA no checkout, prototipação, Design Handoff (Figma DevMode + Storybook).',
    solution: 'Recommendation cards integrados no checkout com ML. A/B test validou +27% AOV (p<0.01). Attach rate +15%. Checkout acessível e performático.',
    deliverables: [
      'JTBD interviews (12 usuários)',
      'A/B Test design + statistical plan',
      'Checkout Flow redesign',
      'Recommendation UX + Interaction Design',
      'Design Tokens (recommendation cards)',
      'WCAG AA Checkout compliance',
      'Protótipos hi-fi',
      'Design Handoff (Figma DevMode + Storybook)',
    ],
    metrics: [
      { label: 'AOV increase', value: '+27% (p<0.01)' },
      { label: 'Attach rate', value: '+15%' },
      { label: 'Significância estatística', value: 'p<0.01' },
      { label: 'Acessibilidade checkout', value: 'WCAG AA' },
    ],
    pmTags: ['Growth PM', 'A/B Testing', 'Machine Learning', 'Cross-sell', 'AOV', 'Funnel Optimization', 'Checkout Optimization', 'Discovery', 'User Research', 'JTBD', 'Journey Mapping', 'Service Blueprint', 'OKR', 'North Star', 'PLG', 'Retention', 'Churn', 'Activation', 'SQL', 'Amplitude', 'Mixpanel', 'Design Systems', 'Design Tokens', 'Accessibility', 'WCAG', 'Design Handoff', 'Component Library'],
    designTags: ['Interaction Design', 'Prototyping', 'Recommendation Systems', 'Metrics', 'Experimentation', 'Design Systems', 'Design Tokens', 'Accessibility', 'WCAG', 'Design Handoff', 'Component Library'],
    tools: ['Figma', 'Amplitude', 'Mixpanel', 'SQL', 'BigQuery', 'Storybook', 'Jira', 'Miro', 'Notion'],
    duration: '8 meses',
  },
  {
    id: 'job-board-novo-mercado',
    slug: 'job-board-novo-mercado',
    title: 'Mural de Empregos Novo Mercado',
    subtitle: 'Churn -21% (YoY)',
    company: 'Novo Mercado',
    role: 'PM & Designer',
    period: 'Ago 2022–Jun 2023',
    thumbnail: '/cases/novo-mercado-thumb.jpg',
    heroImage: '/cases/novo-mercado-hero.jpg',
    description: 'Marketplace two-sided de empregos para devs. Churn -21% YoY, LTV +34%, match rate aluno-vaga 68%. Product Strategy, GTM, cohort analysis (churn month 3 = 45% → alvo), OST.',
    challenge: 'Churn alto no mês 3 (45%). Necessidade de melhorar match aluno-vaga e retenção em marketplace two-sided. GTM para aquisição e retenção.',
    approach: 'Product Strategy + GTM. OST para oportunidades. Cohort analysis identificou churn month 3. Design: Service Blueprint two-sided, Journey Mapping, Marketplace UX, Design System two-sided, Prototyping, A/B Test (card vs list layout), Design Handoff.',
    solution: 'Match algorithm UX melhorado, onboarding redesign, engagement loops. Churn -21% YoY, LTV +34%, match rate 68%.',
    deliverables: [
      'Product Strategy + OST',
      'GTM Strategy',
      'Cohort Analysis (churn month 3)',
      'Service Blueprint Two-sided Marketplace',
      'Journey Mapping (aluno + empresa)',
      'Design System Two-sided Marketplace',
      'A/B Test: Card vs List Layout',
      'Protótipos + Design Handoff',
    ],
    metrics: [
      { label: 'Churn reduction', value: '-21% YoY' },
      { label: 'LTV increase', value: '+34%' },
      { label: 'Match rate aluno-vaga', value: '68%' },
      { label: 'Churn month 3', value: '45% → otimizado' },
    ],
    pmTags: ['Product Strategy', 'GTM', 'Marketplace', 'Churn Reduction', 'Retention', 'North Star', 'OKR', 'Service Blueprint', 'Journey Mapping', 'Prototyping', 'Growth', 'Product-Market Fit', 'Two-sided Marketplace', 'Discovery', 'User Research', 'JTBD', 'Funnel', 'Cohort', 'A/B Testing', 'Amplitude', 'Mixpanel', 'SQL', 'Growth Loops', 'Activation', 'PLG', 'Design Systems', 'Design Tokens', 'Prototyping', 'Usability Testing', 'Accessibility', 'WCAG', 'Design Handoff', 'Component Library'],
    designTags: ['Service Blueprint', 'Journey Mapping', 'Marketplace UX', 'Design Systems', 'Design Tokens', 'Prototyping', 'A/B Testing', 'Usability Testing', 'Accessibility', 'WCAG', 'Design Handoff', 'Component Library'],
    tools: ['Figma', 'Amplitude', 'Mixpanel', 'SQL', 'BigQuery', 'Looker', 'Jira', 'Miro', 'Notion'],
    duration: '11 meses',
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: 'discovery',
    phase: 1,
    title: 'Discovery',
    pmOutcome: 'Opportunity Solution Tree + North Star + OKRs',
    designDeliverable: 'Problem framing, stakeholder map',
    icon: 'compass',
    companies: ['CI&T (Eudora)', 'Accenture (Banco)'],
  },
  {
    id: 'research',
    phase: 2,
    title: 'Research',
    pmOutcome: 'JTBD interviews, funnel analysis, cohort insights',
    designDeliverable: 'Journey map, service blueprint, personas',
    icon: 'search',
    companies: ['Zahg', 'Novo Mercado'],
  },
  {
    id: 'strategy',
    phase: 3,
    title: 'Strategy',
    pmOutcome: 'Prioritized roadmap (RICE), experiment backlog',
    designDeliverable: 'Concept sketches, wireflows, IA',
    icon: 'pen-tool',
    companies: ['DAKI', 'Novo Mercado', 'Zahg'],
  },
  {
    id: 'prototyping',
    phase: 4,
    title: 'Prototyping',
    pmOutcome: 'Validated hypotheses, usability benchmarks',
    designDeliverable: 'Hi-fi prototype (Figma), design system tokens',
    icon: 'layers',
    companies: ['DAKI', 'CI&T (Eudora)', 'Accenture (Banco)'],
  },
  {
    id: 'validation',
    phase: 5,
    title: 'Validation & Ship',
    pmOutcome: 'A/B test results, launch metrics, retro',
    designDeliverable: 'Dev handoff (Figma + Storybook), design QA, component library docs',
    icon: 'check-circle',
    companies: ['DAKI', 'Novo Mercado', 'Zahg'],
  },
];

export const toolsStack: ToolSkill[] = [
  { name: 'Amplitude', category: 'PM & Analytics' },
  { name: 'Mixpanel', category: 'PM & Analytics' },
  { name: 'SQL (PostgreSQL, BigQuery)', category: 'PM & Analytics' },
  { name: 'Google Analytics', category: 'PM & Analytics' },
  { name: 'Looker/BI', category: 'PM & Analytics' },
  { name: 'Jira', category: 'PM & Analytics' },
  { name: 'Linear', category: 'PM & Analytics' },
  { name: 'Notion', category: 'PM & Analytics' },
  { name: 'A/B Testing', category: 'PM & Analytics' },
  { name: 'RICE/ICE', category: 'PM & Analytics' },
  { name: 'Opportunity Solution Tree', category: 'PM & Analytics' },
  { name: 'Figma (design systems, auto-layout, variables, DevMode, prototyping)', category: 'Design & Research' },
  { name: 'Miro (journey mapping, OST)', category: 'Design & Research' },
  { name: 'Maze (usability testing)', category: 'Design & Research' },
  { name: 'NotebookLM', category: 'Design & Research' },
  { name: 'ChatGPT/Claude', category: 'Design & Research' },
  { name: 'Trello', category: 'Collaboration' },
  { name: 'Slack', category: 'Collaboration' },
  { name: 'Confluence', category: 'Collaboration' },
  { name: 'FigJam', category: 'Collaboration' },
];

export const skillsPM: string[] = [
  'Product Strategy & Vision',
  'Discovery & Opportunity Solution Tree',
  'Roadmapping & Prioritization (RICE, ICE, WSJF)',
  'OKRs & North Star Metrics',
  'PLG & Growth Loops',
  'GTM Strategy & Launch',
  'Stakeholder Alignment & Leadership',
  'A/B Testing & Experimentation',
  'Funnel Analysis & Cohort Analysis',
  'Retention, Churn, Activation',
  'Conversion Rate Optimization',
  'SQL for Product Analytics',
  'Amplitude, Mixpanel, BigQuery, Google Analytics, Looker/BI',
  'CRM Analytics',
  'Jira, Linear, Notion, Confluence',
  'Dual-track Agile',
  'Cross-functional Leadership',
];

export const skillsDesign: string[] = [
  'Visual Design',
  'Interaction Design',
  'Design Systems & Design Tokens (Figma: auto-layout, variables, DevMode)',
  'Component Library & Design Handoff (Storybook, DevMode)',
  'Accessibility (WCAG 2.1 AA) & Inclusive Design',
  'Service Design',
  'User Research (JTBD, interviews, surveys)',
  'Journey Mapping & Service Blueprint',
  'Prototyping (lo-fi → hi-fi, Figma)',
  'Usability Testing (moderated, unmoderated)',
  'UX Writing',
  'Design QA & Design Review Process',
  'Design Sprints & Facilitation',
  'Figma (expert)',
  'Miro, FigJam, Notion',
];

export const skillsPMItems: SkillItem[] = [
  { name: 'Product Strategy & Vision', category: 'PM', proficiency: 90 },
  { name: 'Discovery & Opportunity Solution Tree', category: 'PM', proficiency: 95 },
  { name: 'Roadmapping & Prioritization (RICE, ICE, WSJF)', category: 'PM', proficiency: 90 },
  { name: 'OKRs & North Star Metrics', category: 'PM', proficiency: 90 },
  { name: 'PLG & Growth Loops', category: 'PM', proficiency: 85 },
  { name: 'GTM Strategy & Launch', category: 'PM', proficiency: 85 },
  { name: 'Stakeholder Alignment & Leadership', category: 'PM', proficiency: 90 },
  { name: 'A/B Testing & Experimentation', category: 'PM', proficiency: 90 },
  { name: 'Funnel Analysis & Cohort Analysis', category: 'PM', proficiency: 95 },
  { name: 'Retention, Churn, Activation', category: 'PM', proficiency: 90 },
  { name: 'Conversion Rate Optimization', category: 'PM', proficiency: 85 },
  { name: 'SQL for Product Analytics', category: 'PM', proficiency: 90 },
  { name: 'Amplitude, Mixpanel, BigQuery, Google Analytics, Looker/BI', category: 'PM', proficiency: 90 },
  { name: 'CRM Analytics', category: 'PM', proficiency: 80 },
  { name: 'Jira, Linear, Notion, Confluence', category: 'PM', proficiency: 95 },
  { name: 'Dual-track Agile', category: 'PM', proficiency: 90 },
  { name: 'Cross-functional Leadership', category: 'PM', proficiency: 90 },
];

export const skillsDesignItems: SkillItem[] = [
  { name: 'Visual Design', category: 'Design', proficiency: 90 },
  { name: 'Interaction Design', category: 'Design', proficiency: 90 },
  { name: 'Design Systems & Design Tokens (Figma)', category: 'Design', proficiency: 95 },
  { name: 'Component Library & Design Handoff (Storybook, DevMode)', category: 'Design', proficiency: 90 },
  { name: 'Accessibility (WCAG 2.1 AA) & Inclusive Design', category: 'Design', proficiency: 90 },
  { name: 'Service Design', category: 'Design', proficiency: 85 },
  { name: 'User Research (JTBD, interviews, surveys)', category: 'Design', proficiency: 90 },
  { name: 'Journey Mapping & Service Blueprint', category: 'Design', proficiency: 95 },
  { name: 'Prototyping (lo-fi → hi-fi, Figma)', category: 'Design', proficiency: 90 },
  { name: 'Usability Testing (moderated, unmoderated)', category: 'Design', proficiency: 85 },
  { name: 'UX Writing', category: 'Design', proficiency: 80 },
  { name: 'Design QA & Design Review Process', category: 'Design', proficiency: 85 },
  { name: 'Design Sprints & Facilitation', category: 'Design', proficiency: 85 },
  { name: 'Figma (expert)', category: 'Design', proficiency: 95 },
  { name: 'Miro, FigJam, Notion', category: 'Design', proficiency: 90 },
];

export const aboutData: AboutData = {
  headline: 'Product Manager & Product Designer com 7+ anos construindo produtos digitais end-to-end — da strategy ao pixel, do discovery ao ship.',
  body: 'Unindo Product Analytics, Discovery contínuo e UX/Service Design para gerar impacto mensurável: <strong>Churn -21% (edtech, marketplace) • AOV +27% (food tech, ML cross-sell) • Base de usuários +40% (white-label, 12 mercados)</strong>.',
  metrics: [
    { label: 'Anos experiência', value: '7+' },
    { label: 'Churn reduction', value: '-21%' },
    { label: 'AOV increase', value: '+27%' },
    { label: 'User base growth', value: '+40%' },
  ],
  location: 'São Paulo, BR',
  languages: ['Português (nativo)', 'Inglês (básico — A2)', 'Alemão (básico — A1)'],
  availability: 'Open to: Product Manager / Growth PM / Product Lead / Staff Product Designer / Design Lead roles. Remote-first global (PT/EN/DE).',
};

export const education: EducationItem[] = [
  { degree: 'Bacharelado em Filosofia', institution: 'USP' },
  { degree: 'Tecnólogo em Design de Produto', institution: 'Unifatecia', period: '1º semestre', status: 'em andamento' },
];

export const certifications: CertificationItem[] = [
  { name: 'Digital Product Week', provider: 'Tera', date: 'out/2020' },
  { name: 'Fundamentos de Data Science', provider: 'Udacity', date: 'fev/2018' },
  { name: 'Digital Product Leadership', provider: 'Tera', date: 'out/2020', credentialUrl: 'https://www.credential.net/e56e6319-240b-4925-9d36-6ba284890a72#gs.tckfce' },
  { name: 'Google Analytics Individual Qualification', provider: 'Google', date: 'nov/2018', expired: true },
  { name: 'Objective-C', provider: 'Impacta Tecnologia', date: 'nov/2012' },
];

export const personalProjects: PersonalProject[] = [
  {
    name: 'v60 em casa',
    description: 'Plataforma de vibe coding com orquestração de agentes AI para desenvolvimento assistido. Stack: Next.js, Vercel AI SDK, agent orchestration.',
    url: 'https://v60-em-casa.vercel.app/',
    techStack: ['Next.js', 'Vercel AI SDK', 'TypeScript', 'Agent Orchestration'],
    highlight: 'AI-assisted development & agent orchestration',
  },
];

export const contactInfo: ContactInfo = {
  email: 'bru.entringer@gmail.com',
  linkedin: 'https://www.linkedin.com/in/entringerbru',
  portfolio: 'https://github.com/entringerbruno',
  cv: '/assets/bruno-entringer-cv.pdf',
  location: 'São Paulo, SP (remote-first)',
  languages: ['Português (Nativo)', 'Inglês (Básico — A2)', 'Alemão (Básico — A1)'],
};

export const heroContent = {
  headline: 'Product Manager & Product Designer',
  subheadline: '7+ anos | Churn -21% (edtech) • AOV +27% (food tech) • Base +40% (white-label) | Amplitude, BigQuery, SQL, Figma, Service Design | PT/EN/DE',
  ctaPrimary: { label: 'Ver Cases', href: '#projects' },
  ctaSecondary: { label: 'Baixar CV', href: '/assets/bruno-entringer-cv.pdf' },
};