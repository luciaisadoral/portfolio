import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'oncue',
  order: 7,
  group: 'play',
  cover: 'oncue-phone',
  coverMedia: { src: 'oncue/cover.png', alt: 'Three OnCue screens: the welcome screen, the home with a live countdown to the next episode, and the releases calendar.' },
  anonymized: false,
  en: {
    short: 'OnCue',
    cat: 'Side project',
    hook: 'A release radar concept, from research to MVP and design system.',
    title: 'OnCue: one release radar for every streaming platform',
    subtitle: 'A mobile concept for people who hear about a show, search for it, and forget when it drops.',
    card: 'A mobile concept that brings release dates from every streaming platform into one calendar, with live countdowns.',
    tags: ['Mobile', 'Concept', 'Product strategy'],
    meta: [
      ['role', 'Product Designer, end to end'],
      ['client', 'Design challenge'],
      ['year', '2024'],
      ['platform', 'iOS app concept'],
    ],
    summary: {
      problem: 'People who watch across several streaming services lose track of release dates. They fall into a loop: hear about a show, search for it, forget when it drops, and end up missing it or getting spoiled.',
      role: 'Everything, from discovery and definition to MVP scope, interaction design, visual identity and a measurement plan.',
      decision: 'Build the MVP around one habit, follow and get notified, and leave recommendations and social features for later phases.',
      result: 'A complete concept: research and JTBD, a prioritized MVP, onboarding and core flows in high fidelity, a small design system and the behaviours to validate.',
    },
    sections: [
      {
        k: 'Problem',
        h: 'Keeping up with releases shouldn’t feel like work',
        p: [
          'Schedules are spread across many services and shared accounts, so people check platforms one by one and rely on memory or social feeds.',
          'The key insight: most people already know what they want to watch. What they lack is a reliable way to know when it becomes available.',
        ],
        cards: [
          { t: 'The Google–Forget loop', d: 'Hear about a show → search it → forget when it drops → repeat.' },
          { t: 'Fragmented platforms', d: 'More subscriptions means losing track of where content lives and when new episodes arrive.' },
          { t: 'Timing over discovery', d: 'The problem is not finding something to watch, but knowing when it’s out.' },
        ],
      },
      {
        k: 'Discovery and definition',
        h: 'From what people said to a job to be done',
        p: [
          'Conversations with heavy streamers repeated the same pains: “I often forget when shows are released”, “there is no single place to track everything”, “I get spoiled”.',
          'Job to be done: when new content is released, I want to be notified at the right time so I can watch it without missing it or being spoiled.',
        ],
        media: [{ src: 'oncue/discovery.png', alt: 'Discovery board: research quotes, hypothesis, job to be done and four assumptions.', caption: 'Research, hypothesis, JTBD and the assumptions to test.' }],
      },
      {
        k: 'Who it’s for',
        h: 'The multi-platform binge watcher',
        p: ['Aged 25 to 40, digital-first and high-consumption, switching between two and four platforms a week and often sharing accounts. Platforms are ordered by how often this segment uses them, and the order adapts to each person’s behaviour.'],
      },
      {
        k: 'Journey',
        h: 'From remembering to being told',
        p: ['Today the journey ends in missed releases, spoilers and frustration. With OnCue, following a show takes one tap, the system tracks platform changes, and an alert arrives when the episode is ready to play.'],
        media: [{ src: 'oncue/journey.png', alt: 'As-is versus to-be journey with emotional curves: from optimism to frustration today, from neutral to control and relief with OnCue.', caption: 'As-is and to-be journeys, with the emotional curve of each.' }],
      },
      {
        k: 'Strategy',
        h: 'An MVP that validates one habit first',
        p: ['Phase 1 validates the core loop: sign in, find a show, follow it, get a push notification. The calendar view and multi-platform sync come next; AI recommendations, social activity and smarter notifications only once the habit holds.'],
        media: [{ src: 'oncue/mvp.png', alt: 'Three phases (validate core, enhancement, scale) and the four features in the MVP scope.', caption: 'Phased roadmap and MVP scope.' }],
      },
      {
        k: 'Onboarding',
        h: 'Personal from the first minute',
        p: [
          'Sign-up with Google, Apple or email, then the step that makes OnCue work on shared accounts: connecting your own profile on each service, so recommendations and alerts are yours, not your flatmate’s.',
          'Three genres are enough to set the tone, and notifications are asked for only after the value is clear.',
        ],
        media: [{ src: 'oncue/onboarding.png', alt: 'Six onboarding screens: welcome, create account, sync platforms with active profiles, choose genres, enable notifications and lineup ready.', scroll: true, caption: 'Welcome, sign-up, platform sync with profiles, genres, notifications and ready.' }],
      },
      {
        k: 'Core experience',
        h: 'Countdowns, a calendar and one-tap follow',
        cards: [
          { t: 'Home', d: 'A live countdown to the next drop you care about, suggestions and what’s coming this week.' },
          { t: 'Calendar', d: 'Releases grouped by today, tomorrow, this week and this month, in your time zone.' },
          { t: 'Search and follow', d: 'Trending and recommended titles, each one a tap away from being tracked.' },
          { t: 'My shows and activity', d: 'Manage alerts per show and see what just became available.' },
        ],
        media: [{ src: 'oncue/core-screens.png', alt: 'Five screens: home with countdown, releases calendar, search and discover, my shows and activity.', scroll: true, caption: 'Home, calendar, search, my shows and activity. Artwork is AI-generated for the concept.' }],
      },
      {
        k: 'Measurement',
        h: 'What success would look like',
        p: ['The concept has no users yet, so success is defined as three behaviours to validate with the MVP, each with the metric that would prove it. Targets would be set against industry benchmarks once a first cohort is live.'],
        cards: [
          { t: 'Do people follow shows?', d: 'Shows followed per user in the first week.' },
          { t: 'Do they want the alerts?', d: 'Notification opt-in after onboarding.' },
          { t: 'Do they come back?', d: 'Weekly retention around release dates.' },
        ],
      },
      {
        k: 'Craft',
        h: 'A small, complete design system',
        p: ['Coral gradients on deep obsidian surfaces, Plus Jakarta Sans for headings and Inter for body copy, and components with every state: default, focused, selected and disabled.'],
      },
    ],
    reflection: 'Scoping was the hardest design decision. Leaving AI recommendations out of the first version kept the concept honest: if people don’t build the habit of following shows, nothing else matters.',
  },
  es: {
    short: 'OnCue',
    cat: 'Proyecto personal',
    hook: 'Un concepto de radar de estrenos, de la investigación al MVP y el sistema de diseño.',
    title: 'OnCue: un radar de estrenos para todas las plataformas',
    subtitle: 'Un concepto de app para quien oye hablar de una serie, la busca y se olvida de cuándo se estrena.',
    card: 'Un concepto de app que reúne en un calendario las fechas de estreno de todas las plataformas, con cuentas atrás en vivo.',
    tags: ['Móvil', 'Concepto', 'Estrategia de producto'],
    meta: [
      ['role', 'Product Designer, de principio a fin'],
      ['client', 'Prueba de diseño'],
      ['year', '2024'],
      ['platform', 'Concepto de app iOS'],
    ],
    summary: {
      problem: 'Quien ve contenido en varias plataformas pierde la pista de los estrenos. Entra en un bucle: oye hablar de una serie, la busca, se olvida de cuándo sale y acaba perdiéndosela o comiéndose spoilers.',
      role: 'Todo, desde el discovery y la definición hasta el alcance del MVP, el diseño de interacción, la identidad visual y el plan de medición.',
      decision: 'Construir el MVP alrededor de un solo hábito, seguir y recibir el aviso, y dejar las recomendaciones y lo social para fases posteriores.',
      result: 'Un concepto completo: research y JTBD, un MVP priorizado, onboarding y flujos principales en alta fidelidad, un pequeño sistema de diseño y los comportamientos a validar.',
    },
    sections: [
      {
        k: 'Problema',
        h: 'Estar al día de los estrenos no debería ser un trabajo',
        p: [
          'Los calendarios están repartidos entre muchos servicios y cuentas compartidas, así que la gente revisa las plataformas una a una y depende de la memoria o de las redes.',
          'El insight clave: la mayoría ya sabe qué quiere ver. Lo que le falta es una forma fiable de saber cuándo estará disponible.',
        ],
        cards: [
          { t: 'El bucle buscar y olvidar', d: 'Oyes hablar de una serie → la buscas → olvidas cuándo sale → vuelta a empezar.' },
          { t: 'Plataformas fragmentadas', d: 'Más suscripciones significa perder la pista de dónde está cada cosa y cuándo llegan los episodios.' },
          { t: 'El cuándo, no el qué', d: 'El problema no es encontrar qué ver, sino saber cuándo sale.' },
        ],
      },
      {
        k: 'Discovery y definición',
        h: 'De lo que dice la gente a un job to be done',
        p: [
          'Las conversaciones con personas que consumen mucho streaming repetían los mismos dolores: «se me olvida cuándo se estrenan», «no hay un sitio donde seguirlo todo», «me como spoilers».',
          'Job to be done: cuando sale contenido nuevo, quiero que me avisen en el momento justo para verlo sin perdérmelo ni comerme spoilers.',
        ],
        media: [{ src: 'oncue/discovery.png', alt: 'Tablero de discovery: citas del research, hipótesis, job to be done y cuatro supuestos.', caption: 'Research, hipótesis, JTBD y los supuestos a validar.' }],
      },
      {
        k: 'Para quién',
        h: 'El espectador multiplataforma',
        p: ['Entre 25 y 40 años, digital y con mucho consumo, que cambia entre dos y cuatro plataformas por semana y a menudo comparte cuentas. Las plataformas se ordenan según la frecuencia de uso de este segmento, y el orden se adapta al comportamiento de cada persona.'],
      },
      {
        k: 'Recorrido',
        h: 'De tener que acordarse a que te avisen',
        p: ['Hoy el recorrido termina en estrenos perdidos, spoilers y frustración. Con OnCue, seguir una serie es un toque, el sistema sigue los cambios de plataforma y el aviso llega cuando el episodio ya se puede ver.'],
        media: [{ src: 'oncue/journey.png', alt: 'Recorrido actual frente al propuesto, con curvas emocionales: del optimismo a la frustración hoy, de lo neutro al control y el alivio con OnCue.', caption: 'Recorrido actual y propuesto, con la curva emocional de cada uno.' }],
      },
      {
        k: 'Estrategia',
        h: 'Un MVP que primero valida un hábito',
        p: ['La fase 1 valida el bucle principal: entrar, encontrar una serie, seguirla y recibir una notificación push. Después llegan la vista de calendario y la sincronización de plataformas; las recomendaciones con IA, la actividad social y las notificaciones avanzadas, solo cuando el hábito se sostiene.'],
        media: [{ src: 'oncue/mvp.png', alt: 'Tres fases (validar el núcleo, mejora, escala) y las cuatro funcionalidades del MVP.', caption: 'Roadmap por fases y alcance del MVP.' }],
      },
      {
        k: 'Onboarding',
        h: 'Personal desde el primer minuto',
        p: [
          'Registro con Google, Apple o email, y después el paso que hace que OnCue funcione con cuentas compartidas: conectar tu propio perfil en cada servicio, para que las recomendaciones y los avisos sean tuyos y no de quien comparte la cuenta contigo.',
          'Tres géneros bastan para marcar el tono, y las notificaciones se piden solo cuando su valor ya está claro.',
        ],
        media: [{ src: 'oncue/onboarding.png', alt: 'Seis pantallas de onboarding: bienvenida, crear cuenta, sincronizar plataformas con perfiles, elegir géneros, activar notificaciones y listo.', scroll: true, caption: 'Bienvenida, registro, sincronización con perfiles, géneros, notificaciones y listo.' }],
      },
      {
        k: 'Experiencia principal',
        h: 'Cuentas atrás, un calendario y seguir con un toque',
        cards: [
          { t: 'Inicio', d: 'Una cuenta atrás en vivo hasta el próximo estreno que te importa, sugerencias y lo que llega esta semana.' },
          { t: 'Calendario', d: 'Estrenos agrupados por hoy, mañana, esta semana y este mes, en tu zona horaria.' },
          { t: 'Buscar y seguir', d: 'Títulos en tendencia y recomendados, cada uno a un toque de quedar seguido.' },
          { t: 'Mis series y actividad', d: 'Gestionar los avisos de cada serie y ver lo que acaba de estar disponible.' },
        ],
        media: [{ src: 'oncue/core-screens.png', alt: 'Cinco pantallas: inicio con cuenta atrás, calendario de estrenos, buscar y descubrir, mis series y actividad.', scroll: true, caption: 'Inicio, calendario, búsqueda, mis series y actividad. Las ilustraciones están generadas con IA para el concepto.' }],
      },
      {
        k: 'Medición',
        h: 'Cómo sería el éxito',
        p: ['El concepto aún no tiene usuarios, así que el éxito se define como tres comportamientos a validar con el MVP, cada uno con la métrica que lo demostraría. Los objetivos se fijarían con benchmarks del sector cuando haya una primera cohorte.'],
        cards: [
          { t: '¿La gente sigue series?', d: 'Series seguidas por usuario en la primera semana.' },
          { t: '¿Quiere los avisos?', d: 'Activación de notificaciones tras el onboarding.' },
          { t: '¿Vuelve?', d: 'Retención semanal en torno a los estrenos.' },
        ],
      },
      {
        k: 'Oficio',
        h: 'Un sistema de diseño pequeño y completo',
        p: ['Degradados coral sobre superficies oscuras, Plus Jakarta Sans para los titulares e Inter para el texto, y componentes con todos sus estados: por defecto, foco, seleccionado y deshabilitado.'],
      },
    ],
    reflection: 'Acotar fue la decisión de diseño más difícil. Dejar fuera las recomendaciones con IA en la primera versión mantuvo el concepto honesto: si la gente no adquiere el hábito de seguir series, lo demás no importa.',
  },
};

export default c;
