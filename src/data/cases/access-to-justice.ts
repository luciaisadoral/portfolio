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
    hook: 'Six years leading the team that turned an institutional website into a tool for citizens.',
    title: 'Transforming access to justice',
    subtitle: 'Six years leading product and design for the digital services of a public ministry serving a province of 16 million people.',
    card: 'Experience leadership, team coordination and plain-language, accessible design for citizens facing the justice system.',
    tags: ['GovTech', 'Accessibility', 'Leadership'],
    meta: [
      ['role', 'Lead Product Designer & Manager'],
      ['client', 'Public Ministry, Supreme Court of Buenos Aires'],
      ['year', '2016 – 2022'],
      ['team', 'Webmaster, back-end specialist, graphic designer and content strategist'],
      ['platform', 'Web portal and government platforms'],
    ],
    summary: {
      problem: 'The website was a showcase of the institution’s activity, written for legal experts. The people who needed it most, citizens in a judicial process or victims of a crime, couldn’t find or understand what to do.',
      role: 'Experience lead and project coordinator of a five-person team, aligning the heads of the Attorney General’s Office, its secretariats and every area that published on the site.',
      decision: 'Turn the site from an institutional showcase into a tool for access to justice, organized around the questions people actually ask, in plain language.',
      result: 'A fully redesigned, responsive and accessible portal, and a shift from bureaucratic tone to empathetic communication.',
    },
    sections: [
      {
        k: 'The shift',
        h: 'From institutional showcase to a tool for access to justice',
        p: [
          'The project was a full redesign, of the concept as much as the visuals. The site existed to show what the institution was doing; we set out to make it useful to the people who depend on it, and to close the gap between a justice system that speaks in technicalities and the citizens who need it.',
          'The first step was knowing who actually came to the site, and what each of them needed.',
        ],
        list: [
          'Citizens going through a judicial process for the first time.',
          'Victims of a crime looking for where to go and what to do.',
          'Other institutions and public bodies.',
          'Employees of the judicial system.',
          'Journalists covering cases and institutional news.',
        ],
      },
      {
        k: 'Leadership',
        h: 'Leading a small team through a big change',
        p: [
          'I led a team of five: a webmaster, a back-end specialist, a graphic designer, a content strategist and me as experience lead and project coordinator. I set the methods and the experience strategy, cleaned up the information architecture, defined the target users and coordinated the work.',
          'We worked in collaborative sessions to review progress, agree on the next milestones and decide the actions to take, and I met each person regularly to unblock their part of the work.',
        ],
      },
      {
        k: 'Stakeholders',
        h: 'Bringing the institution along',
        p: [
          'In parallel, I ran working sessions with the heads of the Attorney General’s Office, the General Secretariat, the Criminal Policy Secretariat and every area that published on the site.',
          'Each session had two goals: understand their needs first, then explain why the site would stop being only a window on the institution and become a source of guidance for citizens. Changing the concept inside the institution was as much a part of the job as designing the new site.',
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
    hook: 'Seis años liderando al equipo que convirtió una web institucional en una herramienta para la ciudadanía.',
    title: 'Transformar el acceso a la justicia',
    subtitle: 'Seis años liderando producto y diseño de los servicios digitales de un ministerio público que atiende a una provincia de 16 millones de habitantes.',
    card: 'Liderazgo de experiencia, coordinación de equipo y un diseño accesible y en lenguaje claro para la ciudadanía que se enfrenta al sistema judicial.',
    tags: ['GovTech', 'Accesibilidad', 'Liderazgo'],
    meta: [
      ['role', 'Lead Product Designer & Manager'],
      ['client', 'Ministerio Público, Suprema Corte de Buenos Aires'],
      ['year', '2016 – 2022'],
      ['team', 'Webmaster, especialista back-end, diseñador gráfico y content strategist'],
      ['platform', 'Portal web y plataformas de gobierno'],
    ],
    summary: {
      problem: 'La web era un escaparate de la actividad de la institución, escrito para expertos legales. Quienes más la necesitaban, personas en un proceso judicial o víctimas de un delito, no encontraban ni entendían qué hacer.',
      role: 'Líder de experiencia y coordinadora del proyecto en un equipo de cinco personas, alineando a la cúpula de la Procuración General, sus secretarías y todas las áreas que publicaban en la web.',
      decision: 'Convertir la web de un escaparate institucional en una herramienta de acceso a la justicia, organizada según las preguntas que la gente se hace de verdad y en lenguaje claro.',
      result: 'Un portal totalmente rediseñado, responsive y accesible, y un cambio de tono burocrático a una comunicación empática.',
    },
    sections: [
      {
        k: 'El cambio',
        h: 'De escaparate institucional a herramienta de acceso a la justicia',
        p: [
          'El proyecto fue un rediseño completo, tanto del concepto como de lo visual. La web existía para mostrar lo que hacía la institución; nos propusimos que fuera útil para quienes dependen de ella y acortar la distancia entre una justicia que habla en tecnicismos y la ciudadanía que la necesita.',
          'El primer paso fue saber quién entraba realmente en la web y qué necesitaba cada uno.',
        ],
        list: [
          'Personas que atraviesan un proceso judicial por primera vez.',
          'Víctimas de un delito que buscan adónde ir y qué hacer.',
          'Otras instituciones y organismos públicos.',
          'Empleados del propio Poder Judicial.',
          'Periodistas que cubren causas y noticias institucionales.',
        ],
      },
      {
        k: 'Liderazgo',
        h: 'Liderar un equipo pequeño en un cambio grande',
        p: [
          'Lideré un equipo de cinco personas: un webmaster, un especialista back-end, un diseñador gráfico, una content strategist y yo como líder de experiencia y coordinadora del proyecto. Definí las metodologías y la estrategia de experiencia, ordené la arquitectura de información, definí los usuarios objetivo y coordiné el trabajo.',
          'Trabajábamos en sesiones colaborativas para revisar avances, acordar los siguientes hitos y decidir las acciones, y me reunía con cada persona para desbloquear su parte del trabajo.',
        ],
      },
      {
        k: 'Stakeholders',
        h: 'Sumar a la institución al cambio',
        p: [
          'En paralelo, hice sesiones de trabajo con la cúpula de la Procuración General, la Secretaría General, la Secretaría de Política Criminal y todas las áreas que publicaban en la web.',
          'Cada sesión tenía dos objetivos: primero entender sus necesidades y después explicar por qué la web dejaría de ser solo una ventana de la institución para convertirse en una fuente de orientación para la ciudadanía. Cambiar el concepto dentro de la institución fue tan parte del trabajo como diseñar la nueva web.',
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
