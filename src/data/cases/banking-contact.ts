import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'banking-contact',
  order: 1,
  group: 'featured',
  cover: 'contact-before-after',
  coverMedia: { src: 'banking/contact-cover-{lang}.png', alt: 'Three screens of the contact experience: manager hub, a conversation with a voice note and appointment booking.', bleed: true },
  anonymized: true,
  en: {
    short: 'Contact experience',
    cat: 'Service design',
    title: 'Redesigning the contact experience for banking',
    subtitle: 'One contact entry point across app and branch, cutting appointment booking from 9+ clicks to 4.',
    card: 'A single, mobile-first contact experience that routes customers by task complexity, from messages to branch visits.',
    tags: ['Banking', 'Omnichannel', 'Service design', 'AI'],
    meta: [
      ['role', 'Senior Product Designer'],
      ['client', 'Tier 1 Bank'],
      ['year', '2025'],
      ['platform', 'Mobile app and branch (kiosk, ticket, queue screen)'],
      ['status', 'Rolling out in production'],
    ],
    summary: {
      problem:
        'Contact was one of the most visited areas of the app, yet more than a quarter of conversations went unanswered for a week and one in four appointment bookings was abandoned.',
      role: 'Senior Product Designer leading end-to-end design across app and branch, partnering with Research, Data, Content, UI and Accessibility teams and four directors.',
      decision:
        'A single contact entry point that routes customers by task complexity: messages for simple tasks, appointments for complex ones, and AI-assisted triage as the next phase.',
      result: 'Booking an appointment went from 9+ clicks to 4. The new experience is rolling out in production.',
    },
    metrics: [
      { v: '9+ → 4', l: 'clicks to book an appointment' },
      { v: '1', l: 'entry point for messages, calls and appointments' },
      { v: '3', l: 'branch touchpoints redesigned: kiosk, ticket and queue screen' },
    ],
    sections: [
      {
        k: 'The journey today',
        h: 'One operational question, four channels and a customer who doesn’t come back',
        p: [
          'Ana needs a certificate of account ownership. It’s a two-minute task, but she can’t find it in the app, so she writes to her manager. A day later there is no reply. On day two she calls the contact centre and explains everything again. If they solve it there, her NPS survives. If not, she tries to book an appointment, gives up after more than nine clicks and no slots, and goes to the branch, where she waits up to 40 minutes. The certificate arrives, but her NPS doesn’t recover.',
          'Others skip all of this and go straight to the branch. Either way, questions that should be solved digitally end up crowding the branches.',
        ],
        media: [{ src: 'banking/contact-journey-en.png', alt: 'Journey map of an operational question: day 0 message to the manager, day 1 no reply, day 2 contact centre and failed booking, day 3 branch with up to 40 minutes of waiting. An NPS line falls at every step. Six numbered pain points are linked to design decisions A to F, and a bottom lane shows the redesigned journey solved in minutes by AI triage.', caption: 'Current journey, pain points and the decision that answers each one.', scroll: true }],
      },
      {
        k: 'Why it matters',
        h: 'What the customer needs, and what the business needs',
        p: ['Job to be done: when I have an operational problem, I want to solve it from the app right away, so I don’t have to wait for a reply or go to the branch.'],
        cards: [
          { t: 'Lower cost-to-serve', d: 'Every hop to the phone or the branch costs more than solving it in the app.' },
          { t: 'Free up managers', d: 'Simple operational messages take time away from advice and sales.' },
          { t: 'Branch capacity', d: 'Digital tasks in the queue push out the visits that need a person.' },
          { t: 'Protect NPS', d: 'Waiting more than 3 days and switching channels are what make it fall.' },
        ],
        stats: [
          { v: '>1 in 10', l: 'app users visit Contact every month' },
          { v: '>½', l: 'of queries are repetitive and operational' },
          { v: '>¼', l: 'of conversations unanswered after a week' },
          { v: '1 in 4', l: 'appointment bookings abandoned' },
        ],
      },
      {
        k: 'The approach',
        h: 'Help customers self-serve without losing the human relationship',
        p: ['The goal was a clear contact experience that speeds up resolution and takes simple work off relationship managers. Six principles guided every decision.'],
        cards: [
          { t: 'Clarity first', d: 'Centralize contact options in a clear, transparent layout.' },
          { t: 'Simplify to accelerate', d: 'Shorten the appointment flow to improve completion and availability.' },
          { t: 'Empower self-service', d: 'Use FAQs and AI to resolve operational queries.' },
          { t: 'Add value to communication', d: 'Documents, voice notes and direct links inside conversations.' },
          { t: 'Mobile first', d: 'Consistent patterns for retail and business customers on every device.' },
          { t: 'Bridge digital and physical', d: 'Digital flows that ease the workload in branches.' },
        ],
      },
      {
        k: 'Decision A · pain points 1 and 3',
        h: 'Everything in one place, next action first',
        p: [
          'Customers didn’t know which channel to use, so they jumped between them. I centralized messages, calls and appointments in one section, with recent conversations and upcoming appointments in the first scroll and self-service always visible.',
        ],
        media: [{ src: 'banking/contact-before-after-en.png', alt: 'Before: scattered contact options with no hierarchy. After: one entry point with the next action first.', caption: 'Before and after, simplified and anonymized.' }, { src: 'banking/contact-hub-en.png', alt: 'Contact hub: manager, quick actions, notifications, conversations, other options and help.', caption: 'Contact hub: quick actions, the next appointment and ongoing conversations in one place.' }],
      },
      {
        k: 'Decision B · pain point 2',
        h: 'Messages that solve, not just collect',
        p: [
          'Simple tasks were stuck in slow chats. A topic selector suggests FAQs before the message is sent, deep links take customers straight to the task, and conversations support documents and voice notes, with a documents section in each chat.',
        ],
        media: [{ src: 'banking/contact-messages-en.png', alt: 'Topic selector with FAQ suggestion, new conversation with attachment, chat with a voice note, and voice recording.', scroll: true, caption: 'Topic first, FAQ suggestion, attachments and voice notes.' }],
      },
      {
        k: 'Decision C · pain point 4',
        h: 'Appointments in 4 clicks',
        p: [
          'The old flow took 9+ clicks and lost one in four customers. The new flow lets customers book with their own manager or any available one, choose phone, video or branch, and get confirmations and reminders.',
        ],
        media: [{ src: 'banking/contact-appointments-en.png', alt: 'Appointment type, time slots with your manager, slots with any manager, and confirmation.', scroll: true, caption: 'Type, manager and time, confirmation. Dots mark slots with your own manager.' }],
      },
      {
        k: 'Decision D · pain point 5',
        h: 'Fewer queues for customers who arrive without an appointment',
        p: [
          'I designed the in-branch flow: a kiosk with keyword highlights and accessible input, two ticket types (appointment and walk-in) and a queue screen, all in three languages.',
        ],
        media: [{ src: 'banking/contact-branch-en.png', alt: 'Branch kiosk, appointment ticket and queue screen.', caption: 'Kiosk, ticket and queue screen, in three languages.' }],
      },
      {
        k: 'Decision E · pain point 6',
        h: 'After the appointment, a quick rating',
        p: ['Upcoming and past appointments live in one list, and every past appointment can be rated in three short questions: were your doubts solved, was it on time, and how was the service. One honest option matters most: “the manager didn’t show up”.'],
        media: [{ src: 'banking/contact-after-en.png', alt: 'Appointments list with next and past appointments, and the rating form.', caption: 'Appointment history and rating.' }],
      },
      {
        k: 'Decision F · next phase · pain point 1',
        h: 'AI triage that keeps people in control',
        p: [
          'With most queries being operational, the next phase adds an assistant that reads the message before it reaches a manager and answers in one of five ways: an emergency path to block the card or call straight away, self-service actions that solve the request, related FAQs, a request for more detail when the message is too vague, and a warning when documents are mentioned but not attached.',
          'The customer can always start the conversation anyway, and if they leave, the message is kept for the rest of the session.',
        ],
        media: [{ src: 'banking/contact-ai-en.png', alt: 'Five “Before you continue” screens: emergency, operational, FAQs only, not enough information and missing attachment.', caption: 'Five outcomes of the AI triage, always with a way to reach a person.', scroll: true }],
        cards: [
          { t: 'High confidence only', d: 'The assistant proposes an answer only when it is confident.' },
          { t: 'Always optional', d: 'Customers can always reach their relationship manager instead.' },
          { t: 'Immediate escalation', d: 'Urgent cases go to a person straight away.' },
        ],
      },
      {
        k: 'From decision to KPI',
        h: 'How each decision feeds the metrics the business tracks',
        table: {
          head: ['Decision', 'Pain point', 'KPI it moves', 'Business goal'],
          rows: [
            ['A · Everything in one place', '1, 3', 'Channel hops per query; questions solved inside Contact', 'NPS'],
            ['B · Complete messages', '2', 'Manager reply time (SLA); first-contact resolution', 'Free up managers'],
            ['C · 4 clicks, any manager', '4', 'Booking completion; clicks from 9+ to 4; available slots', 'Commercial capacity'],
            ['D · Kiosk, ticket and queue', '5', 'Branch waiting time; appointments versus walk-ins', 'Branch capacity'],
            ['E · Rating', '6', 'Satisfaction and punctuality per appointment', 'NPS'],
            ['F · AI triage', '1', 'Share solved through self-service; operational messages to managers', 'Lower cost-to-serve'],
          ],
        },
      },
      {
        k: 'Impact',
        h: 'Shipping, and measuring what matters',
        p: ['The new experience is rolling out in production, with appointment booking already down from 9+ clicks to 4. Success is tracked on three fronts.'],
        cards: [
          { t: 'Customers', d: 'Task completion, first-contact resolution and satisfaction.' },
          { t: 'Operations', d: 'Fewer simple messages to managers, less channel hopping and lower cost per interaction.' },
          { t: 'Future readiness', d: 'Share of queries solved through self-service.' },
        ],
      },
      {
        k: 'How I got there',
        h: 'Discovery: five lenses on one problem',
        visual: 'discovery-flow',
        cards: [
          { t: 'Desk research', d: 'Customers choose a channel based on task complexity and struggle to find the right contact option.' },
          { t: 'Benchmark', d: '10 direct and 5 indirect competitors from financial services, telco and hospitality. Most banks offer about three contact options, often hidden one level deep.' },
          { t: 'As-is audit', d: 'Outdated design, no way to send deep links, and booking flows so long that customers dropped off.' },
          { t: 'Analytics', d: 'Funnel and behavioral analysis to find where customers converted and where they abandoned.' },
          { t: 'Branch shadowing', d: 'Customers act instinctively, don’t read, and still look for reassurance from staff. Long queues raised frustration.' },
        ],
      },
      {
        k: 'Constraints',
        h: 'Designing around legacy systems and regulation',
        list: [
          'Legacy systems with no support for deep links.',
          'Gaps in data collection across channels.',
          'Strict regulatory and accessibility requirements.',
          'One solution for retail and business customers, in the app and in the branch.',
        ],
      },
      {
        k: 'Role and collaboration',
        h: 'Leading design end-to-end across four directors and five teams',
        p: [
          'I led design end-to-end: research, strategy, UX flows, wireframes, prototyping, usability testing, UI iteration, accessibility, service design, handoff and QA.',
          'I worked with a PM, backend and frontend leads and a Lead Product Designer, and aligned the Experience Design, Business Digital, Customer Experience and Branch Experience directors through early requirement sessions and weekly checkpoints.',
        ],
      },
      {
        k: 'Process',
        h: 'Iterating from low fidelity to a developer-ready spec',
        steps: [
          { t: 'Flows and low fidelity', d: 'Content strategy from the first wireframes.' },
          { t: 'Usability testing', d: 'Qualitative and quantitative tests on each iteration.' },
          { t: 'High fidelity', d: 'Accessible components, built on the design system.' },
          { t: 'Unmoderated think-aloud', d: 'A final round of remote testing before handoff.' },
          { t: 'Handoff and QA', d: 'Behaviours, states and logic for every message type, specified in Figma.' },
        ],
      },
    ],
    reflection:
      'Data is the beginning, not the end. Analytics told us where customers dropped off; shadowing in branches told us why: they needed human reassurance. Designing the bridge between digital and physical was the most complex and rewarding part of the project.',
  },
  es: {
    short: 'Experiencia de contacto',
    cat: 'Diseño de servicio',
    title: 'Rediseño de la experiencia de contacto bancaria',
    subtitle: 'Un único punto de contacto entre app y oficina que redujo la reserva de citas de más de 9 clics a 4.',
    card: 'Una experiencia de contacto única y mobile-first que dirige a cada cliente según la complejidad de su gestión, del mensaje a la visita a oficina.',
    tags: ['Banca', 'Omnicanal', 'Diseño de servicio', 'IA'],
    meta: [
      ['role', 'Senior Product Designer'],
      ['client', 'Banco Tier 1'],
      ['year', '2025'],
      ['platform', 'App móvil y oficina (quiosco, ticket, pantalla de turnos)'],
      ['status', 'En despliegue en producción'],
    ],
    summary: {
      problem:
        'Contacto era una de las secciones más visitadas de la app, pero más de una cuarta parte de las conversaciones seguía sin respuesta tras una semana y una de cada cuatro reservas de cita se abandonaba.',
      role: 'Senior Product Designer al frente del diseño de principio a fin, en app y oficina, junto a los equipos de Research, Datos, Contenido, UI y Accesibilidad y cuatro directores.',
      decision:
        'Un único punto de contacto que dirige al cliente según la complejidad de la gestión: mensajes para lo sencillo, citas para lo complejo y triaje asistido por IA como siguiente fase.',
      result: 'Reservar una cita pasó de más de 9 clics a 4. La nueva experiencia está en despliegue en producción.',
    },
    metrics: [
      { v: '9+ → 4', l: 'clics para reservar una cita' },
      { v: '1', l: 'punto de entrada para mensajes, llamadas y citas' },
      { v: '3', l: 'puntos de contacto rediseñados en oficina: quiosco, ticket y pantalla de turnos' },
    ],
    sections: [
      {
        k: 'El journey de hoy',
        h: 'Una consulta operativa, cuatro canales y un cliente que no vuelve',
        p: [
          'Ana necesita el certificado de titularidad de su cuenta. Es un trámite de dos minutos, pero no lo encuentra en la app y escribe a su gestor. Al día siguiente no hay respuesta. El segundo día llama al contact center y vuelve a explicarlo todo. Si ahí se lo resuelven, su NPS se salva. Si no, intenta pedir cita, lo deja tras más de nueve clics y sin huecos, y va a la oficina, donde espera hasta 40 minutos. El certificado llega, pero su NPS ya no se recupera.',
          'Otros se saltan todo esto y van directamente a la oficina. En cualquier caso, consultas que deberían resolverse en digital acaban saturando las oficinas.',
        ],
        media: [{ src: 'banking/contact-journey-es.png', alt: 'Mapa del journey de una consulta operativa: día 0 mensaje al gestor, día 1 sin respuesta, día 2 contact center y cita fallida, día 3 oficina con hasta 40 minutos de espera. Una línea de NPS cae en cada paso. Seis puntos de dolor numerados enlazan con las decisiones de diseño A a F, y una franja inferior muestra el journey rediseñado, resuelto en minutos con el triaje con IA.', caption: 'Journey actual, puntos de dolor y la decisión que responde a cada uno.', scroll: true }],
      },
      {
        k: 'Por qué importa',
        h: 'Lo que necesita el cliente y lo que necesita el negocio',
        p: ['Job to be done: cuando tengo un problema operativo, quiero resolverlo desde la app en el momento, para no tener que esperar una respuesta ni ir a la oficina.'],
        cards: [
          { t: 'Menor coste de atención', d: 'Cada salto al teléfono o a la oficina cuesta más que resolverlo en la app.' },
          { t: 'Liberar a los gestores', d: 'Los mensajes operativos sencillos les quitan tiempo de asesoramiento y venta.' },
          { t: 'Capacidad de las oficinas', d: 'Los trámites digitales en la cola desplazan las visitas que sí necesitan a una persona.' },
          { t: 'Proteger el NPS', d: 'Esperar más de 3 días y cambiar de canal es lo que lo hace caer.' },
        ],
        stats: [
          { v: '>1 de 10', l: 'usuarios de la app visitan Contacto cada mes' },
          { v: '>½', l: 'de las consultas son repetitivas y operativas' },
          { v: '>¼', l: 'de las conversaciones seguían sin respuesta tras una semana' },
          { v: '1 de 4', l: 'reservas de cita abandonadas' },
        ],
      },
      {
        k: 'El enfoque',
        h: 'Que el cliente resuelva por sí mismo sin perder la relación humana',
        p: ['El objetivo: una experiencia de contacto clara que acelere la resolución y quite a los gestores el trabajo sencillo. Seis principios guiaron cada decisión.'],
        cards: [
          { t: 'Claridad ante todo', d: 'Centralizar las opciones de contacto en una estructura clara y transparente.' },
          { t: 'Simplificar para acelerar', d: 'Acortar el flujo de citas para mejorar la finalización y la disponibilidad.' },
          { t: 'Impulsar la autogestión', d: 'Usar FAQs e IA para resolver las consultas operativas.' },
          { t: 'Aportar valor a la conversación', d: 'Documentos, notas de voz y enlaces directos dentro de cada conversación.' },
          { t: 'Mobile first', d: 'Patrones coherentes para particulares y empresas en cualquier dispositivo.' },
          { t: 'Unir lo digital y lo físico', d: 'Flujos digitales que alivian la carga de trabajo en oficina.' },
        ],
      },
      {
        k: 'Decisión A · dolores 1 y 3',
        h: 'Todo en un mismo lugar, con la siguiente acción primero',
        p: [
          'El cliente no sabía qué canal usar y saltaba de uno a otro. Centralicé mensajes, llamadas y citas en una sola sección, con las conversaciones recientes y la próxima cita en el primer scroll y la autogestión siempre visible.',
        ],
        media: [{ src: 'banking/contact-before-after-es.png', alt: 'Antes: opciones de contacto dispersas y sin jerarquía. Después: un único punto de entrada con la siguiente acción primero.', caption: 'Antes y después, simplificado y anonimizado.' }, { src: 'banking/contact-hub-es.png', alt: 'Hub de contacto: gestora, acciones rápidas, notificaciones, conversaciones, otras opciones y ayuda.', caption: 'Hub de contacto: acciones rápidas, la próxima cita y las conversaciones abiertas en un mismo lugar.' }],
      },
      {
        k: 'Decisión B · dolor 2',
        h: 'Mensajes que resuelven, no que solo recogen',
        p: [
          'Las gestiones sencillas se atascaban en chats lentos. Un selector de tema sugiere FAQs antes de enviar el mensaje, los deep links llevan directamente a la gestión y las conversaciones admiten documentos y notas de voz, con una sección de documentos en cada chat.',
        ],
        media: [{ src: 'banking/contact-messages-es.png', alt: 'Selector de tema con sugerencia de FAQ, nueva conversación con adjunto, chat con nota de voz y grabación de voz.', scroll: true, caption: 'Primero el tema, sugerencia de FAQ, adjuntos y notas de voz.' }],
      },
      {
        k: 'Decisión C · dolor 4',
        h: 'Citas en 4 clics',
        p: [
          'El flujo anterior necesitaba más de 9 clics y perdía a uno de cada cuatro clientes. El nuevo permite reservar con tu gestor o con cualquiera disponible, elegir teléfono, vídeo u oficina, y recibir confirmación y recordatorios.',
        ],
        media: [{ src: 'banking/contact-appointments-es.png', alt: 'Tipo de cita, horarios con tu gestora, horarios con cualquier gestor y confirmación.', scroll: true, caption: 'Tipo, gestor y hora, confirmación. Los puntos marcan los huecos con tu propia gestora.' }],
      },
      {
        k: 'Decisión D · dolor 5',
        h: 'Menos colas para quien llega sin cita',
        p: [
          'Diseñé el flujo en oficina: un quiosco con palabras clave destacadas y entrada accesible, dos tipos de ticket (cita y sin cita) y una pantalla de turnos, todo en tres idiomas.',
        ],
        media: [{ src: 'banking/contact-branch-es.png', alt: 'Quiosco de oficina, ticket de cita y pantalla de turnos.', caption: 'Quiosco, ticket y pantalla de turnos, en tres idiomas.' }],
      },
      {
        k: 'Decisión E · dolor 6',
        h: 'Después de la cita, una valoración rápida',
        p: ['Las citas próximas y pasadas están en una sola lista, y cada cita pasada se puede valorar con tres preguntas cortas: si se resolvieron las dudas, si fue puntual y cómo fue la atención. Una opción honesta es clave: «el gestor no se presentó».'],
        media: [{ src: 'banking/contact-after-es.png', alt: 'Lista de citas con la próxima y las anteriores, y el formulario de valoración.', caption: 'Historial de citas y valoración.' }],
      },
      {
        k: 'Decisión F · siguiente fase · dolor 1',
        h: 'Triaje con IA que deja el control a la persona',
        p: [
          'Como la mayoría de las consultas son operativas, la siguiente fase incorpora un asistente que lee el mensaje antes de que llegue al gestor y responde de una de cinco formas: una vía de emergencia para anular la tarjeta o llamar al momento, operativas que resuelven la petición, FAQs relacionadas, una petición de más detalle cuando el mensaje es demasiado vago y un aviso cuando se mencionan documentos que no se han adjuntado.',
          'El cliente siempre puede iniciar la conversación igualmente y, si se va, el mensaje se guarda durante la sesión.',
        ],
        media: [{ src: 'banking/contact-ai-es.png', alt: 'Cinco pantallas «Antes de continuar»: emergencia, operativa, solo FAQs, falta información y falta el adjunto.', caption: 'Cinco respuestas del triaje con IA, siempre con una vía para llegar a una persona.', scroll: true }],
        cards: [
          { t: 'Solo con alta confianza', d: 'El asistente propone una respuesta solo cuando tiene suficiente confianza.' },
          { t: 'Siempre opcional', d: 'El cliente puede ir directamente a su gestor cuando quiera.' },
          { t: 'Escalado inmediato', d: 'Los casos urgentes pasan a una persona al momento.' },
        ],
      },
      {
        k: 'De la decisión al KPI',
        h: 'Cómo cada decisión alimenta las métricas que sigue el negocio',
        table: {
          head: ['Decisión', 'Dolor', 'KPI que mueve', 'Objetivo de negocio'],
          rows: [
            ['A · Todo en un lugar', '1, 3', 'Saltos de canal por consulta; consultas resueltas dentro de Contacto', 'NPS'],
            ['B · Mensajes completos', '2', 'Tiempo de respuesta del gestor (SLA); resolución en el primer contacto', 'Liberar a los gestores'],
            ['C · 4 clics, cualquier gestor', '4', 'Reservas completadas; clics de 9+ a 4; huecos disponibles', 'Capacidad comercial'],
            ['D · Quiosco, ticket y turnos', '5', 'Tiempo de espera en oficina; citas frente a visitas sin cita', 'Capacidad de las oficinas'],
            ['E · Valoración', '6', 'Satisfacción y puntualidad por cita', 'NPS'],
            ['F · Triaje con IA', '1', 'Consultas resueltas por autoservicio; mensajes operativos a gestores', 'Menor coste de atención'],
          ],
        },
      },
      {
        k: 'Impacto',
        h: 'En producción, midiendo lo que importa',
        p: ['La nueva experiencia está en despliegue en producción y reservar una cita ya pasó de más de 9 clics a 4. El éxito se mide en tres frentes.'],
        cards: [
          { t: 'Clientes', d: 'Finalización de tareas, resolución en el primer contacto y satisfacción.' },
          { t: 'Operación', d: 'Menos mensajes sencillos a los gestores, menos saltos entre canales y menor coste por interacción.' },
          { t: 'Preparación para el futuro', d: 'Porcentaje de consultas resueltas por autogestión.' },
        ],
      },
      {
        k: 'Cómo llegué ahí',
        h: 'Discovery: cinco miradas sobre un mismo problema',
        visual: 'discovery-flow',
        cards: [
          { t: 'Desk research', d: 'El cliente elige canal según la complejidad de la gestión y le cuesta encontrar la opción de contacto adecuada.' },
          { t: 'Benchmark', d: '10 competidores directos y 5 indirectos de servicios financieros, telco y hostelería. La mayoría de bancos ofrece unas tres opciones de contacto, a menudo en un segundo nivel.' },
          { t: 'Análisis as-is', d: 'Diseño desactualizado, sin posibilidad de enviar deep links y flujos de reserva tan largos que el cliente abandonaba.' },
          { t: 'Analítica', d: 'Análisis de embudo y comportamiento para ver dónde convertía el cliente y dónde abandonaba.' },
          { t: 'Shadowing en oficina', d: 'El cliente actúa por instinto, no lee y sigue buscando la tranquilidad que da el personal. Las colas largas disparaban la frustración.' },
        ],
      },
      {
        k: 'Restricciones',
        h: 'Diseñar alrededor de sistemas legacy y regulación',
        list: [
          'Sistemas legacy sin soporte para deep links.',
          'Carencias en la recogida de datos entre canales.',
          'Requisitos regulatorios y de accesibilidad estrictos.',
          'Una sola solución para particulares y empresas, en la app y en la oficina.',
        ],
      },
      {
        k: 'Rol y colaboración',
        h: 'Diseño de principio a fin con cuatro directores y cinco equipos',
        p: [
          'Lideré el diseño de principio a fin: research, estrategia, flujos, wireframes, prototipado, test de usabilidad, iteración de UI, accesibilidad, diseño de servicio, handoff y QA.',
          'Trabajé con un PM, los leads de backend y frontend y un Lead Product Designer, y alineé a los directores de Experience Design, Negocio Digital, Experiencia de Cliente y Experiencia en Oficina mediante sesiones iniciales de requisitos y seguimientos semanales.',
        ],
      },
      {
        k: 'Proceso',
        h: 'Iterar desde baja fidelidad hasta un spec listo para desarrollo',
        steps: [
          { t: 'Flujos y baja fidelidad', d: 'Estrategia de contenido desde los primeros wireframes.' },
          { t: 'Test de usabilidad', d: 'Pruebas cualitativas y cuantitativas en cada iteración.' },
          { t: 'Alta fidelidad', d: 'Componentes accesibles, sobre el sistema de diseño.' },
          { t: 'Think-aloud no moderado', d: 'Una última ronda de test en remoto antes del handoff.' },
          { t: 'Handoff y QA', d: 'Comportamientos, estados y lógica de cada tipo de mensaje, especificados en Figma.' },
        ],
      },
    ],
    reflection:
      'Los datos son el principio, no el final. La analítica nos dijo dónde abandonaban los clientes; el shadowing en oficina nos dijo por qué: necesitaban la tranquilidad de una persona. Diseñar el puente entre lo digital y lo físico fue lo más complejo y lo más gratificante del proyecto.',
  },
};

export default c;
