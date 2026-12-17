import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'rfp-strategy',
  order: 5,
  group: 'featured',
  cover: 'terminal',
  coverMedia: { src: 'banking/terminal-{lang}.png', alt: 'Financial terminal home for commercial managers: alert, clients, products, sales and an AI assistant.', bg: '#ebeef2', bleed: true },
  anonymized: true,
  en: {
    short: 'Enterprise proposals',
    cat: 'Product strategy',
    hook: 'Two winning proposals, including a 10-year design partnership.',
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
          { t: 'Design as strategy', d: 'A business case that projected a 30% reduction in long-term operational costs from a robust design system and AAA accessibility.' },
          { t: 'Deliverables', d: '10-year strategic roadmap, AI-integration framework and a universal design system.' },
        ],
      },
      {
        k: 'Proposal 1 · Solution',
        h: 'AI prepares the work, the manager decides',
        p: [
          'We planned 12 weeks of research and design with seven roles: surveys with 50 to 100 managers, 8 to 12 interviews and three focus groups, then guerrilla tests on the navigation before high fidelity.',
          'The concept centred on financing products: an assistant that suggests products from the client’s profile, pre-fills and sorts documents for the manager to review, and an eight-step contracting flow that shows the contract’s risk before anyone signs.',
        ],
        cards: [
          { t: 'Smart categorization', d: 'Documents from earlier processes are reused and sorted by AI, and the manager can correct any of them.' },
          { t: 'Risk before signature', d: 'A plain-language risk summary with the conditions behind it and a recommendation to review.' },
          { t: 'Accessible internal tools', d: 'Components and screens documented against WCAG 2.1 AAA, for desktop and tablet.' },
        ],
        media: [{ src: 'banking/contract-en.png', alt: 'Eight-step contracting flow at the contract summary, with an 8 out of 10 risk warning.', caption: 'Contract summary: risk explained before signing.' }],
      },
      {
        k: 'Proposal 2',
        h: 'A financial literacy ecosystem for millions of customers',
        p: [
          'The bank wanted to close the financial education gap and turn “boring” banking information into something people would come back to every day.',
        ],
        media: [{ src: 'banking/literacy-en.png', alt: 'Wealth overview with assets, and a learning screen with a streak and short reads.' }],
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
    hook: 'Dos propuestas ganadas, incluida una alianza de diseño de 10 años.',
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
          { t: 'El diseño como estrategia', d: 'Un business case que proyectaba, como estimación, una reducción del 30% de los costes operativos a largo plazo gracias a un sistema de diseño sólido y a la accesibilidad AAA.' },
          { t: 'Entregables', d: 'Roadmap estratégico a 10 años, marco de integración de IA y un sistema de diseño universal.' },
        ],
      },
      {
        k: 'Propuesta 1 · Solución',
        h: 'La IA prepara el trabajo, el gestor decide',
        p: [
          'Planteamos 12 semanas de investigación y diseño con siete perfiles: encuestas a entre 50 y 100 gestores, de 8 a 12 entrevistas y tres focus groups, y después tests de guerrilla sobre la navegación antes de la alta fidelidad.',
          'El concepto se centró en los productos de financiación: un asistente que sugiere productos según el perfil del cliente, precarga y ordena los documentos para que el gestor los revise, y un flujo de contratación en ocho pasos que muestra el riesgo del contrato antes de la firma.',
        ],
        cards: [
          { t: 'Categorización inteligente', d: 'Los documentos de procesos anteriores se reutilizan y la IA los ordena; el gestor puede corregir cualquiera.' },
          { t: 'El riesgo antes de firmar', d: 'Un resumen de riesgo en lenguaje claro, con las condiciones que lo explican y una recomendación de revisión.' },
          { t: 'Herramientas internas accesibles', d: 'Componentes y pantallas documentados según WCAG 2.1 AAA, para escritorio y tablet.' },
        ],
        media: [{ src: 'banking/contract-es.png', alt: 'Flujo de contratación de ocho pasos en el resumen de contrato, con advertencia de riesgo 8 sobre 10.', caption: 'Resumen de contrato: el riesgo explicado antes de firmar.' }],
      },
      {
        k: 'Propuesta 2',
        h: 'Un ecosistema de educación financiera para millones de clientes',
        p: [
          'El banco quería reducir la brecha de educación financiera y convertir la información bancaria “aburrida” en algo a lo que la gente quisiera volver cada día.',
        ],
        media: [{ src: 'banking/literacy-es.png', alt: 'Resumen de patrimonio con activos y pantalla de aprendizaje con racha y lecturas cortas.' }],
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
