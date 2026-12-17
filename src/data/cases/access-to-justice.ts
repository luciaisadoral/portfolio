import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'access-to-justice',
  order: 7,
  group: 'more',
  cover: 'justice-search',
  coverMedia: { src: 'access-to-justice/cover-{lang}.png', alt: 'Home page of the Public Ministry portal: a friendly search and the three ministries, each with one clear action.', bg: '#ecefea', bleed: true },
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
      ['role', 'UX Designer & Content Creator, leading the project'],
      ['client', 'Public Ministry, Supreme Court of Buenos Aires'],
      ['year', 'Redesign: 2020 – 2021'],
      ['team', 'Webmaster, back-end specialist, graphic designer and content strategist'],
      ['platform', 'Web portal and government platforms'],
    ],
    summary: {
      problem: 'With the pandemic, people could no longer reach justice in person, and the website was a showcase of the institution, written for legal experts. Victims and citizens in a judicial process couldn’t find or understand what to do.',
      role: 'Experience lead and project coordinator of a five-person team, aligning the heads of the Attorney General’s Office, its secretariats and every area that published on the site.',
      decision: 'Turn the site from an institutional showcase into a tool for access to justice, organized around the questions people actually ask, in plain language.',
      result: 'A fully redesigned, responsive and accessible portal, and a shift from bureaucratic tone to empathetic communication.',
    },
    sections: [
      {
        k: 'Context',
        h: 'Crime didn’t stop when the offices closed',
        p: [
          'We were already debating what the website was for when the pandemic turned that question into an urgent one. Crimes kept happening, but people could no longer go in person to report them, ask a question or find out about their case.',
          'For many people, the website became the way in to the justice system, and it wasn’t ready for that. We started the redesign in March 2020 and launched it towards the end of 2021.',
        ],
      },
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
        k: 'Research',
        h: 'Designing for Graciela',
        p: [
          'We interviewed people from each group. They didn’t know how to proceed or where to look, there was so much information that it felt endless, and the menu was unclear and contradictory.',
          'One persona summed it up: Graciela, 57, who thinks she has been the victim of a crime and, for the first time in her life, needs to know what to do and where to go.',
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
        k: 'Decision 1',
        h: 'From institutional silos to people’s questions',
        p: [
          'Interviews and personas, from legal professionals to citizens needing simple guidance, showed that people got lost in dead-end navigation. I reorganized the content around problem-trigger questions and turned the search bar into a helpful starting point.',
        ],
        media: [{ src: 'access-to-justice/find-en.png', alt: 'Portal section that answers where to go: map of judicial offices, nearest offices, on-duty offices, case tracking and search.', caption: 'Navigation written as the questions people ask: where do I go, which office is nearest, how do I follow my case.', scroll: true }],
      },
      {
        k: 'Decision 2',
        h: 'From giving orders to answering questions',
        p: [
          'People were frustrated by the legal jargon and the imperative tone. My background is in social communication, so the words were part of the design. With the content strategist, I removed the technical language and rewrote the content in a friendlier voice, starting with the first thing people saw: the search. We explored several ways to open that conversation.',
        ],
        media: [{ src: 'access-to-justice/search-en.png', alt: 'Seven greetings explored for the search box and the one used on the portal.', caption: 'The wording we explored for the search box, in the original Spanish.', scroll: true }],
      },
      {
        k: 'In practice',
        h: 'A guide for the hardest day',
        p: [
          'Reporting a crime became a page that answers, one by one, what people ask: what can I report, where do I go, does it cost anything, do I need a lawyer.',
        ],
        media: [{ src: 'access-to-justice/guide-en.png', alt: 'Page that explains how to report a crime through short questions and answers.', caption: '“How do I report a crime?”, a shortened version of the page. Recreated in high resolution.', scroll: true }],
      },
      {
        k: 'Accessibility',
        h: 'Inclusive by default',
        list: [
          'Plain, friendly language instead of legal jargon.',
          'A new design system with high-contrast options, more white space and full keyboard navigation.',
          'Light and dark modes optimized for readability.',
        ],
        media: [{ src: 'access-to-justice/themes-en.png', alt: 'The portal home page in light and dark mode.', caption: 'Light and dark mode, with the same hierarchy.', scroll: true }],
      },
      {
        k: 'Today',
        h: 'Four years later, the structure still holds',
        p: [
          'I left in 2022. The portal has added new services since then, and the foundations are still there.',
        ],
        cards: [
          { t: 'Three paths', d: 'Each ministry still opens with one clear action.' },
          { t: 'Where do I go?', d: 'The map, nearest offices, on-duty offices and case tracking are still grouped around that question.' },
          { t: 'Question-led guides', d: '“How do I report a crime?” still answers people in their own words.' },
        ],
      },
    ],
    coverNote: 'Interface recreated in high resolution from the original design.',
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
      ['role', 'UX Designer & Content Creator, líder del proyecto'],
      ['client', 'Ministerio Público, Suprema Corte de Buenos Aires'],
      ['year', 'Rediseño: 2020 – 2021'],
      ['team', 'Webmaster, especialista back-end, diseñador gráfico y content strategist'],
      ['platform', 'Portal web y plataformas de gobierno'],
    ],
    summary: {
      problem: 'Con la pandemia ya no se podía acudir a la justicia en persona, y la web era un escaparate de la institución, escrito para expertos legales. Las víctimas y las personas en un proceso judicial no encontraban ni entendían qué hacer.',
      role: 'Líder de experiencia y coordinadora del proyecto en un equipo de cinco personas, alineando a la cúpula de la Procuración General, sus secretarías y todas las áreas que publicaban en la web.',
      decision: 'Convertir la web de un escaparate institucional en una herramienta de acceso a la justicia, organizada según las preguntas que la gente se hace de verdad y en lenguaje claro.',
      result: 'Un portal totalmente rediseñado, responsive y accesible, y un cambio de tono burocrático a una comunicación empática.',
    },
    sections: [
      {
        k: 'Contexto',
        h: 'Los delitos no pararon cuando se perdió la presencialidad',
        p: [
          'Ya debatíamos para qué servía la web cuando la pandemia convirtió esa pregunta en una urgencia. Los delitos seguían ocurriendo, pero la gente ya no podía ir en persona a denunciar, preguntar o saber cómo iba su caso.',
          'Para muchas personas, la web pasó a ser la puerta de entrada a la justicia, y no estaba preparada para serlo. Empezamos el rediseño en marzo de 2020 y lo lanzamos hacia finales de 2021.',
        ],
      },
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
        k: 'Investigación',
        h: 'Diseñar para Graciela',
        p: [
          'Hicimos entrevistas a personas de cada grupo. No sabían cómo proceder ni dónde buscar, había tanta información que resultaba interminable, y el menú era poco claro y contradictorio.',
          'Lo resumimos en una persona usuaria: Graciela, de 57 años, que cree haber sido víctima de un delito y por primera vez necesita saber qué hacer y adónde ir.',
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
        k: 'Decisión 1',
        h: 'De los silos institucionales a las preguntas de la gente',
        p: [
          'Las entrevistas y los perfiles de usuario, desde profesionales del derecho hasta personas que necesitaban una orientación sencilla, mostraron que la gente se perdía en una navegación sin salida. Reorganicé el contenido en torno a preguntas concretas y convertí el buscador en un punto de partida útil.',
        ],
        media: [{ src: 'access-to-justice/find-es.png', alt: 'Sección del portal que responde adónde ir: mapa de dependencias judiciales, dependencias más cercanas, de turno, seguimiento del proceso y buscador.', caption: 'Navegación escrita como las preguntas de la gente: adónde voy, cuál me queda más cerca, cómo sigo mi caso.', scroll: true }],
      },
      {
        k: 'Decisión 2',
        h: 'De dar órdenes a responder preguntas',
        p: [
          'La jerga legal y el tono imperativo frustraban a la gente. Vengo de la comunicación social, así que las palabras eran parte del diseño. Junto con la content strategist, eliminé el lenguaje técnico y reescribí el contenido con una voz más cercana, empezando por lo primero que se veía: el buscador. Exploramos varias formas de abrir esa conversación.',
        ],
        media: [{ src: 'access-to-justice/search-es.png', alt: 'Siete saludos explorados para el buscador y el que quedó en el portal.', caption: 'Las opciones que exploramos para el buscador.', scroll: true }],
      },
      {
        k: 'En la práctica',
        h: 'Una guía para el día más difícil',
        p: [
          'Hacer una denuncia pasó a ser una página que responde, una a una, lo que la gente se pregunta: qué puedo denunciar, adónde voy, si cuesta algo, si necesito un abogado.',
        ],
        media: [{ src: 'access-to-justice/guide-es.png', alt: 'Página que explica cómo hacer una denuncia con preguntas y respuestas cortas.', caption: '«¿Cómo hacer una denuncia?», versión abreviada de la página. Recreada en alta resolución.', scroll: true }],
      },
      {
        k: 'Accesibilidad',
        h: 'Inclusivo por defecto',
        list: [
          'Lenguaje claro y cercano en lugar de jerga legal.',
          'Un nuevo sistema de diseño con opciones de alto contraste, más espacio en blanco y navegación completa por teclado.',
          'Modo claro y oscuro optimizados para la lectura.',
        ],
        media: [{ src: 'access-to-justice/themes-es.png', alt: 'La portada del portal en modo claro y oscuro.', caption: 'Modo claro y oscuro, con la misma jerarquía.', scroll: true }],
      },
      {
        k: 'Hoy',
        h: 'Cuatro años después, la estructura sigue en pie',
        p: [
          'Me fui en 2022. Desde entonces el portal ha sumado servicios nuevos, y la base sigue ahí.',
        ],
        cards: [
          { t: 'Tres caminos', d: 'Cada ministerio sigue abriendo con una acción clara.' },
          { t: '¿Adónde voy?', d: 'El mapa, las dependencias cercanas, las de turno y el seguimiento siguen agrupados en torno a esa pregunta.' },
          { t: 'Guías con preguntas', d: '«¿Cómo hacer una denuncia?» sigue respondiendo con las palabras de la gente.' },
        ],
      },
    ],
    coverNote: 'Interfaz recreada en alta resolución a partir del diseño original.',
    reflection:
      'La accesibilidad es un derecho, no una funcionalidad. El sector público me enseñó que el buen diseño elimina la fricción justo cuando las personas están más vulnerables.',
  },
};

export default c;
