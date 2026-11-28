import type { Locale } from '../data/siteContent';

export const ui = {
  en: {
    contact: {
      title: 'Contact — Luís Maciel',
      description:
        'Get in touch with Luís Maciel for architecture consulting, engineering mentoring, or professional opportunities.',
      eyebrow: 'CONTACT',
      headline: 'Let’s start a conversation.',
      subheadline:
        'Whether you want to discuss consulting, 1:1 mentoring, or a professional opportunity, feel free to reach out with a brief note on your context.',
      emailLabel: 'EMAIL',
      copy: 'Copy',
      copied: 'Copied!',
      copyError: 'Copy failed. Please copy the address manually.',
      sendEmail: 'Send email',
      linkedinLabel: 'LINKEDIN',
      helper:
        'Include a few lines on your goals or timeline — I typically respond within 24–48 business hours.'
    },
    services: {
      title: 'Services — Luís Maciel',
      description:
        'Architecture consulting and practical software engineering mentoring for teams and individual engineers.',
      eyebrow: 'SERVICES',
      headline: 'Practical support for engineering challenges.',
      consultingTrack: 'CONSULTING · B2B',
      consultingTitle: 'Engineering & Architecture Consulting',
      mentoringTrack: 'MENTORING · B2C',
      mentoringTitle: 'Software Engineering Mentoring',
      positioning: 'Overview',
      audience: 'Who it is for',
      serviceAreas: 'Service areas',
      packages: 'Engagement options',
      scope: 'Scope',
      deliverables: 'Deliverables',
      mentoringPaths: 'Mentoring paths',
      careerGrowth: 'Career growth mentoring',
      international: 'International career mentoring',
      focusAreas: 'Focus areas',
      engagementFormats: 'Mentoring formats',
      consultingCta: 'Ask about consulting',
      mentoringCta: 'Ask about mentoring'
    }
  },
  pt: {
    contact: {
      title: 'Contato — Luís Maciel',
      description:
        'Entre em contato com Luís Maciel para consultoria em arquitetura, mentoria em engenharia ou oportunidades profissionais.',
      eyebrow: 'CONTATO',
      headline: 'Vamos conversar.',
      subheadline:
        'Seja para conversar sobre consultoria, mentoria 1:1 ou uma oportunidade profissional, entre em contato com um breve resumo do seu contexto.',
      emailLabel: 'E-MAIL',
      copy: 'Copiar',
      copied: 'Copiado!',
      copyError: 'Não foi possível copiar. Copie o endereço manualmente.',
      sendEmail: 'Enviar e-mail',
      linkedinLabel: 'LINKEDIN',
      helper:
        'Compartilhe algumas linhas sobre seus objetivos ou prazos — costumo responder em até 24–48 horas úteis.'
    },
    services: {
      title: 'Serviços — Luís Maciel',
      description:
        'Consultoria em arquitetura e mentoria prática em engenharia de software para equipes e profissionais.',
      eyebrow: 'SERVIÇOS',
      headline: 'Apoio prático para desafios de engenharia.',
      consultingTrack: 'CONSULTORIA · B2B',
      consultingTitle: 'Consultoria em Engenharia e Arquitetura',
      mentoringTrack: 'MENTORIA · B2C',
      mentoringTitle: 'Mentoria em Engenharia de Software',
      positioning: 'Visão geral',
      audience: 'Para quem',
      serviceAreas: 'Áreas de serviço',
      packages: 'Opções de consultoria',
      scope: 'Escopo',
      deliverables: 'Entregáveis',
      mentoringPaths: 'Trilhas de mentoria',
      careerGrowth: 'Crescimento na carreira',
      international: 'Carreira internacional',
      focusAreas: 'Áreas de foco',
      engagementFormats: 'Formatos de mentoria',
      consultingCta: 'Falar sobre consultoria',
      mentoringCta: 'Falar sobre mentoria'
    }
  }
} as const;

export function getUi(locale: Locale) {
  return ui[locale];
}
