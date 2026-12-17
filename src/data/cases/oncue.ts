import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'oncue',
  order: 2,
  group: 'featured',
  cover: 'oncue-phone',
  coverMedia: { src: 'oncue/cover.png', alt: 'OnCue: home with the countdown to the next release, calendar agenda and show page.', bg: '#ebeef2', bleed: true },
  anonymized: false,
  en: {
    short: 'OnCue',
    cat: 'UI design',
    hook: 'A release radar for every platform, from a family conversation to a design system.',
    title: 'OnCue: one release radar for every streaming platform',
    subtitle: 'A mobile concept for people who hear about a show, search for it, and forget when it drops.',
    card: 'A mobile concept that brings release dates from every streaming platform into one calendar, with live countdowns.',
    tags: ['Mobile', 'Concept', 'Product strategy'],
    meta: [
      ['role', 'Product Designer, end to end'],
      ['client', 'Design challenge'],
      ['workflow', 'Directed by me, drafted with AI'],
      ['year', '2026'],
      ['platform', 'iOS app concept'],
    ],
    summary: {
      problem: 'People who watch across several streaming services lose track of release dates. They fall into a loop: hear about a show, search for it, forget when it drops, and end up missing it or getting spoiled.',
      role: 'Everything, from discovery and definition to MVP scope, interaction design, visual identity and a measurement plan.',
      decision: 'Build the MVP around one habit, follow and get notified, and leave recommendations and social features for later phases.',
      result: 'A complete concept: insight and JTBD, a prioritized MVP, core flows in high fidelity, a small design system and the behaviours to validate.',
    },
    sections: [
      {
        k: 'Problem',
        h: 'People know what to watch. They don’t know when.',
        p: [
          'OnCue started at home. With my family, the same conversation keeps coming back: “I forget when shows are released”, “there is no single place to track everything”, “I get spoiled”.',
          'It’s an honest starting point, not formal research. That’s why the first version exists to test one thing.',
        ],
        cards: [
          { t: 'The Google–Forget loop', d: 'Hear about a show, search for it, forget when it drops, repeat.' },
          { t: 'Fragmented platforms', d: 'More subscriptions means losing track of where content lives.' },
          { t: 'Timing over discovery', d: 'First problem to solve: knowing when it’s out.' },
          { t: 'Who it’s for', d: 'My first assumption, to be tested: people aged 25 to 40 who switch between two and four platforms a week, often on shared accounts.' },
        ],
      },
      {
        k: 'Insight',
        h: 'The job behind the app',
        quote: 'When new content is released, I want to be notified at the right time, so I can watch it without missing it or being spoiled.',
      },
      {
        k: 'AI workflow',
        h: 'I direct, AI drafts, I decide',
        p: [
          'AI is part of how I design, not a shortcut around it. It gives me something real to react to early, and leaves me more time for judgement.',
        ],
        steps: [
          { t: 'Direct', d: 'I define the problem, the job to be done and the quality bar: patterns, type sizes and contrast.' },
          { t: 'Draft', d: 'AI builds the screens in code, with real components and states instead of static pictures.' },
          { t: 'Critique', d: 'I review it as I would review a teammate. A white primary button and a calendar with two navigation models didn’t survive this step.' },
          { t: 'Check', d: 'An automatic check measures the size and contrast of every text before the next round.' },
        ],
      },
      {
        k: 'Strategy',
        h: 'An MVP that validates one habit first',
        p: [
          'If people don’t follow shows and want the alert, nothing built on top will matter. So the first phase proves that habit, and each later phase uses what the previous one learned.',
        ],
        steps: [
          { t: 'Validate the habit', d: 'Find a show, follow it, get the alert.' },
          { t: 'Connect', d: 'Link your subscriptions, pick your profile and see every release in one calendar.' },
          { t: 'Explore', d: 'Discover new shows inside OnCue, with recommendations from your platforms.' },
          { t: 'Adapt', d: 'OnCue learns from use and suggests what to watch next.' },
        ],
      },
      {
        k: 'From learning to design',
        h: 'What I learned, and what it changed',
        table: {
          head: ['What I learned', 'What I designed'],
          rows: [
            ['People already know what they want to watch.', 'Home opens with a countdown, not with a catalogue.'],
            ['They rely on memory.', 'Following takes one tap, and the alert does the remembering.'],
            ['They don’t use every platform equally.', 'Platforms go from most to least used, and the order adapts to each person.'],
            ['They share accounts.', 'Connecting a platform includes choosing your own profile.'],
            ['Nobody wants a spoiler.', 'The alert says it’s out, and nothing about what happens.'],
          ],
        },
      },
      {
        k: 'UI decision 1',
        h: 'Two ways to look at time, never at once',
        p: [
          'An earlier version showed a day picker above a list already grouped by Today and Tomorrow: two navigation models competing on one screen. I split them. Agenda answers “what’s next?” and By day answers “what’s on Thursday?” and lets you go back to what you missed.',
        ],
        media: [{ src: 'oncue/calendar.png', alt: 'Calendar in two views: an agenda grouped by day, and a day picker with that day’s releases.', caption: 'Agenda and By day, one model per view.', scroll: true }],
      },
      {
        k: 'UI decision 2',
        h: 'Each colour has one job',
        p: [
          'Coral is for actions, amber for what drops today and green for what is already out. A white primary button was elegant and too quiet, so the action colour went where the decision is.',
          'The system is small on purpose: seven text styles, four corner shapes and two button heights, with one way to show what is selected. Every screen is checked against it.',
          'The navigation is a glass bar, so the content stays present behind it. The tint is dark enough for its labels to stay readable over the artwork.',
        ],
        media: [{ src: 'oncue/system.png', alt: 'Component sheet: buttons and their states, release rows, colour roles, glass navigation, type scale, selected states, shapes and sizes.', caption: 'Components with every state, colour roles and the type scale.', scroll: true }],
      },
      {
        k: 'UI decision 3',
        h: 'An alert that doesn’t spoil the ending',
        p: [
          'Following is one tap, and the choice of when to be told stays next to it. The notification says the finale is out and nothing more, with one action: watch it.',
        ],
        media: [{ src: 'oncue/alert.png', alt: 'Show page with alert settings, and the notification on the lock screen.', caption: 'From following a show to the moment it drops.', scroll: true }],
      },
      {
        k: 'What comes next',
        h: 'From a reminder to a companion',
        p: [
          'You finish a series, have nothing lined up, and spend two hours looking for the next one. That is the problem the later phases go after.',
          'Connecting a platform includes choosing a profile, because on shared accounts your flatmate’s taste isn’t yours. Explore brings discovery into the app. Then the app adapts: not a chat, but a home that changes with what you follow, finish and drop.',
          'Every suggestion says why it’s there and can be turned down, so people stay in control and each answer makes the next one better.',
        ],
        media: [{ src: 'oncue/future-en.png', alt: 'Three future screens: connecting platforms and choosing a profile, exploring new shows, and a personal suggestion after finishing a series.', caption: 'Phases 2 to 4: connect, explore and adapt.', scroll: true }],
      },
      {
        k: 'Measurement',
        h: 'What success would look like',
        p: [
          'The concept has no users yet, so success is defined as three behaviours to validate.',
        ],
        cards: [
          { t: 'Do people follow shows?', d: 'Shows followed per user in the first week.' },
          { t: 'Do they want the alerts?', d: 'Notification opt-in.' },
          { t: 'Do they come back?', d: 'Weekly retention around release dates.' },
        ],
      },
    ],
    coverNote: 'Design directed by me and built with AI. Shows, platforms and artwork are fictional.',
    reflection: 'Scoping was the hardest design decision. Leaving AI recommendations out of the first version kept the concept honest: if people don’t build the habit of following shows, nothing else matters.',
  },
  es: {
    short: 'OnCue',
    cat: 'Diseño de UI',
    hook: 'Un radar de estrenos para todas las plataformas, de una conversación en familia a un sistema de diseño.',
    title: 'OnCue: un radar de estrenos para todas las plataformas',
    subtitle: 'Un concepto de app para quien oye hablar de una serie, la busca y se olvida de cuándo se estrena.',
    card: 'Un concepto de app que reúne en un calendario las fechas de estreno de todas las plataformas, con cuentas atrás en vivo.',
    tags: ['Móvil', 'Concepto', 'Estrategia de producto'],
    meta: [
      ['role', 'Product Designer, de principio a fin'],
      ['client', 'Prueba de diseño'],
      ['workflow', 'Dirigido por mí, maquetado con IA'],
      ['year', '2026'],
      ['platform', 'Concepto de app iOS'],
    ],
    summary: {
      problem: 'Quien ve contenido en varias plataformas pierde la pista de los estrenos. Entra en un bucle: oye hablar de una serie, la busca, se olvida de cuándo sale y acaba perdiéndosela o comiéndose spoilers.',
      role: 'Todo, desde el discovery y la definición hasta el alcance del MVP, el diseño de interacción, la identidad visual y el plan de medición.',
      decision: 'Construir el MVP alrededor de un solo hábito, seguir y recibir el aviso, y dejar las recomendaciones y lo social para fases posteriores.',
      result: 'Un concepto completo: insight y JTBD, un MVP priorizado, flujos principales en alta fidelidad, un pequeño sistema de diseño y los comportamientos a validar.',
    },
    sections: [
      {
        k: 'Problema',
        h: 'La gente sabe qué ver. No sabe cuándo.',
        p: [
          'OnCue nació en casa. Con mi familia siempre vuelve la misma conversación: «se me olvida cuándo se estrenan», «no hay un sitio donde seguirlo todo», «me como spoilers».',
          'Es un punto de partida honesto, no una investigación formal. Por eso la primera versión existe para comprobar una sola cosa.',
        ],
        cards: [
          { t: 'El bucle de buscar y olvidar', d: 'Oyes hablar de una serie, la buscas, olvidas cuándo sale y vuelta a empezar.' },
          { t: 'Plataformas dispersas', d: 'Con más suscripciones es más fácil perder la pista de dónde está cada cosa.' },
          { t: 'Primero, el cuándo', d: 'El primer problema a resolver: saber cuándo sale.' },
          { t: 'Para quién', d: 'Mi primera hipótesis, por validar: personas de 25 a 40 años que cambian entre dos y cuatro plataformas por semana, muchas con cuentas compartidas.' },
        ],
      },
      {
        k: 'Insight',
        h: 'Lo que la gente necesita resolver',
        quote: 'Cuando sale contenido nuevo, quiero que me avisen en el momento justo, para verlo sin perdérmelo ni comerme un spoiler.',
      },
      {
        k: 'AI workflow',
        h: 'Yo dirijo, la IA propone, yo decido',
        p: [
          'La IA forma parte de mi manera de diseñar, no es un atajo. Me da pronto algo real a lo que reaccionar y me deja más tiempo para el criterio.',
        ],
        steps: [
          { t: 'Dirigir', d: 'Defino el problema, el job to be done y el nivel de calidad: patrones, tamaños de texto y contraste.' },
          { t: 'Proponer', d: 'La IA construye las pantallas en código, con componentes y estados reales en lugar de imágenes estáticas.' },
          { t: 'Criticar', d: 'Las reviso como revisaría el trabajo de alguien del equipo. Un botón principal blanco y un calendario con dos modelos de navegación no pasaron de aquí.' },
          { t: 'Comprobar', d: 'Una comprobación automática mide el tamaño y el contraste de cada texto antes de la siguiente ronda.' },
        ],
      },
      {
        k: 'Estrategia',
        h: 'Un MVP que primero valida un hábito',
        p: [
          'Si la gente no sigue series ni quiere el aviso, nada de lo que se construya encima importará. Por eso la primera fase demuestra ese hábito, y cada fase posterior usa lo que aprendió la anterior.',
        ],
        steps: [
          { t: 'Validar el hábito', d: 'Encontrar una serie, seguirla y recibir el aviso.' },
          { t: 'Conectar', d: 'Vincular tus suscripciones, elegir tu perfil y ver todos los estrenos en un calendario.' },
          { t: 'Explorar', d: 'Descubrir series nuevas dentro de OnCue, con recomendaciones de tus plataformas.' },
          { t: 'Adaptar', d: 'OnCue aprende del uso y sugiere qué ver después.' },
        ],
      },
      {
        k: 'Del aprendizaje al diseño',
        h: 'Lo que aprendí y lo que cambió',
        table: {
          head: ['Lo que aprendí', 'Lo que diseñé'],
          rows: [
            ['La gente ya sabe qué quiere ver.', 'La portada abre con una cuenta atrás, no con un catálogo.'],
            ['Depende de la memoria.', 'Seguir es un toque, y el aviso se encarga de recordarlo.'],
            ['No usa todas las plataformas por igual.', 'Las plataformas van de la más usada a la menos usada, y el orden se adapta a cada persona.'],
            ['Comparte cuentas.', 'Conectar una plataforma incluye elegir tu propio perfil.'],
            ['Nadie quiere un spoiler.', 'El aviso dice que ya está disponible, y nada de lo que pasa.'],
          ],
        },
      },
      {
        k: 'Decisión de UI 1',
        h: 'Dos formas de ver el tiempo, nunca a la vez',
        p: [
          'Una versión anterior mostraba un selector de días encima de una lista ya agrupada en Hoy y Mañana: dos modelos de navegación compitiendo en una pantalla. Los separé. Agenda responde a «¿qué viene ahora?» y Por día, a «¿qué sale el jueves?», y permite volver atrás para ver lo que te perdiste.',
        ],
        media: [{ src: 'oncue/calendar.png', alt: 'Calendario en dos vistas: una agenda agrupada por días y un selector de día con sus estrenos.', caption: 'Agenda y Por día, un modelo por vista.', scroll: true }],
      },
      {
        k: 'Decisión de UI 2',
        h: 'Cada color tiene un solo trabajo',
        p: [
          'El coral es para las acciones, el ámbar para lo que sale hoy y el verde para lo que ya está disponible. Un botón principal blanco era elegante y demasiado discreto, así que el color de acción fue adonde está la decisión.',
          'El sistema es pequeño a propósito: siete estilos de texto, cuatro tipos de esquina y dos alturas de botón, con una sola forma de mostrar lo seleccionado. Todas las pantallas se comprueban contra él.',
          'La navegación es una barra de cristal, para que el contenido siga presente detrás. El tinte es lo bastante oscuro para que las etiquetas se lean sobre las ilustraciones.',
        ],
        media: [{ src: 'oncue/system.png', alt: 'Hoja de componentes: botones y sus estados, filas de estreno, roles de color, navegación de cristal, escala tipográfica, estados de selección, formas y tamaños.', caption: 'Componentes con todos sus estados, roles de color y escala tipográfica.', scroll: true }],
      },
      {
        k: 'Decisión de UI 3',
        h: 'Un aviso que no destripa el final',
        p: [
          'Seguir es un toque, y elegir cuándo quieres que te avisen está justo al lado. La notificación dice que el final ya está disponible y nada más, con una sola acción: verlo.',
        ],
        media: [{ src: 'oncue/alert.png', alt: 'Ficha de la serie con los ajustes de aviso y la notificación en la pantalla de bloqueo.', caption: 'De seguir una serie al momento en que sale.', scroll: true }],
      },
      {
        k: 'Lo que viene',
        h: 'De recordatorio a compañía',
        p: [
          'Terminas una serie, no tienes nada preparado y pasas dos horas buscando la siguiente. Ese es el problema que abordan las fases posteriores.',
          'Conectar una plataforma incluye elegir el perfil, porque en una cuenta compartida el gusto de quien vive contigo no es el tuyo. Explorar trae el descubrimiento a la app. Y después la app se adapta: no es un chat, sino una portada que cambia con lo que sigues, terminas y abandonas.',
          'Cada sugerencia explica por qué está ahí y se puede rechazar, así que el control sigue siendo de la persona y cada respuesta mejora la siguiente.',
        ],
        media: [{ src: 'oncue/future-es.png', alt: 'Tres pantallas futuras: conectar plataformas y elegir perfil, explorar series nuevas y una sugerencia personal al terminar una serie.', caption: 'Fases 2 a 4: conectar, explorar y adaptar.', scroll: true }],
      },
      {
        k: 'Medición',
        h: 'Cómo sería el éxito',
        p: [
          'El concepto aún no tiene usuarios, así que el éxito se define como tres comportamientos a validar.',
        ],
        cards: [
          { t: '¿La gente sigue series?', d: 'Series seguidas por persona en la primera semana.' },
          { t: '¿Quiere los avisos?', d: 'Aceptación de las notificaciones.' },
          { t: '¿Vuelve?', d: 'Retención semanal alrededor de los estrenos.' },
        ],
      },
    ],
    coverNote: 'Diseño dirigido por mí y maquetado con IA. Las series, las plataformas y las ilustraciones son ficticias.',
    reflection: 'Acotar fue la decisión de diseño más difícil. Dejar fuera las recomendaciones con IA en la primera versión mantuvo el concepto honesto: si la gente no adquiere el hábito de seguir series, lo demás no importa.',
  },
};

export default c;
