import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'access-to-justice',
  order: 6,
  group: 'more',
  cover: 'justice-search',
  coverMedia: { src: 'access-to-justice/portal-light.png', alt: 'Home page of the Public Ministry portal of the Province of Buenos Aires: the three ministries with one clear action each.' },
  anonymized: false,
  en: {
    short: 'Access to justice',
    cat: 'Public services',
    title: 'Transforming access to justice',
    subtitle: 'Six years leading product and design for the digital services of a public ministry serving a province of 16 million people.',
    card: 'Product ownership, team leadership and plain-language, accessible design for citizens facing the justice system.',
    tags: ['GovTech', 'Accessibility', 'Leadership'],
    meta: [
      ['role', 'Lead Product Designer & Manager'],
      ['client', 'Public Ministry, Supreme Court of Buenos Aires'],
      ['year', '2016 – 2022'],
      ['team', 'Developers, designers and communicators'],
      ['platform', 'Web portal and government platforms'],
    ],
    summary: {
      problem: 'Digital services built for legal experts left out citizens facing the justice system for the first time, often in moments of distress.',
      role: 'Lead Product Designer, Product Owner and manager of a multidisciplinary team, negotiating requirements across prosecutors, directors and many areas.',
      decision: 'Organize the portal around the questions people actually ask, in plain language, instead of the institution’s internal structure.',
      result: 'A fully redesigned, responsive and accessible portal, and a shift from bureaucratic tone to empathetic communication.',
    },
    sections: [
      {
        k: 'Leadership',
        h: 'Product owner and team lead',
        p: [
          'I led product strategy and design decisions as Product Owner, defined high-impact functionalities and managed a team of developers, designers and communicators: priorities, workloads and delivery.',
        ],
      },
      {
        k: 'Decision',
        h: 'From institutional silos to people’s questions',
        p: [
          'Interviews and personas, from legal professionals to citizens needing simple guidance, showed that people got lost in dead-end navigation. I reorganized the content around problem-trigger questions and turned the search bar into a helpful starting point.',
        ],
        media: [{ src: 'access-to-justice/portal-find.png', alt: 'Portal section that answers where to go: map of judicial offices, nearest offices, on-duty offices, case tracking and search.', caption: 'Navigation written as the questions people ask: where do I go, which office is nearest, how do I follow my case.' }],
      },
      {
        k: 'Accessibility',
        h: 'Inclusive by default',
        list: [
          'Plain, friendly language instead of legal jargon.',
          'A new design system with high-contrast options, more white space and full keyboard navigation.',
          'Light and dark modes optimized for readability.',
        ],
        media: [{ src: 'access-to-justice/portal-dark.png', alt: 'The same portal home page in dark mode.', caption: 'Dark mode, designed with the same contrast and hierarchy as the light theme.' }],
      },
    ],
    reflection:
      'Accessibility is a right, not a feature. The public sector taught me that good design removes friction exactly when people are at their most vulnerable.',
  },
  es: {
    short: 'Acceso a la justicia',
    cat: 'Servicios públicos',
    title: 'Transformar el acceso a la justicia',
    subtitle: 'Seis años liderando producto y diseño de los servicios digitales de un ministerio público que atiende a una provincia de 16 millones de habitantes.',
    card: 'Product ownership, liderazgo de equipo y un diseño accesible y en lenguaje claro para la ciudadanía que se enfrenta al sistema judicial.',
    tags: ['GovTech', 'Accesibilidad', 'Liderazgo'],
    meta: [
      ['role', 'Lead Product Designer & Manager'],
      ['client', 'Ministerio Público, Suprema Corte de Buenos Aires'],
      ['year', '2016 – 2022'],
      ['team', 'Desarrolladores, diseñadores y comunicadores'],
      ['platform', 'Portal web y plataformas de gobierno'],
    ],
    summary: {
      problem: 'Unos servicios digitales pensados para expertos legales dejaban fuera a la ciudadanía que se enfrentaba por primera vez al sistema judicial, a menudo en momentos difíciles.',
      role: 'Lead Product Designer, Product Owner y responsable de un equipo multidisciplinar, negociando requisitos con fiscales, directores y numerosas áreas.',
      decision: 'Organizar el portal según las preguntas que la gente se hace de verdad, en lenguaje claro, en lugar de la estructura interna de la institución.',
      result: 'Un portal totalmente rediseñado, responsive y accesible, y un cambio de tono burocrático a una comunicación empática.',
    },
    sections: [
      {
        k: 'Liderazgo',
        h: 'Product Owner y responsable de equipo',
        p: [
          'Lideré la estrategia de producto y las decisiones de diseño como Product Owner, definí las funcionalidades de mayor impacto y gestioné un equipo de desarrolladores, diseñadores y comunicadores: prioridades, cargas de trabajo y entregas.',
        ],
      },
      {
        k: 'Decisión',
        h: 'De los silos institucionales a las preguntas de la gente',
        p: [
          'Las entrevistas y los perfiles de usuario, desde profesionales del derecho hasta personas que necesitaban una orientación sencilla, mostraron que la gente se perdía en una navegación sin salida. Reorganicé el contenido en torno a preguntas concretas y convertí el buscador en un punto de partida útil.',
        ],
        media: [{ src: 'access-to-justice/portal-find.png', alt: 'Sección del portal que responde adónde ir: mapa de dependencias judiciales, dependencias más cercanas, de turno, seguimiento del proceso y buscador.', caption: 'Navegación escrita como las preguntas de la gente: adónde voy, cuál me queda más cerca, cómo sigo mi caso.' }],
      },
      {
        k: 'Accesibilidad',
        h: 'Inclusivo por defecto',
        list: [
          'Lenguaje claro y cercano en lugar de jerga legal.',
          'Un nuevo sistema de diseño con opciones de alto contraste, más espacio en blanco y navegación completa por teclado.',
          'Modo claro y oscuro optimizados para la lectura.',
        ],
        media: [{ src: 'access-to-justice/portal-dark.png', alt: 'La misma portada del portal en modo oscuro.', caption: 'Modo oscuro, con el mismo contraste y la misma jerarquía que el tema claro.' }],
      },
    ],
    reflection:
      'La accesibilidad es un derecho, no una funcionalidad. El sector público me enseñó que el buen diseño elimina la fricción justo cuando las personas están más vulnerables.',
  },
};

export default c;
