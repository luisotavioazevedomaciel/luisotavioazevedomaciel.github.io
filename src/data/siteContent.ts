import { findLocalizedRoute } from '../i18n/routeMap';

export type Locale = 'en' | 'pt';

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  outcome: string;
  tags: string[];
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  readTime: string;
  category: string;
};

export type Certification = {
  label: string;
  icon: 'cloud' | 'code' | 'pipeline' | 'cube';
};

export type ContactLink = {
  label: string;
  href: string;
  icon: 'email' | 'linkedin';
};

export const profileMetrics = {
  yearsExperience: 8,
  certifications: 4,
  projectsDelivered: 20
} as const;

export const siteContent = {
  en: {
    name: 'Luís Maciel',
    title: 'Technical Lead | Senior Software Engineer',
    description:
      'I help engineering teams design, modernize and build reliable software systems. I also mentor software engineers who want to grow into stronger technical leaders.',
    contactCta: { label: 'Get in touch', shortLabel: 'Contact', href: '/contact/' },
    hero: {
      eyebrow: 'Software Engineering & Technical Leadership',
      title: 'Creating solutions.',
      subtitle: 'Guiding engineers.',
      primaryCta: 'Explore services',
      secondaryCta: 'Get in touch',
      primaryHref: '/services/',
      secondaryHref: '/contact/'
    },
    intro:
      'Technical Lead with 8+ years of software engineering experience helping teams design resilient systems, simplify delivery and grow stronger engineering habits.',
    stats: {
      heading: 'Experience and credentials',
      items: [
        { value: profileMetrics.yearsExperience, suffix: '+', label: 'Years of Experience' },
        { value: profileMetrics.certifications, suffix: '×', label: 'Certifications' },
        { value: profileMetrics.projectsDelivered, suffix: '+', label: 'Projects Delivered' },
        { value: '∞', suffix: '', label: 'Problems Solved' }
      ]
    },
    services: {
      positioning:
        'Independent architecture guidance and technical assessments for reliable, modern systems.',
      audience:
        'CTOs, founders, engineering leaders, and teams modernizing legacy systems.',
      areas: [
        {
          title: 'Software Architecture & System Design',
          description:
            'System design, distributed systems, APIs, integrations, and architecture decisions.'
        },
        {
          title: 'Cloud Engineering & Infrastructure',
          description:
            'Cloud architecture, IaC, migration planning, cost, security, and reliability.'
        },
        {
          title: 'Application Modernization',
          description:
            'Legacy assessments, incremental migration, monolith decomposition, and tech-debt priorities.'
        },
        {
          title: 'DevOps & Reliability Engineering',
          description:
            'CI/CD, deployments, observability, resilience, and developer experience.'
        },
        {
          title: 'Engineering Advisory',
          description:
            'Engineering culture, team practices, documentation, and technical leadership.'
        },
        {
          title: 'Agentic Development',
          description:
            'AI agent workflows, tool integrations, evaluation, and production safeguards.'
        }
      ],
      packages: [
        {
          title: 'Architecture Review',
          scope: 'Independent review of an existing system or proposed architecture.',
          deliverables: ['Risk and bottleneck analysis', 'Trade-off evaluation', 'Prioritized recommendations']
        },
        {
          title: 'Technical Assessment',
          scope: 'Focused diagnosis of one architecture, cloud/IaC, or delivery challenge.',
          deliverables: ['Key findings', 'Prioritized improvement roadmap']
        },
        {
          title: 'Engineering Advisory',
          scope: 'Ongoing guidance for architecture decisions and technical initiatives.',
          deliverables: ['Regular design sessions', 'Technical leadership support']
        }
      ],
      mentoring: {
        positioning:
          '1:1 mentoring for technical growth, leadership, and international career moves.',
        credibility:
          'Based on {years}+ years as an engineer and Technical Lead in distributed systems, cloud, reliability, engineering standards, and international relocation.',
        groups: [
          {
            id: 'career',
            title: 'Career Growth Mentoring',
            audience:
              'Engineers growing from junior roles into team-level technical leadership.',
            stages: [
              {
                title: 'Junior → Mid-level',
                description:
                  'Build autonomy through maintainable code, testing, APIs, databases, debugging, and reliable delivery.'
              },
              {
                title: 'Mid-level → Senior Engineer',
                description:
                  'Strengthen system design, distributed systems, cloud/IaC, observability, incident response, ADRs, and RFCs.'
              },
              {
                title: 'Senior Engineer → Tech Lead',
                description:
                  'Lead design decisions, align stakeholders, mentor peers, and balance engineering quality with delivery.'
              }
            ],
            focusAreas: [],
            deliverables: [
              'Code and architecture reviews',
              'Mock system-design and leadership exercises',
              '30/60/90-day growth plan'
            ]
          },
          {
            id: 'international',
            title: 'International Engineering Career Mentoring',
            audience:
              'Engineers targeting roles abroad or international teams.',
            stages: [],
            focusAreas: [
              'Position your CV and profile for international hiring.',
              'Prepare for technical and behavioral interviews in English.',
              'Communicate design trade-offs across distributed teams.'
            ],
            deliverables: [
              'English CV and profile review',
              'International job-search and interview checklist'
            ]
          }
        ],
        formats: [
          {
            title: 'Diagnostic Session',
            tier: 'Entry',
            cadence: 'One 60-minute session, pre-review, and written action plan.'
          },
          {
            title: '4-Week Focus Sprint',
            tier: 'Kickoff',
            cadence: 'Four weekly 60-minute sessions, async check-ins, and a 30-day plan.'
          },
          {
            title: 'Twice-Monthly Growth Retainer',
            tier: 'Core Continuity',
            cadence: 'Two monthly 60-minute sessions plus async reviews. Pause or cancel anytime.'
          },
          {
            title: 'Async Continuity Retainer',
            tier: 'Low-Touch',
            cadence: 'Async code, ADR, or CV reviews plus a 30-minute monthly check-in.'
          }
        ]
      }
    },
    caseStudies: [
      {
        slug: 'platform-modernization',
        title: 'Platform modernization for a product-driven team',
        summary: 'I helped a product team disentangle a growing monolith, define migration boundaries and create a practical path to better delivery.',
        outcome: 'The team reduced deployment friction and recovered confidence in architecture decisions without forcing a high-risk rewrite.',
        tags: ['Architecture', 'Modernization', 'Delivery']
      },
      {
        slug: 'cloud-foundation',
        title: 'Cloud foundation and delivery maturity',
        summary: 'I supported a growing engineering organization with cloud foundations, CI/CD improvements and a more resilient platform strategy.',
        outcome: 'The platform became easier to operate, easier to reason about and more predictable during production changes.',
        tags: ['Azure', 'DevOps', 'Reliability']
      },
      {
        slug: 'technical-leadership',
        title: 'Technical leadership for a distributed engineering team',
        summary: 'I partnered with engineering leaders to clarify design decisions, improve team practices and support delivery through complexity.',
        outcome: 'The team moved faster with clearer ownership, fewer avoidable bottlenecks and a healthier decision-making rhythm.',
        tags: ['Leadership', 'Systems', 'Coaching']
      }
    ] as CaseStudy[],
    articles: [
      {
        slug: 'architecture-decisions-that-scale',
        title: 'Architecture decisions that scale with the team',
        excerpt: 'Good architecture is not just about the diagram. It is about making trade-offs explicit and keeping the system understandable as teams grow.',
        readTime: '6 min read',
        category: 'Architecture'
      },
      {
        slug: 'modernizing-legacy-systems-without-the-chaos',
        title: 'Modernizing legacy systems without the chaos',
        excerpt: 'A stepwise modernization strategy helps teams ship value while reducing delivery risk and technical debt at the same time.',
        readTime: '7 min read',
        category: 'Engineering'
      },
      {
        slug: 'what-technical-leadership-really-looks-like',
        title: 'What technical leadership really looks like',
        excerpt: 'Leadership in engineering is not only about writing the right code. It is about making the right decisions visible and sustainable.',
        readTime: '5 min read',
        category: 'Leadership'
      }
    ] as Article[],
    certifications: [
      { label: 'Microsoft Azure Fundamentals (AZ-900)', icon: 'cloud' },
      { label: 'Microsoft Azure Developer Associate (AZ-204)', icon: 'code' },
      { label: 'Microsoft DevOps Engineer Expert (AZ-400)', icon: 'pipeline' },
      { label: 'HashiCorp Certified: Terraform Associate (003)', icon: 'cube' }
    ] as Certification[],
    contactLinks: [
      { label: 'Email', href: 'mailto:otavioazevedo7@gmail.com', icon: 'email' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/luisotavioazevedomaciel/', icon: 'linkedin' }
    ] as ContactLink[]
  },
  pt: {
    name: 'Luís Maciel',
    title: 'Lider Técnico | Engenheiro de Software Senior',
    description:
      'Ajudo times de engenharia a desenhar, modernizar e construir sistemas confiáveis. Também mentoro engenheiros que querem crescer em liderança técnica.',
    contactCta: { label: 'Entre em contato', shortLabel: 'Contato', href: '/pt/contato/' },
    hero: {
      eyebrow: 'Engenharia de Software & Liderança Técnica',
      title: 'Criando soluções.',
      subtitle: 'Guiando engenheiros.',
      primaryCta: 'Conheça os serviços',
      secondaryCta: 'Entre em contato',
      primaryHref: '/pt/servicos/',
      secondaryHref: '/pt/contato/'
    },
    intro:
      'Technical Lead com mais de 8 anos de experiência em engenharia de software, ajudando times a criar sistemas resilientes, simplificar entrega e desenvolver melhores hábitos de engenharia.',
    stats: {
      heading: 'Experiência e credenciais',
      items: [
        { value: profileMetrics.yearsExperience, suffix: '+', label: 'Anos de Experiência' },
        { value: profileMetrics.certifications, suffix: '×', label: 'Certificações' },
        { value: profileMetrics.projectsDelivered, suffix: '+', label: 'Projetos Entregues' },
        { value: '∞', suffix: '', label: 'Problemas Resolvidos' }
      ]
    },
    services: {
      positioning:
        'Orientação arquitetural independente e avaliações técnicas para sistemas confiáveis e modernos.',
      audience:
        'CTOs, fundadores, líderes de engenharia e equipes modernizando sistemas legados.',
      areas: [
        {
          title: 'Arquitetura de Software e Design de Sistemas',
          description:
            'Design de sistemas, sistemas distribuídos, APIs, integrações e decisões arquiteturais.'
        },
        {
          title: 'Engenharia em Cloud e Infraestrutura',
          description:
            'Arquitetura cloud, IaC, planejamento de migração, custos, segurança e confiabilidade.'
        },
        {
          title: 'Modernização de Aplicações',
          description:
            'Sistemas legados, migração incremental, decomposição de monólitos e priorização da dívida técnica.'
        },
        {
          title: 'DevOps e Engenharia de Confiabilidade',
          description:
            'CI/CD, deploy, observabilidade, resiliência e experiência de desenvolvimento.'
        },
        {
          title: 'Assessoria em Engenharia',
          description:
            'Cultura de engenharia, práticas de equipe, documentação e liderança técnica.'
        },
        {
          title: 'Desenvolvimento com Agentes de IA',
          description:
            'Fluxos com agentes de IA, integração de ferramentas, avaliação e segurança em produção.'
        }
      ],
      packages: [
        {
          title: 'Revisão de Arquitetura',
          scope: 'Revisão independente de um sistema ou arquitetura proposta.',
          deliverables: ['Análise de riscos e gargalos', 'Avaliação de trade-offs', 'Recomendações priorizadas']
        },
        {
          title: 'Avaliação Técnica',
          scope: 'Diagnóstico de um desafio específico de arquitetura, cloud/IaC ou entrega.',
          deliverables: ['Principais descobertas', 'Roteiro priorizado de melhorias']
        },
        {
          title: 'Assessoria em Engenharia',
          scope: 'Orientação contínua para decisões arquiteturais e iniciativas técnicas.',
          deliverables: ['Sessões regulares de design', 'Suporte à liderança técnica']
        }
      ],
      mentoring: {
        positioning:
          'Mentoria 1:1 para crescimento técnico, liderança e carreira internacional.',
        credibility:
          'Baseada em {years}+ anos como engenheiro e Technical Lead em sistemas distribuídos, cloud, confiabilidade, padrões de engenharia e mudança internacional.',
        groups: [
          {
            id: 'career',
            title: 'Mentoria para crescimento na carreira',
            audience:
              'Profissionais que avançam de posições júnior para liderança técnica.',
            stages: [
              {
                title: 'Júnior → Pleno',
                description:
                  'Ganhe autonomia com código sustentável, testes, APIs, bancos de dados, depuração e entregas confiáveis.'
              },
              {
                title: 'Pleno → Engenheiro(a) Sênior',
                description:
                  'Fortaleça design de sistemas, arquitetura distribuída, cloud/IaC, observabilidade, incidentes, ADRs e RFCs.'
              },
              {
                title: 'Engenheiro(a) Sênior → Tech Lead',
                description:
                  'Lidere decisões, alinhe stakeholders, mentore colegas e equilibre qualidade técnica e entrega.'
              }
            ],
            focusAreas: [],
            deliverables: [
              'Revisões de código e arquitetura',
              'Simulações de design de sistemas e liderança',
              'Plano de crescimento para 30/60/90 dias'
            ]
          },
          {
            id: 'international',
            title: 'Mentoria para carreira internacional em engenharia',
            audience:
              'Profissionais que buscam vagas no exterior ou equipes internacionais.',
            stages: [],
            focusAreas: [
              'Adapte currículo e perfil ao mercado internacional.',
              'Prepare-se para entrevistas técnicas e comportamentais em inglês.',
              'Comunique decisões e trade-offs em equipes distribuídas.'
            ],
            deliverables: [
              'Revisão de currículo e perfil em inglês',
              'Checklist de busca internacional e entrevistas'
            ]
          }
        ],
        formats: [
          {
            title: 'Sessão de Diagnóstico',
            tier: 'Entrada',
            cadence: 'Uma sessão de 60 minutos, pré-análise e plano de ação.'
          },
          {
            title: 'Sprint de Foco de 4 Semanas',
            tier: 'Início',
            cadence: 'Quatro sessões semanais de 60 minutos, contatos assíncronos e plano de 30 dias.'
          },
          {
            title: 'Acompanhamento de Crescimento Quinzenal',
            tier: 'Continuidade principal',
            cadence: 'Duas sessões mensais de 60 minutos e revisões assíncronas. Pause ou cancele quando quiser.'
          },
          {
            title: 'Acompanhamento Assíncrono',
            tier: 'Baixa frequência',
            cadence: 'Revisões de código, ADRs ou currículo e uma conversa mensal de 30 minutos.'
          }
        ]
      }
    },
    caseStudies: [
      {
        slug: 'modernizacao-de-plataforma',
        title: 'Modernização de plataforma para uma equipe orientada a produto',
        summary: 'Ajudei a remover complexidade de um monólito em crescimento, definir fronteiras de migração e criar um caminho prático para melhor entrega.',
        outcome: 'A equipe reduziu atrito de deploy e recuperou confiança na arquitetura sem forçar uma reescrita de alto risco.',
        tags: ['Arquitetura', 'Modernização', 'Entrega']
      },
      {
        slug: 'fundacao-cloud',
        title: 'Fundação cloud e maturidade de delivery',
        summary: 'Apoiei uma organização em crescimento com fundamentos em cloud, melhorias de CI/CD e uma estratégia mais resiliente de plataforma.',
        outcome: 'A plataforma ficou mais fácil de operar, mais previsível em produção e mais simples de raciocinar.',
        tags: ['Azure', 'DevOps', 'Confiabilidade']
      },
      {
        slug: 'lideranca-tecnica',
        title: 'Liderança técnica para uma equipe distribuída',
        summary: 'Colaborei com líderes de engenharia para clarificar decisões de design, melhorar práticas de time e sustentar entrega em cenários complexos.',
        outcome: 'A equipe ganhou velocidade com uma maior clareza de ownership, menos gargalos evitáveis e decisões mais saudáveis.',
        tags: ['Liderança', 'Sistemas', 'Mentoria']
      }
    ] as CaseStudy[],
    articles: [
      {
        slug: 'decisoes-de-arquitetura-que-escalam',
        title: 'Decisões de arquitetura que escalam com o time',
        excerpt: 'Boa arquitetura não é apenas o diagrama; é tornar trade-offs explícitos e manter o sistema compreensível conforme o time cresce.',
        readTime: '6 min de leitura',
        category: 'Arquitetura'
      },
      {
        slug: 'modernizando-sistemas-legados-sem-caos',
        title: 'Modernizando sistemas legados sem caos',
        excerpt: 'Uma estratégia de modernização em etapas ajuda as equipes a entregar valor enquanto reduzem risco e dívida técnica.',
        readTime: '7 min de leitura',
        category: 'Engenharia'
      },
      {
        slug: 'o-que-lideranca-tecnica-realmente-e',
        title: 'O que liderança técnica realmente é',
        excerpt: 'Liderança em engenharia não é apenas escrever o código certo. É tornar as decisões certas visíveis e sustentáveis.',
        readTime: '5 min de leitura',
        category: 'Liderança'
      }
    ] as Article[],
    certifications: [
      { label: 'Microsoft Azure Fundamentals (AZ-900)', icon: 'cloud' },
      { label: 'Microsoft Azure Developer Associate (AZ-204)', icon: 'code' },
      { label: 'Microsoft DevOps Engineer Expert (AZ-400)', icon: 'pipeline' },
      { label: 'HashiCorp Certified: Terraform Associate (003)', icon: 'cube' }
    ] as Certification[],
    contactLinks: [
      { label: 'Email', href: 'mailto:otavioazevedo7@gmail.com', icon: 'email' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/luisotavioazevedomaciel/', icon: 'linkedin' }
    ] as ContactLink[]
  }
} as const;

export function routeForLocale(path: string, targetLocale: Locale): string {
  const localizedRoute = findLocalizedRoute(path, targetLocale);
  return localizedRoute ?? (targetLocale === 'pt' ? '/pt/' : '/');
}
