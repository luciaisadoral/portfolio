import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'rfp-strategy',
  order: 4,
  group: 'featured',
  cover: 'literacy-app',
  anonymized: true,
  en: {
    short: 'Enterprise proposals',
    cat: 'Product strategy',
    title: 'Winning enterprise proposals with design strategy',
    subtitle: 'Two winning RFPs for Tier 1 banks, including a 10-year design partnership.',
    card: 'Not every impactful project ships an interface. Product vision, roadmaps and business cases that won long-term work.',
    tags: ['Strategy', 'RFP', 'Product vision', 'AI'],
    meta: [
      ['role', 'Strategic Product Designer, RFP team'],
      ['client', 'Two Tier 1 banks'],
      ['platform', 'Product vision, roadmaps and prototypes'],
    ],
    summary: {
      problem: 'Banks were choosing a long-term design partner under tight deadlines, and needed a credible vision that reconciled legacy technology, security and innovation.',
      role: 'Strategic Product Designer in the proposal team, aligning Innovation, IT and Design directors and turning business goals into product vision.',
      decision: 'Sell design as strategy: a roadmap, an AI-integration framework and a design system with accessibility as a business driver, not a compliance checkbox.',
      result: 'Both proposals won, including a 10-year design partnership.',
    },
    metrics: [
      { v: '2', l: 'winning proposals for Tier 1 banks' },
      { v: '10 years', l: 'design partnership secured' },
    ],
    sections: [
      {
        k: 'Proposal 1',
        h: 'A financial terminal for the next 10 years',
        p: [
          'The bank needed a terminal for its commercial managers that balanced three legacy architectures, high-stakes security and a bold integration of AI.',
          'I orchestrated the pitch between Innovation directors, IT leads and Design directors under a strict, aggressive deadline.',
        ],
        visual: 'rfp-roadmap',
        cards: [
          { t: 'Visionary roadmap', d: 'A 10-year evolution path from legacy tools to an AI-driven, proactive workspace for commercial managers.' },
          { t: 'Design as strategy', d: 'A business case projecting that a robust design system and AAA accessibility would reduce long-term operational costs by 30%.' },
          { t: 'Deliverables', d: '10-year strategic roadmap, AI-integration framework and a universal design system.' },
        ],
      },
      {
        k: 'Proposal 2',
        h: 'A financial literacy ecosystem for millions of customers',
        p: [
          'The bank wanted to close the financial education gap and turn “boring” banking information into something people would come back to every day.',
        ],
        visual: 'literacy-app',
        cards: [
          { t: 'Behavioural design', d: 'Gamification and AI-driven personalization to turn a static learning app into a daily habit.' },
          { t: 'Cross-generational UI', d: 'One visual system for digital natives and senior customers, built to WCAG AAA.' },
          { t: 'Rapid prototyping', d: 'Research, prototyping and QA end-to-end in record time to prove speed-to-market.' },
        ],
      },
      {
        k: 'What I bring',
        h: 'Design that convinces a board',
        cards: [
          { t: 'Design under pressure', d: 'High-fidelity documentation and clear storytelling for C-level audiences, on RFP deadlines.' },
          { t: 'Accessibility as a business driver', d: 'Framing accessibility as retention, trust and reputational safety, not only compliance.' },
          { t: 'Bridging tech and people', d: 'Turning deep architectural complexity into human-centred product visions.' },
        ],
      },
    ],
    reflection:
      'A proposal is a product too: its users are the decision-makers, and it has to make a complex future feel concrete enough to commit to for years.',
  },
  es: {
    short: 'Propuestas enterprise',
    cat: 'Estrategia de producto',
    title: 'Ganar propuestas enterprise con estrategia de diseño',
    subtitle: 'Dos RFP ganadas para bancos Tier 1, entre ellas una colaboración de diseño a 10 años.',
    card: 'No todo proyecto con impacto termina en una interfaz. Visión de producto, roadmaps y business cases que ganaron trabajo a largo plazo.',
    tags: ['Estrategia', 'RFP', 'Visión de producto', 'IA'],
    meta: [
      ['role', 'Strategic Product Designer, equipo de RFP'],
      ['client', 'Dos bancos Tier 1'],
      ['platform', 'Visión de producto, roadmaps y prototipos'],
    ],
    summary: {
      problem: 'Los bancos elegían un partner de diseño a largo plazo con plazos ajustados y necesitaban una visión creíble que conciliara tecnología legacy, seguridad e innovación.',
      role: 'Strategic Product Designer en el equipo de la propuesta, alineando a los directores de Innovación, IT y Diseño y traduciendo objetivos de negocio en visión de producto.',
      decision: 'Vender el diseño como estrategia: un roadmap, un marco de integración de IA y un sistema de diseño con la accesibilidad como motor de negocio, no como requisito.',
      result: 'Las dos propuestas se ganaron, entre ellas una colaboración de diseño a 10 años.',
    },
    metrics: [
      { v: '2', l: 'propuestas ganadas para bancos Tier 1' },
      { v: '10 años', l: 'de colaboración de diseño asegurada' },
    ],
    sections: [
      {
        k: 'Propuesta 1',
        h: 'Un terminal financiero para los próximos 10 años',
        p: [
          'El banco necesitaba un terminal para sus gestores comerciales que conciliara tres arquitecturas legacy, una seguridad crítica y una integración ambiciosa de IA.',
          'Coordiné la propuesta entre los directores de Innovación, los leads de IT y los directores de Diseño, con un plazo estricto y muy ajustado.',
        ],
        visual: 'rfp-roadmap',
        cards: [
          { t: 'Roadmap a largo plazo', d: 'Una evolución a 10 años desde las herramientas legacy hasta un espacio de trabajo proactivo e impulsado por IA para los gestores comerciales.' },
          { t: 'El diseño como estrategia', d: 'Un business case que proyectaba una reducción del 30% de los costes operativos a largo plazo gracias a un sistema de diseño sólido y a la accesibilidad AAA.' },
          { t: 'Entregables', d: 'Roadmap estratégico a 10 años, marco de integración de IA y un sistema de diseño universal.' },
        ],
      },
      {
        k: 'Propuesta 2',
        h: 'Un ecosistema de educación financiera para millones de clientes',
        p: [
          'El banco quería reducir la brecha de educación financiera y convertir la información bancaria “aburrida” en algo a lo que la gente quisiera volver cada día.',
        ],
        visual: 'literacy-app',
        cards: [
          { t: 'Diseño conductual', d: 'Gamificación y personalización con IA para convertir una app de aprendizaje estática en un hábito diario.' },
          { t: 'UI intergeneracional', d: 'Un único sistema visual para nativos digitales y clientes sénior, conforme a WCAG AAA.' },
          { t: 'Prototipado rápido', d: 'Research, prototipado y QA de principio a fin en tiempo récord para demostrar velocidad de salida al mercado.' },
        ],
      },
      {
        k: 'Lo que aporto',
        h: 'Diseño que convence a un comité de dirección',
        cards: [
          { t: 'Diseño bajo presión', d: 'Documentación de alta fidelidad y un relato claro para audiencias C-level, con los plazos de una RFP.' },
          { t: 'La accesibilidad como motor de negocio', d: 'Presentar la accesibilidad como retención, confianza y protección reputacional, no solo como cumplimiento.' },
          { t: 'Unir tecnología y personas', d: 'Convertir una gran complejidad de arquitectura en visiones de producto centradas en las personas.' },
        ],
      },
    ],
    reflection:
      'Una propuesta también es un producto: sus usuarios son quienes deciden, y tiene que hacer que un futuro complejo parezca lo bastante concreto como para comprometerse durante años.',
  },
};

export default c;
