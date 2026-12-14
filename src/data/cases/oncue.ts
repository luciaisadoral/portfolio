import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'oncue',
  order: 7,
  group: 'play',
  cover: 'oncue-phone',
  anonymized: false,
  en: {
    short: 'OnCue',
    cat: 'Side project',
    title: 'OnCue: one release radar for every streaming platform',
    subtitle: 'A personal concept for people who hear about a show, search for it, and forget when it drops.',
    card: 'A mobile concept that brings release dates from every streaming platform into one calendar, with live countdowns.',
    tags: ['Mobile', 'Concept', 'Visual design'],
    meta: [
      ['role', 'Product Designer'],
      ['client', 'Personal project'],
      ['platform', 'Mobile app concept'],
    ],
    sections: [
      {
        k: 'Problem',
        h: 'Keeping up with releases shouldn’t feel like work',
        p: [
          'Schedules are spread across many streaming services and shared accounts. People end up in a loop: hear about a show, search for it, forget when it drops.',
        ],
      },
      {
        k: 'Concept',
        h: 'A personal release radar',
        cards: [
          { t: 'Multi-platform sync', d: 'Connect your own profile on each service during onboarding, even on shared accounts.' },
          { t: 'Live countdowns', d: 'Know exactly when the next episode drops, in your time zone.' },
          { t: 'Organized calendar', d: 'Releases grouped by today, tomorrow, this week and this month.' },
          { t: 'Smart notifications', d: 'Follow a show to track it; turn on alerts so you never miss it.' },
        ],
        visual: 'oncue-phone',
        cap: 'Concept screens. Show titles are fictional.',
      },
      {
        k: 'Craft',
        h: 'A small, complete design system',
        p: ['Coral gradients on deep obsidian surfaces, Plus Jakarta Sans for headings and Inter for body copy, and components with every state: default, selected, focused and disabled.'],
      },
    ],
  },
  es: {
    short: 'OnCue',
    cat: 'Proyecto personal',
    title: 'OnCue: un radar de estrenos para todas las plataformas',
    subtitle: 'Un concepto personal para quien oye hablar de una serie, la busca y se olvida de cuándo se estrena.',
    card: 'Un concepto móvil que reúne los estrenos de todas las plataformas de streaming en un calendario, con cuentas atrás en vivo.',
    tags: ['Móvil', 'Concepto', 'Diseño visual'],
    meta: [
      ['role', 'Product Designer'],
      ['client', 'Proyecto personal'],
      ['platform', 'Concepto de app móvil'],
    ],
    sections: [
      {
        k: 'Problema',
        h: 'Estar al día de los estrenos no debería ser un trabajo',
        p: [
          'Las fechas están repartidas entre muchas plataformas y cuentas compartidas. La gente acaba en un bucle: oye hablar de una serie, la busca y se olvida de cuándo se estrena.',
        ],
      },
      {
        k: 'Concepto',
        h: 'Un radar de estrenos personal',
        cards: [
          { t: 'Sincronización multiplataforma', d: 'Conecta tu propio perfil en cada servicio durante el onboarding, incluso en cuentas compartidas.' },
          { t: 'Cuentas atrás en vivo', d: 'Sabe exactamente cuándo sale el próximo episodio, en tu zona horaria.' },
          { t: 'Calendario organizado', d: 'Estrenos agrupados en hoy, mañana, esta semana y este mes.' },
          { t: 'Notificaciones', d: 'Sigue una serie para tenerla controlada y activa los avisos para no perderte nada.' },
        ],
        visual: 'oncue-phone',
        cap: 'Pantallas del concepto. Los títulos de las series son ficticios.',
      },
      {
        k: 'Detalle',
        h: 'Un sistema de diseño pequeño y completo',
        p: ['Degradados coral sobre superficies obsidiana, Plus Jakarta Sans para titulares e Inter para el texto, y componentes con todos sus estados: por defecto, seleccionado, con foco y desactivado.'],
      },
    ],
  },
};

export default c;
