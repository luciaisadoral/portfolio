import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'stream-hatchet',
  order: 5,
  group: 'more',
  cover: 'analytics-chart',
  coverMedia: { src: 'stream-hatchet/channel-analytics.png', alt: 'Stream Hatchet channel page: profile header, tabs for each analysis and the viewership module with date filter and key metrics.' },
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
      role: 'UX/UI Designer working directly with the CEO and CTO, from product audit to design system and end-to-end features.',
      decision: 'Invest early in a design system and style guide, aligned with front-end tokens, so every new feature shipped faster and more consistently.',
      result: 'A unified UI across modules, clearer analytics and a creator-matching pilot used to pitch investors and early clients.',
    },
    sections: [
      {
        k: 'Foundation',
        h: 'The first design system',
        p: [
          'I audited the platform, ranked the pain points by impact and created the first style guide and UI kit. I aligned design tokens with the front-end architecture and resolved design and technical debt along the way.',
        ],
      },
      {
        k: 'Decision',
        h: 'Analytics people can act on',
        p: [
          'Users were overwhelmed by endless scrolls and struggled to segment viewership data for their reports. I re-architected layouts into modules with tab navigation, and designed a select-and-save tool to cut a segment of a viewership graph and export it.',
        ],
        visual: 'analytics-chart',
        cap: 'Select-and-save segment tool, recreated with illustrative data.',
      },
      {
        k: 'Pilot',
        h: 'Atlas: matching brands with creators',
        p: [
          'Finding the right streamer among millions of creators on 18 platforms was manual work for brands. I led branding and product design for Atlas, a proof of concept to pitch investors and early clients.',
          'A side-panel filter system kept results in view while applying complex criteria, and insight cards replaced cold tables with demographics and key metrics at a glance.',
        ],
        visual: 'atlas-cards',
        cap: 'Illustrative profiles.',
      },
    ],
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
      role: 'UX/UI Designer trabajando directamente con el CEO y el CTO, desde la auditoría del producto hasta el sistema de diseño y funcionalidades completas.',
      decision: 'Invertir pronto en un sistema de diseño y una guía de estilo, alineados con los tokens del front-end, para que cada nueva funcionalidad saliera más rápido y con más coherencia.',
      result: 'Una UI unificada en todos los módulos, una analítica más clara y un piloto de matching con creadores para presentar a inversores y primeros clientes.',
    },
    sections: [
      {
        k: 'Base',
        h: 'El primer sistema de diseño',
        p: [
          'Audité la plataforma, prioricé los puntos de dolor por impacto y creé la primera guía de estilo y el UI kit. Alineé los tokens de diseño con la arquitectura del front-end y resolví deuda de diseño y técnica por el camino.',
        ],
      },
      {
        k: 'Decisión',
        h: 'Una analítica con la que se puede actuar',
        p: [
          'Los usuarios se perdían en scrolls interminables y les costaba segmentar los datos de audiencia para sus informes. Reorganicé las pantallas en módulos con navegación por pestañas y diseñé una herramienta para seleccionar un tramo del gráfico de audiencia, guardarlo y exportarlo.',
        ],
        visual: 'analytics-chart',
        cap: 'Herramienta para seleccionar y guardar un segmento, recreada con datos ilustrativos.',
      },
      {
        k: 'Piloto',
        h: 'Atlas: conectar marcas con creadores',
        p: [
          'Encontrar al streamer adecuado entre millones de creadores en 18 plataformas era un trabajo manual para las marcas. Lideré el branding y el diseño de producto de Atlas, una prueba de concepto para presentar a inversores y primeros clientes.',
          'Un panel lateral de filtros mantenía los resultados a la vista mientras se aplicaban criterios complejos, y unas tarjetas con insights sustituyeron las tablas por datos demográficos y métricas clave de un vistazo.',
        ],
        visual: 'atlas-cards',
        cap: 'Perfiles ilustrativos.',
      },
    ],
    reflection:
      'Ser ágil no significa saltarse el proceso. Invertir pronto en un UI kit aceleró la salida al mercado en lugar de frenarla.',
  },
};

export default c;
