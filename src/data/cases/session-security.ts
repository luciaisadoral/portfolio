import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'session-security',
  order: 3,
  group: 'featured',
  cover: 'session-modal',
  coverMedia: { src: 'banking/session-cover-{lang}.png', alt: 'Online banking with the session timeout modal: 50-second countdown, keep session and log out.', bg: '#ecefea', bleed: true },
  anonymized: true,
  en: {
    short: 'Session security',
    cat: 'Accessibility',
    hook: 'About 4 in 10 warned users stay online, one behaviour across three architectures.',
    title: 'Session timeouts that don’t break the work',
    subtitle: 'An accessible session-timeout warning that works the same across three legacy banking architectures.',
    card: 'Balancing strict security with uninterrupted work: an accessible 60-second warning with controlled extensions, for millions of users.',
    tags: ['Banking', 'Accessibility', 'Security'],
    meta: [
      ['role', 'Senior Product Designer'],
      ['client', 'Tier 1 Bank'],
      ['duration', '6 months'],
      ['team', 'PM, IT Product Owner, developers'],
      ['platform', 'Web app'],
    ],
    summary: {
      problem:
        'Three legacy architectures didn’t share session activity, so customers, including business clients in the middle of a transaction, were logged out without warning. The old behaviour also left accessibility gaps and legal risk.',
      role: 'Senior Product Designer bridging Accessibility, Security and Engineering, from logic mapping to tested UI.',
      decision:
        'One universal warning, 60 seconds before expiry, with a live countdown and up to 10 extensions: secure by default, without breaking long workflows.',
      result: 'About 4 in 10 warned users chose to stay online, avoiding failed transactions every day. Built to WCAG AA and consistent across all three architectures.',
    },
    metrics: [
      { v: '~4 in 10', l: 'warned users chose to stay online' },
      { v: '3', l: 'legacy architectures, one consistent behaviour' },
      { v: 'WCAG AA', l: 'accessible countdown and focus management' },
    ],
    sections: [
      {
        k: 'Context',
        h: 'Logged out mid-transaction, with no warning',
        p: [
          'Three legacy architectures lived side by side and failed to sync activity. A customer could be working in one and be considered inactive by another, then lose the session without notice.',
          'For business customers running 15-minute workflows, that meant lost data and repeated work. For the bank, it meant support tickets, accessibility gaps and legal exposure.',
        ],
      },
      {
        k: 'Goal',
        h: 'Warn every user, in every architecture, before the session ends',
        p: [
          'Design and ship a universal, accessible timeout warning that alerts users 60 seconds before expiry, removes sudden drop-offs and keeps strict security protocols intact.',
        ],
      },
      {
        k: 'Role and collaboration',
        h: 'Translating security rules into a humane interface',
        p: [
          'I worked as the bridge between Accessibility, Security and Engineering: I mapped session triggers across the three architectures, defined accessibility criteria, designed the interaction and validated it with users.',
        ],
        list: [
          'Bi-weekly accessibility audits.',
          'Regular syncs with Security on session protocols.',
          'Think-aloud usability testing with 12+ users.',
        ],
      },
      {
        k: 'Decision 1',
        h: 'A countdown people notice, and can use with any assistive technology',
        p: [
          'Standard alerts were ignored because of banner blindness. I designed a focused modal with a visible 60-second countdown, one primary action to keep the session and a secondary link to log out.',
          'The countdown is announced through a live region, focus moves into the dialog and returns afterwards, and decorative elements are hidden from screen readers.',
          'Two details closed the loop: the page title changes to “Your session will end soon”, so the warning reaches people working in another tab, and if time runs out a clear end state offers one way back in.',
        ],
        media: [{ src: 'banking/session-states-en.png', alt: 'Browser tab titled “Your session will end soon” and the session-ended dialog.' }],
      },
      {
        k: 'Decision 2',
        h: 'Up to 10 extensions: security and continuity, both',
        p: [
          'Security needed short sessions; business users needed to finish long workflows. A capped extension rule let users stay online up to 10 times, keeping sessions bounded without forcing a re-login in the middle of a task.',
        ],
        media: [{ src: 'banking/session-extend-en.png', alt: 'Extension dialog showing 3 of 10 extensions used.' }],
      },
      {
        k: 'Validation',
        h: 'Is 60 seconds enough?',
        p: [
          'In think-aloud sessions with 12+ users, a 60-second window gave people enough time to react without feeling rushed or anxious.',
        ],
      },
      {
        k: 'Impact',
        h: 'Fewer broken transactions, less legal risk',
        stats: [
          { v: '~4 in 10', l: 'warned users actively chose to stay online' },
          { v: 'WCAG AA', l: 'across all three architectures' },
        ],
        p: ['Each “stay online” is a transaction that no longer fails halfway through, and the accessible behaviour closed a compliance gap across the whole web banking product.'],
      },
    ],
    reflection:
      'The data revealed a habitual sign-in behaviour: almost half of the users who didn’t interact with the warning signed back in immediately. Next, I would test a more prominent “Stay online” action to remove that extra friction.',
  },
  es: {
    short: 'Seguridad de sesión',
    cat: 'Accesibilidad',
    hook: 'Cerca de 4 de cada 10 usuarios avisados siguen conectados, un mismo comportamiento en tres arquitecturas.',
    title: 'Cierres de sesión que no interrumpen el trabajo',
    subtitle: 'Un aviso de fin de sesión accesible que funciona igual en tres arquitecturas bancarias legacy.',
    card: 'Seguridad estricta sin cortar el trabajo: un aviso accesible de 60 segundos con extensiones controladas, para millones de usuarios.',
    tags: ['Banca', 'Accesibilidad', 'Seguridad'],
    meta: [
      ['role', 'Senior Product Designer'],
      ['client', 'Banco Tier 1'],
      ['duration', '6 meses'],
      ['team', 'PM, Product Owner de IT, desarrolladores'],
      ['platform', 'Aplicación web'],
    ],
    summary: {
      problem:
        'Tres arquitecturas legacy no compartían la actividad de sesión, así que los clientes, incluidos los de empresa en mitad de una operación, se quedaban sin sesión sin previo aviso. Además, había carencias de accesibilidad y riesgo legal.',
      role: 'Senior Product Designer como puente entre Accesibilidad, Seguridad e Ingeniería, desde el mapeo de la lógica hasta la UI validada.',
      decision:
        'Un aviso universal, 60 segundos antes de que caduque la sesión, con cuenta atrás en vivo y hasta 10 extensiones: seguro por defecto, sin romper los flujos largos.',
      result: 'Cerca de 4 de cada 10 usuarios avisados eligieron seguir conectados, evitando operaciones fallidas cada día. Accesible según WCAG AA y coherente en las tres arquitecturas.',
    },
    metrics: [
      { v: '~4 de 10', l: 'usuarios avisados eligieron seguir conectados' },
      { v: '3', l: 'arquitecturas legacy, un mismo comportamiento' },
      { v: 'WCAG AA', l: 'cuenta atrás y gestión del foco accesibles' },
    ],
    sections: [
      {
        k: 'Contexto',
        h: 'Fuera de la sesión en mitad de una operación, sin aviso',
        p: [
          'Tres arquitecturas legacy convivían sin sincronizar la actividad. Un cliente podía estar trabajando en una y que otra lo considerara inactivo, y perder la sesión sin aviso.',
          'Para los clientes de empresa, con flujos de 15 minutos, eso significaba datos perdidos y trabajo repetido. Para el banco, incidencias de soporte, carencias de accesibilidad y exposición legal.',
        ],
      },
      {
        k: 'Objetivo',
        h: 'Avisar a todos los usuarios, en todas las arquitecturas, antes de que acabe la sesión',
        p: [
          'Diseñar y lanzar un aviso de fin de sesión universal y accesible que alerte 60 segundos antes, elimine los abandonos repentinos y mantenga intactos los protocolos de seguridad.',
        ],
      },
      {
        k: 'Rol y colaboración',
        h: 'Traducir reglas de seguridad a una interfaz humana',
        p: [
          'Hice de puente entre Accesibilidad, Seguridad e Ingeniería: mapeé los disparadores de sesión en las tres arquitecturas, definí los criterios de accesibilidad, diseñé la interacción y la validé con usuarios.',
        ],
        list: [
          'Auditorías de accesibilidad quincenales.',
          'Sincronizaciones periódicas con Seguridad sobre los protocolos de sesión.',
          'Test de usabilidad think-aloud con más de 12 usuarios.',
        ],
      },
      {
        k: 'Decisión 1',
        h: 'Una cuenta atrás que se ve y se puede usar con cualquier tecnología de apoyo',
        p: [
          'Las alertas estándar se ignoraban por ceguera a los banners. Diseñé un modal centrado con una cuenta atrás visible de 60 segundos, una acción principal para mantener la sesión y un enlace secundario para cerrarla.',
          'La cuenta atrás se anuncia mediante una región live, el foco entra en el diálogo y vuelve después, y los elementos decorativos quedan ocultos para los lectores de pantalla.',
          'Dos detalles cerraron el círculo: el título de la página cambia a «Tu sesión se cerrará pronto», para que el aviso llegue aunque estés en otra pestaña, y si se acaba el tiempo, un estado final claro ofrece una sola vía para volver a entrar.',
        ],
        media: [{ src: 'banking/session-states-es.png', alt: 'Pestaña del navegador titulada «Tu sesión se cerrará pronto» y el diálogo de sesión cerrada.' }],
      },
      {
        k: 'Decisión 2',
        h: 'Hasta 10 extensiones: seguridad y continuidad a la vez',
        p: [
          'Seguridad necesitaba sesiones cortas; los usuarios de empresa necesitaban terminar flujos largos. Una regla de extensión limitada permitió seguir conectado hasta 10 veces: sesiones acotadas sin obligar a volver a entrar en mitad de una tarea.',
        ],
        media: [{ src: 'banking/session-extend-es.png', alt: 'Diálogo de ampliación con 3 de 10 ampliaciones usadas.' }],
      },
      {
        k: 'Validación',
        h: '¿Bastan 60 segundos?',
        p: [
          'En las sesiones think-aloud con más de 12 usuarios, una ventana de 60 segundos dio tiempo suficiente para reaccionar sin sensación de prisa ni ansiedad.',
        ],
      },
      {
        k: 'Impacto',
        h: 'Menos operaciones rotas, menos riesgo legal',
        stats: [
          { v: '~4 de 10', l: 'usuarios avisados eligieron seguir conectados' },
          { v: 'WCAG AA', l: 'en las tres arquitecturas' },
        ],
        p: ['Cada “seguir conectado” es una operación que ya no falla a mitad de camino, y el comportamiento accesible cerró una brecha de cumplimiento en toda la banca online.'],
      },
    ],
    reflection:
      'Los datos mostraron un hábito de volver a entrar: casi la mitad de los usuarios que no interactuaron con el aviso volvió a iniciar sesión de inmediato. Como siguiente paso, probaría un botón de “Seguir conectado” más visible para eliminar esa fricción.',
  },
};

export default c;
