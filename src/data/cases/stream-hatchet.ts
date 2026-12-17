import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'stream-hatchet',
  order: 6,
  group: 'more',
  cover: 'analytics-chart',
  coverMedia: { src: 'stream-hatchet/cover-{lang}.png', alt: 'Channel page: context header, tabs, a viewership chart and the key metrics next to it.', bg: '#efecf3', bleed: true },
  anonymized: false,
  en: {
    short: 'Stream Hatchet',
    cat: 'Design system',
    hook: 'The first design system of a B2B data start-up.',
    title: 'Scaling design in a data start-up',
    subtitle: 'The first design system and clearer analytics for a B2B data platform in gaming and esports, plus a creator-matching pilot.',
    card: 'First design system, actionable dashboards and a creator-matching proof of concept for a high-growth B2B data platform.',
    tags: ['Data SaaS', 'Design system', 'Dashboards'],
    meta: [
      ['role', 'UX/UI Designer'],
      ['client', 'Stream Hatchet'],
      ['year', '2022'],
      ['team', 'CEO, CTO, PM, Sales'],
      ['platform', 'Web SaaS'],
    ],
    summary: {
      problem: 'Inconsistent UI across products, endless scrolls and data that was hard to segment slowed both users and the development team.',
      role: 'UX/UI Designer working directly with the CEO, CTO and PM. I proposed the design system, made the case for it and led it from audit to release.',
      decision: 'Invest early in a design system and style guide, aligned with front-end tokens, so every new feature shipped faster and more consistently.',
      result: 'A unified UI across modules, clearer analytics and a creator-matching pilot used to pitch investors and early clients.',
    },
    sections: [
      {
        k: 'Starting point',
        h: 'Every section had its own interface',
        p: [
          'I audited the platform and collected feedback from clients, users and internal teams. Each section followed its own rules, so people had to learn the product again every time they moved.',
          'Four problems kept coming back: content without a clear order, undefined blocks, endless scrolling, and related data split across sections.',
        ],
        media: [{ src: 'stream-hatchet/before-after-en.png', alt: 'Channel page before, with three competing boxes and a long table, and after, with a context header, tabs, the trend and its key metrics.', caption: 'Before and after, recreated with illustrative data.', scroll: true }],
      },
      {
        k: 'Buy-in',
        h: 'An initiative I had to defend',
        p: [
          'The style guide, the shared layout and the move to tokens were my proposals, and I had to convince the CEO, the CTO and the PM. I made it clear that we wouldn’t lose time on it: the clean-up would be gradual, section by section, as we touched each one.',
          'I also helped decide how each release was shown in the product demo, so what we built reached sales conversations as well as users.',
        ],
        cards: [
          { t: 'Less time', d: 'Fewer decisions to repeat in design, development and QA.' },
          { t: 'An easier product to learn', d: 'For clients, and for our own colleagues.' },
          { t: 'One change, not many', d: 'A change is made once, not once per stylesheet.' },
        ],
      },
      {
        k: 'Decision 1',
        h: 'One layout for every section',
        p: [
          'I defined one structure: a header that says who or what you are looking at, tabs that split the analysis by question, and the trend next to its key metrics. Content that was scattered across sections moved to the place where people needed it.',
          'The style guide set headings and text sizes, with dos and don’ts for each case. We applied it to every section of the product, from channels and games to brands and esports, so people only had to learn it once.',
        ],
        media: [{ src: 'stream-hatchet/system-en.png', alt: 'Style guide: brand colours and neutrals, buttons and inputs, the metric component and the section layout.', caption: 'Style guide and UI kit, September 2022. Recreated in high resolution.', scroll: true }],
      },
      {
        k: 'Decision 2',
        h: 'A colour that always means the same metric',
        p: [
          'With around 100 metrics and platforms on screen, colour had to carry meaning. I proposed one fixed colour per metric and organised them all in 11 categories.',
          'Until then, colours were written by hand in each section’s stylesheet. So I set a simple rule with the developers: every time we touched a section, its colours moved to tokens.',
          'Hours watched became the same purple in a figure, a chart or a table, and changing a colour meant changing one token, not every stylesheet.',
        ],
        media: [{ src: 'stream-hatchet/metrics-en.png', alt: 'Eleven metric categories with their colours, and the same colours used in a metric, a chart and a table.', caption: 'The 11 categories, and one colour kept across components. Recreated with illustrative data.', scroll: true }],
      },
      {
        k: 'Decision 3',
        h: 'Analytics people can act on',
        p: [
          'Esports clients needed the numbers of one match, not of the whole week. I designed a tool to cut a segment of the viewership graph, name it, save it and export it.',
          'I also added audience demographics to creators, games and brands, and a Twitter view built around engagement.',
        ],
        media: [{ src: 'stream-hatchet/segment-en.png', alt: 'Viewership graph with a selected segment, its name, and actions to save and export it.', caption: 'Cut, name, save and export a segment. Recreated with illustrative data.', scroll: true }],
      },
      {
        k: 'Pilot',
        h: 'Atlas: matching brands with creators',
        p: [
          'Finding the right streamer among more than 33 million creators on 18 platforms was manual work for brands. I led branding and product design for Atlas, a proof of concept to pitch investors and early clients.',
          'Filtering is the core of the product, but too many mandatory filters could lead to zero results. I split them into two groups, creator and channel, and made all of them optional. After a first version with columns, the second one moved to cards, so smaller creators with a good match could stand out too.',
        ],
        media: [{ src: 'stream-hatchet/atlas-en.png', alt: 'Atlas: filters by creator profile and channel on the left, and six creator cards with their match on the right.', caption: 'Interface updated for this portfolio, with fictional creators.', scroll: true }],
      },
    ],
    coverNote: 'Interface recreated in high resolution with illustrative data.',
    reflection:
      'Agility doesn’t mean skipping process. Investing in a UI kit early accelerated the time to market instead of slowing it down.',
  },
  es: {
    short: 'Stream Hatchet',
    cat: 'Sistema de diseño',
    hook: 'El primer sistema de diseño de una start-up de datos B2B.',
    title: 'Escalar el diseño en una start-up de datos',
    subtitle: 'El primer sistema de diseño y una analítica más clara para una plataforma B2B de datos de gaming y esports, además de un piloto de matching con creadores.',
    card: 'Primer sistema de diseño, dashboards accionables y una prueba de concepto de matching con creadores para una plataforma B2B de datos en pleno crecimiento.',
    tags: ['SaaS de datos', 'Sistema de diseño', 'Dashboards'],
    meta: [
      ['role', 'UX/UI Designer'],
      ['client', 'Stream Hatchet'],
      ['year', '2022'],
      ['team', 'CEO, CTO, PM, Ventas'],
      ['platform', 'SaaS web'],
    ],
    summary: {
      problem: 'Una UI incoherente entre productos, scrolls interminables y datos difíciles de segmentar frenaban tanto a los usuarios como al equipo de desarrollo.',
      role: 'UX/UI Designer trabajando directamente con CEO, CTO y PM. Propuse el sistema de diseño, defendí por qué hacía falta y lo lideré desde la auditoría hasta su lanzamiento.',
      decision: 'Invertir pronto en un sistema de diseño y una guía de estilo, alineados con los tokens del front-end, para que cada nueva funcionalidad saliera más rápido y con más coherencia.',
      result: 'Una UI unificada en todos los módulos, una analítica más clara y un piloto de matching con creadores para presentar a inversores y primeros clientes.',
    },
    sections: [
      {
        k: 'Punto de partida',
        h: 'Cada sección tenía su propia interfaz',
        p: [
          'Audité la plataforma y recogí feedback de clientes, usuarios y equipos internos. Cada sección seguía sus propias reglas, así que había que volver a aprender el producto al cambiar de una a otra.',
          'Cuatro problemas se repetían: contenido sin un orden claro, bloques sin definir, scroll interminable y datos relacionados repartidos entre secciones.',
        ],
        media: [{ src: 'stream-hatchet/before-after-es.png', alt: 'Página de canal antes, con tres cajas que compiten y una tabla larga, y después, con cabecera de contexto, pestañas, la tendencia y sus métricas clave.', caption: 'Antes y después, recreados con datos ilustrativos.', scroll: true }],
      },
      {
        k: 'Convencer',
        h: 'Una iniciativa que tuve que defender',
        p: [
          'La guía de estilo, la plantilla común y el paso a tokens fueron propuestas mías, y tuve que convencer al CEO, al CTO y al PM. Les planteé que no íbamos a perder tiempo: el saneamiento sería progresivo, sección a sección, a medida que tocáramos cada una.',
          'También participaba en decidir cómo se incluía cada lanzamiento en la demo del producto, para que lo que construíamos llegara a las conversaciones de venta además de a los usuarios.',
        ],
        cards: [
          { t: 'Menos tiempo', d: 'Menos decisiones que repetir en diseño, desarrollo y QA.' },
          { t: 'Un producto más fácil de aprender', d: 'Para los clientes y también para nuestros compañeros.' },
          { t: 'Un cambio, no muchos', d: 'Cada cambio se hace una vez, no una por hoja de estilos.' },
        ],
      },
      {
        k: 'Decisión 1',
        h: 'Una misma plantilla para todas las secciones',
        p: [
          'Definí una sola estructura: una cabecera que dice a quién o qué estás mirando, pestañas que separan el análisis por preguntas y la tendencia junto a sus métricas clave. El contenido disperso pasó al lugar donde hacía falta.',
          'La guía de estilo fijaba los títulos y los tamaños de texto, con ejemplos de qué hacer y qué no en cada caso. La aplicamos en todas las secciones del producto, de canales y juegos a marcas y esports, así que bastaba con aprenderla una vez.',
        ],
        media: [{ src: 'stream-hatchet/system-es.png', alt: 'Guía de estilo: colores de marca y neutros, botones y campos, el componente de métrica y la plantilla de sección.', caption: 'Guía de estilo y UI kit, septiembre de 2022. Recreada en alta resolución.', scroll: true }],
      },
      {
        k: 'Decisión 2',
        h: 'Un color que siempre significa la misma métrica',
        p: [
          'Con unas 100 métricas y plataformas en pantalla, el color tenía que aportar significado. Propuse un color fijo por métrica y las organicé todas en 11 categorías.',
          'Hasta entonces, los colores se escribían a mano en la hoja de estilos de cada sección. Así que puse una regla sencilla con desarrollo: cada vez que tocábamos una sección, sus colores pasaban a tokens.',
          'Las horas vistas pasaron a tener el mismo morado en una cifra, un gráfico o una tabla, y cambiar un color era cambiar un token, no todas las hojas de estilos.',
        ],
        media: [{ src: 'stream-hatchet/metrics-es.png', alt: 'Once categorías de métricas con sus colores, y los mismos colores en una métrica, un gráfico y una tabla.', caption: 'Las 11 categorías, y un mismo color en todos los componentes. Recreado con datos ilustrativos.', scroll: true }],
      },
      {
        k: 'Decisión 3',
        h: 'Una analítica con la que se puede actuar',
        p: [
          'Los clientes de esports necesitaban los números de una partida, no los de toda la semana. Diseñé una herramienta para recortar un tramo del gráfico de audiencia, ponerle nombre, guardarlo y exportarlo.',
          'También incorporé la demografía de la audiencia a creadores, juegos y marcas, y una vista de Twitter centrada en el engagement.',
        ],
        media: [{ src: 'stream-hatchet/segment-es.png', alt: 'Gráfico de audiencia con un tramo seleccionado, su nombre y las acciones de guardar y exportar.', caption: 'Recortar, nombrar, guardar y exportar un tramo. Recreado con datos ilustrativos.', scroll: true }],
      },
      {
        k: 'Piloto',
        h: 'Atlas: conectar marcas con creadores',
        p: [
          'Encontrar al streamer adecuado entre más de 33 millones de creadores en 18 plataformas era un trabajo manual para las marcas. Lideré el branding y el diseño de producto de Atlas, una prueba de concepto para presentar a inversores y primeros clientes.',
          'Filtrar es el corazón del producto, pero demasiados filtros obligatorios podían llevar a cero resultados. Los dividí en dos grupos, creador y canal, y los hice todos opcionales. Tras una primera versión en columnas, la segunda pasó a tarjetas, para que también destacaran creadores más pequeños con buena afinidad.',
        ],
        media: [{ src: 'stream-hatchet/atlas-es.png', alt: 'Atlas: filtros por perfil del creador y por canal a la izquierda, y seis tarjetas de creadores con su afinidad a la derecha.', caption: 'Interfaz actualizada para este portfolio, con creadores ficticios.', scroll: true }],
      },
    ],
    coverNote: 'Interfaz recreada en alta resolución con datos ilustrativos.',
    reflection:
      'Ser ágil no significa saltarse el proceso. Invertir pronto en un UI kit aceleró la salida al mercado en lugar de frenarla.',
  },
};

export default c;
