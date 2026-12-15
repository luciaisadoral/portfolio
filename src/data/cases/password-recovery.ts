import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'password-recovery',
  order: 3,
  group: 'featured',
  cover: 'recovery-errors',
  anonymized: true,
  en: {
    short: 'Password recovery',
    cat: 'Conversion',
    title: 'Password recovery in 3 steps instead of 9',
    subtitle: 'From a 9-step legacy flow to 3 steps, raising online recovery success by more than 25%.',
    card: 'A data-driven redesign of a high-friction flow that pushed customers to the call centre and the branch.',
    tags: ['Banking', 'Security', 'Conversion'],
    meta: [
      ['role', 'Senior Product Designer'],
      ['client', 'Tier 1 Bank'],
      ['duration', '3 months'],
      ['team', 'PM, developers, customer support'],
      ['platform', 'Web app and mobile'],
    ],
    summary: {
      problem:
        'Nearly half of the customers who tried to recover their password online failed and ended up calling the contact centre or visiting a branch.',
      role: 'Senior Product Designer leading the optimization end-to-end, from funnel analysis and call-centre shadowing to a prioritized roadmap and QA.',
      decision: 'Cut the happy path from 9 steps to 3 and replace generic errors with messages that tell people exactly what to do next.',
      result: 'Online recovery success rose by more than 25% within three months, meeting the goal and lowering the cost-to-serve.',
    },
    metrics: [
      { v: '+25%', l: 'online recovery success, goal met in 3 months' },
      { v: '9 → 3', l: 'steps in the recovery flow' },
      { v: '~½', l: 'of customers failed before the redesign' },
    ],
    sections: [
      {
        k: 'Context',
        h: 'A security flow that sent people to the phone',
        p: [
          'An audit showed that nearly half of the customers failed to recover their password online. Every failure became a call to the contact centre or a visit to a branch: a heavy operational cost for a task customers should solve alone in a minute.',
        ],
      },
      {
        k: 'Goal',
        h: 'At least +25% online recovery success in three months',
        p: ['Fewer calls and branch visits were the business outcome; the design outcome was a flow customers could finish on their own.'],
      },
      {
        k: 'Approach',
        h: 'From assumptions to evidence',
        steps: [
          { t: 'Funnel analysis', d: 'Mapped drop-offs to find the exact steps where the legacy flow failed.' },
          { t: 'Contact-centre shadowing', d: 'Listened to support calls to understand the why behind the numbers.' },
          { t: 'Interviews', d: 'Validated the pain points with customers before designing.' },
          { t: 'Prioritized roadmap', d: 'Fixed the biggest friction points first and shipped iteratively.' },
        ],
      },
      {
        k: 'Decision 1',
        h: 'Contextual feedback instead of generic errors',
        p: [
          'Vague error codes left people in loops. I replaced them with specific, human messages that explain what went wrong and how to fix it.',
        ],
        visual: 'recovery-errors',
      },
      {
        k: 'Decision 2',
        h: 'A shorter path that fits what people have at hand',
        p: [
          'The legacy path was long and asked for information customers didn’t have with them. I removed redundant steps and added alternative recovery methods that fit the customer’s context.',
        ],
        visual: 'recovery-steps',
      },
      {
        k: 'Impact',
        h: 'Goal met, and a lower cost-to-serve',
        stats: [
          { v: '+25%', l: 'online recovery success' },
          { v: '9 → 3', l: 'steps' },
        ],
        p: ['The clearer the flow became, the fewer support tickets it generated.'],
      },
    ],
    reflection:
      'The best experience is often not a new feature but the removal of the barriers that stop people from finishing the simplest tasks. Listening to real calls turned a conversion number into problems we could actually design for.',
  },
  es: {
    short: 'Recuperación de contraseña',
    cat: 'Conversión',
    title: 'Recuperar la contraseña en 3 pasos en lugar de 9',
    subtitle: 'De un flujo legacy de 9 pasos a 3, con un aumento de más del 25% en la recuperación online.',
    card: 'Un rediseño basado en datos de un flujo con mucha fricción que empujaba al cliente al call center y a la oficina.',
    tags: ['Banca', 'Seguridad', 'Conversión'],
    meta: [
      ['role', 'Senior Product Designer'],
      ['client', 'Banco Tier 1'],
      ['duration', '3 meses'],
      ['team', 'PM, desarrolladores, atención al cliente'],
      ['platform', 'Web y app móvil'],
    ],
    summary: {
      problem:
        'Casi la mitad de los clientes que intentaba recuperar su contraseña online no lo conseguía y acababa llamando al call center o yendo a una oficina.',
      role: 'Senior Product Designer al frente de la optimización, desde el análisis del embudo y el shadowing en el call center hasta el roadmap priorizado y el QA.',
      decision: 'Reducir el camino principal de 9 pasos a 3 y sustituir los errores genéricos por mensajes que dicen exactamente qué hacer.',
      result: 'La recuperación online mejoró más de un 25% en tres meses, cumpliendo el objetivo y reduciendo el coste de atención.',
    },
    metrics: [
      { v: '+25%', l: 'éxito en la recuperación online, objetivo cumplido en 3 meses' },
      { v: '9 → 3', l: 'pasos en el flujo de recuperación' },
      { v: '~½', l: 'de los clientes fallaba antes del rediseño' },
    ],
    sections: [
      {
        k: 'Contexto',
        h: 'Un flujo de seguridad que acababa en una llamada',
        p: [
          'Una auditoría mostró que casi la mitad de los clientes no conseguía recuperar su contraseña online. Cada fallo se convertía en una llamada al call center o en una visita a la oficina: un coste operativo alto para una gestión que el cliente debería resolver solo en un minuto.',
        ],
      },
      {
        k: 'Objetivo',
        h: 'Al menos un +25% de éxito en la recuperación online en tres meses',
        p: ['Menos llamadas y visitas a oficina era el resultado de negocio; el resultado de diseño era un flujo que el cliente pudiera completar por sí mismo.'],
      },
      {
        k: 'Enfoque',
        h: 'De las suposiciones a la evidencia',
        steps: [
          { t: 'Análisis del embudo', d: 'Mapeé los abandonos para encontrar los pasos exactos en los que fallaba el flujo legacy.' },
          { t: 'Shadowing en el call center', d: 'Escuché llamadas de soporte para entender el porqué detrás de los números.' },
          { t: 'Entrevistas', d: 'Validé los puntos de dolor con clientes antes de diseñar.' },
          { t: 'Roadmap priorizado', d: 'Resolví primero los puntos de mayor fricción y lancé de forma iterativa.' },
        ],
      },
      {
        k: 'Decisión 1',
        h: 'Mensajes contextuales en lugar de errores genéricos',
        p: [
          'Los códigos de error vagos dejaban al cliente dando vueltas. Los sustituí por mensajes concretos y humanos que explican qué ha fallado y cómo solucionarlo.',
        ],
        visual: 'recovery-errors',
      },
      {
        k: 'Decisión 2',
        h: 'Un camino más corto, adaptado a lo que el cliente tiene a mano',
        p: [
          'El camino anterior era largo y pedía datos que el cliente no tenía a mano. Eliminé pasos redundantes y añadí métodos alternativos de recuperación adaptados al contexto de cada cliente.',
        ],
        visual: 'recovery-steps',
      },
      {
        k: 'Impacto',
        h: 'Objetivo cumplido y menor coste de atención',
        stats: [
          { v: '+25%', l: 'éxito en la recuperación online' },
          { v: '9 → 3', l: 'pasos' },
        ],
        p: ['Cuanto más claro se volvía el flujo, menos incidencias de soporte generaba.'],
      },
    ],
    reflection:
      'Muchas veces la mejor experiencia no es una funcionalidad nueva, sino quitar las barreras que impiden completar las tareas más sencillas. Escuchar llamadas reales convirtió un dato de conversión en problemas concretos que podíamos diseñar.',
  },
};

export default c;
