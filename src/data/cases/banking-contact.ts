import type { CaseStudy } from '../types';

const c: CaseStudy = {
  slug: 'banking-contact',
  order: 1,
  group: 'featured',
  cover: 'contact-before-after',
  coverMedia: { src: 'banking/contact-cover-{lang}.png', alt: 'Three screens of the contact experience: manager hub, a conversation with a voice note and appointment booking.', bg: '#efecf3', bleed: true },
  anonymized: true,
  en: {
    short: 'Contact experience',
    cat: 'Service design',
    hook: 'One entry point for every channel, and booking from 9+ clicks to 4.',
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
      role: 'Senior Product Designer leading end-to-end design across the mobile app and the branch, partnering with Research, Data, Content, Design System and Accessibility teams and four directors.',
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
          'A two-minute task that can’t be found in the app turns into four channels and three days. Every jump costs NPS, and repeated across thousands of customers, it fills the branches with tasks that belong in the app.',
        ],
        media: [{ src: 'banking/contact-journey-en.png', alt: 'Journey map of an operational question: day 0 message to the manager, day 1 no reply, day 2 contact centre and failed booking, day 3 branch with up to 40 minutes of waiting. An NPS line falls at every step. Six numbered pain points are linked to design decisions A to F, and a bottom lane shows the redesigned journey solved in minutes by AI triage.', caption: 'Current journey, pain points and the decision that answers each one.', scroll: true }],
      },
      {
        k: 'Why it matters',
        h: 'What the customer needs, and what the business needs',
        p: ['Job to be done: when I have an operational problem, I want to solve it from the app right away, so I don’t have to wait for a reply or go to the branch.', 'Desk research, a benchmark of 15 companies, an as-is audit, funnel analytics and branch shadowing all pointed the same way: customers pick a channel by how complex their task feels, and can’t tell which one fits.'],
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
        k: 'The strategy',
        h: 'Route every query by how complex it is',
        p: ['Instead of improving each channel on its own, I designed contact as one funnel: a single front door that sends each query to the simplest channel that can solve it, and only reaches a person when a person is needed.', 'Phase 1 built the channels and the front door. Phase 2 puts AI triage at the door, so operational questions are solved before they reach a manager.'],
        cards: [
          { t: '1 · Solve it yourself', d: 'FAQs, deep links and AI triage for operational tasks.' },
          { t: '2 · Message your manager', d: 'Complete messages, with documents and voice notes.' },
          { t: '3 · Book a person', d: 'Appointments with your manager or any available one.' },
          { t: '4 · Visit the branch', d: 'Kiosk, ticket and queue for what needs to happen in person.' },
        ],
      },
      {
        k: 'The front door · decision A',
        h: 'One entry point, next action first',
        p: ['Customers didn’t know which channel to use, so they jumped between them (pain points 1 and 3). Messages, calls and appointments now live in one section, with ongoing conversations and the next appointment in the first scroll and self-service always visible.'],
        kpi: 'Channel hops per query and questions solved inside Contact, for NPS.',
        media: [{ src: 'banking/contact-before-after-en.png', alt: 'Before: scattered contact options with no hierarchy. After: one entry point with the next action first.', caption: 'Before and after, simplified and anonymized.' }, { src: 'banking/contact-hub-en.png', alt: 'Contact hub: manager, quick actions, notifications, conversations, other options and help.', caption: 'Contact hub: quick actions, the next appointment and ongoing conversations in one place.' }],
      },
      {
        k: 'Level 1 · decisions B and F',
        h: 'Solve it before it reaches a person',
        p: ['More than half of the queries were operational. A topic selector suggests FAQs before a message is sent, and deep links take customers straight to the task.', 'In phase 2, an assistant reads the message first and answers in one of five ways: an emergency path, self-service actions, related FAQs, a request for more detail, or a warning about a missing attachment. It only proposes an answer when it is confident, and the customer can always continue to their manager.'],
        kpi: 'Share of queries solved through self-service and operational messages that reach managers, to lower cost-to-serve.',
        media: [{ src: 'banking/contact-ai-en.png', alt: 'Five “Before you continue” screens: emergency, operational, FAQs only, not enough information and missing attachment.', caption: 'Five outcomes of the AI triage, always with a way to reach a person.', scroll: true }],
      },
      {
        k: 'Level 2 · decision B',
        h: 'Messages that arrive complete',
        p: ['Simple tasks were stuck in slow chats waiting for missing information (pain point 2). Conversations now support documents and voice notes, with a documents section in each chat, so the manager can answer the first time.'],
        kpi: 'Manager reply time (SLA) and first-contact resolution, to free up managers.',
        media: [{ src: 'banking/contact-messages-en.png', alt: 'Topic selector with FAQ suggestion, new conversation with attachment, chat with a voice note, and voice recording.', scroll: true, caption: 'Topic first, FAQ suggestion, attachments and voice notes.' }],
      },
      {
        k: 'Level 3 · decision C',
        h: 'Appointments in 4 clicks, with any manager',
        p: ['The old flow took 9+ clicks, had too few slots and lost one in four customers (pain point 4). Customers can now book with their own manager or any available one, by phone, video or in the branch, with confirmations and reminders.'],
        kpi: 'Booking completion and available slots, for commercial capacity.',
        media: [{ src: 'banking/contact-appointments-en.png', alt: 'Appointment type, time slots with your manager, slots with any manager, and confirmation.', scroll: true, caption: 'Type, manager and time, confirmation. Dots mark slots with your own manager.' }],
      },
      {
        k: 'Level 4 · decision D',
        h: 'A branch visit that starts before the queue',
        p: ['Customers who arrived without an appointment waited up to 40 minutes (pain point 5). I designed the in-branch flow: a kiosk with keyword highlights and accessible input, two ticket types and a queue screen, in three languages.'],
        kpi: 'Branch waiting time and appointments versus walk-ins, for branch capacity.',
        media: [{ src: 'banking/contact-branch-en.png', alt: 'Branch kiosk, appointment ticket and queue screen.', caption: 'Kiosk, ticket and queue screen, in three languages.' }],
      },
      {
        k: 'Closing the loop · decision E',
        h: 'Every appointment gets a quick rating',
        p: ['Three short questions after each appointment: were your doubts solved, was it on time, how was the service. One honest option matters most: “the manager didn’t show up” (pain point 6).'],
        kpi: 'Satisfaction and punctuality per appointment, for NPS.',
        media: [{ src: 'banking/contact-after-en.png', alt: 'Appointments list with next and past appointments, and the rating form.', caption: 'Appointment history and rating.' }],
      },
      {
        k: 'Status and how I worked',
        h: 'Rolling out, measured by the metrics above',
        p: ['The new experience is rolling out in production, with booking already down from 9+ clicks to 4.'],
        cards: [
          { t: 'My role', d: 'End-to-end design, from research and strategy to usability testing, accessibility, service design, handoff and QA.' },
          { t: 'Collaboration', d: 'A PM, back-end and front-end leads and a Lead Product Designer, aligning four directors through early requirement sessions and weekly checkpoints.' },
          { t: 'Constraints', d: 'Legacy systems without deep links, gaps in cross-channel data, strict regulation, and one solution for retail and business customers.' },
        ],
      },
    ],
    reflection:
      'Data is the beginning, not the end. Analytics told us where customers dropped off; shadowing in branches told us why: they needed human reassurance. Designing the bridge between digital and physical was the most complex and rewarding part of the project.',
  },
  es: {
    short: 'Experiencia de contacto',
    cat: 'Diseño de servicio',
    hook: 'Un único punto de contacto, y reservar cita pasa de 9+ clics a 4.',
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
      role: 'Senior Product Designer al frente del diseño de principio a fin, en la app móvil y en la oficina, junto a los equipos de Research, Datos, Contenido, Design System y Accesibilidad y cuatro directores.',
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
          'Un trámite de dos minutos que no se encuentra en la app se convierte en cuatro canales y tres días. Cada salto resta NPS y, multiplicado por miles de clientes, llena las oficinas de gestiones que deberían resolverse en la app.',
        ],
        media: [{ src: 'banking/contact-journey-es.png', alt: 'Mapa del journey de una consulta operativa: día 0 mensaje al gestor, día 1 sin respuesta, día 2 contact center y cita fallida, día 3 oficina con hasta 40 minutos de espera. Una línea de NPS cae en cada paso. Seis puntos de dolor numerados enlazan con las decisiones de diseño A a F, y una franja inferior muestra el journey rediseñado, resuelto en minutos con el triaje con IA.', caption: 'Journey actual, puntos de dolor y la decisión que responde a cada uno.', scroll: true }],
      },
      {
        k: 'Por qué importa',
        h: 'Lo que necesita el cliente y lo que necesita el negocio',
        p: ['Job to be done: cuando tengo un problema operativo, quiero resolverlo desde la app en el momento, para no tener que esperar una respuesta ni ir a la oficina.', 'La investigación documental, un benchmark de 15 empresas, la auditoría del estado actual, la analítica del embudo y el shadowing en oficinas apuntaban a lo mismo: el cliente elige el canal según lo complejo que le parece su trámite y no sabe cuál le corresponde.'],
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
        k: 'La estrategia',
        h: 'Enrutar cada consulta según su complejidad',
        p: ['En lugar de mejorar cada canal por separado, diseñé el contacto como un único embudo: una sola puerta de entrada que lleva cada consulta al canal más simple capaz de resolverla, y solo llega a una persona cuando hace falta una persona.', 'La fase 1 construyó los canales y la puerta de entrada. La fase 2 pone un triaje con IA en esa puerta, para que las consultas operativas se resuelvan antes de llegar al gestor.'],
        cards: [
          { t: '1 · Resolverlo uno mismo', d: 'FAQs, enlaces directos y triaje con IA para los trámites operativos.' },
          { t: '2 · Escribir al gestor', d: 'Mensajes completos, con documentos y notas de voz.' },
          { t: '3 · Pedir cita', d: 'Con tu gestor o con cualquiera disponible.' },
          { t: '4 · Ir a la oficina', d: 'Quiosco, ticket y turnos para lo que debe hacerse en persona.' },
        ],
      },
      {
        k: 'La puerta de entrada · decisión A',
        h: 'Un único punto de entrada, con la siguiente acción primero',
        p: ['El cliente no sabía qué canal usar y saltaba de uno a otro (puntos de dolor 1 y 3). Mensajes, llamadas y citas viven ahora en una sola sección, con las conversaciones abiertas y la próxima cita en el primer scroll y la autogestión siempre visible.'],
        kpi: 'Saltos de canal por consulta y consultas resueltas dentro de Contacto, para el NPS.',
        media: [{ src: 'banking/contact-before-after-es.png', alt: 'Antes: opciones de contacto dispersas y sin jerarquía. Después: un único punto de entrada con la siguiente acción primero.', caption: 'Antes y después, simplificado y anonimizado.' }, { src: 'banking/contact-hub-es.png', alt: 'Hub de contacto: gestora, acciones rápidas, notificaciones, conversaciones, otras opciones y ayuda.', caption: 'Hub de contacto: acciones rápidas, la próxima cita y las conversaciones abiertas en un mismo lugar.' }],
      },
      {
        k: 'Nivel 1 · decisiones B y F',
        h: 'Resolverlo antes de que llegue a una persona',
        p: ['Más de la mitad de las consultas eran operativas. Un selector de tema sugiere FAQs antes de enviar el mensaje, y los enlaces directos llevan al cliente al trámite.', 'En la fase 2, un asistente lee el mensaje primero y responde de una de cinco formas: una vía de emergencia, acciones de autogestión, FAQs relacionadas, una petición de más detalle o un aviso de adjunto olvidado. Solo propone una respuesta cuando tiene confianza, y el cliente siempre puede seguir hasta su gestor.'],
        kpi: 'Consultas resueltas por autogestión y mensajes operativos que llegan a los gestores, para bajar el coste de atención.',
        media: [{ src: 'banking/contact-ai-es.png', alt: 'Cinco pantallas «Antes de continuar»: emergencia, operativa, solo FAQs, falta información y falta el adjunto.', caption: 'Cinco respuestas del triaje con IA, siempre con una vía para llegar a una persona.', scroll: true }],
      },
      {
        k: 'Nivel 2 · decisión B',
        h: 'Mensajes que llegan completos',
        p: ['Los trámites sencillos se atascaban en chats lentos a la espera de información (punto de dolor 2). Las conversaciones admiten ahora documentos y notas de voz, con una sección de documentos en cada chat, para que el gestor pueda responder a la primera.'],
        kpi: 'Tiempo de respuesta del gestor (SLA) y resolución al primer contacto, para liberar a los gestores.',
        media: [{ src: 'banking/contact-messages-es.png', alt: 'Selector de tema con sugerencia de FAQ, nueva conversación con adjunto, chat con nota de voz y grabación de voz.', scroll: true, caption: 'Primero el tema, sugerencia de FAQ, adjuntos y notas de voz.' }],
      },
      {
        k: 'Nivel 3 · decisión C',
        h: 'Citas en 4 clics, con cualquier gestor',
        p: ['El flujo anterior tenía más de 9 clics, pocos huecos y perdía a uno de cada cuatro clientes (punto de dolor 4). Ahora se puede reservar con tu gestor o con cualquiera disponible, por teléfono, vídeo o en oficina, con confirmación y recordatorios.'],
        kpi: 'Reservas completadas y huecos disponibles, para la capacidad comercial.',
        media: [{ src: 'banking/contact-appointments-es.png', alt: 'Tipo de cita, horarios con tu gestora, horarios con cualquier gestor y confirmación.', scroll: true, caption: 'Tipo, gestor y hora, confirmación. Los puntos marcan los huecos con tu propia gestora.' }],
      },
      {
        k: 'Nivel 4 · decisión D',
        h: 'Una visita a la oficina que empieza antes de la cola',
        p: ['Quien llegaba sin cita esperaba hasta 40 minutos (punto de dolor 5). Diseñé el flujo en oficina: un quiosco con palabras clave destacadas y entrada accesible, dos tipos de ticket y una pantalla de turnos, en tres idiomas.'],
        kpi: 'Tiempo de espera en oficina y citas frente a visitas sin cita, para la capacidad de las oficinas.',
        media: [{ src: 'banking/contact-branch-es.png', alt: 'Quiosco de oficina, ticket de cita y pantalla de turnos.', caption: 'Quiosco, ticket y pantalla de turnos, en tres idiomas.' }],
      },
      {
        k: 'Cerrar el círculo · decisión E',
        h: 'Cada cita se valora en segundos',
        p: ['Tres preguntas cortas tras cada cita: ¿se resolvieron tus dudas?, ¿fue puntual?, ¿qué tal la atención? Una opción honesta importa más que ninguna: «el gestor no se presentó» (punto de dolor 6).'],
        kpi: 'Satisfacción y puntualidad por cita, para el NPS.',
        media: [{ src: 'banking/contact-after-es.png', alt: 'Lista de citas con la próxima y las anteriores, y el formulario de valoración.', caption: 'Historial de citas y valoración.' }],
      },
      {
        k: 'Estado y cómo trabajé',
        h: 'En despliegue, medido con las métricas de arriba',
        p: ['La nueva experiencia se está desplegando en producción, y reservar una cita ya pasó de más de 9 clics a 4.'],
        cards: [
          { t: 'Mi rol', d: 'Diseño de principio a fin, desde la investigación y la estrategia hasta los tests de usabilidad, la accesibilidad, el diseño de servicio, el handoff y el QA.' },
          { t: 'Colaboración', d: 'Un PM, los leads de back-end y front-end y un Lead Product Designer, alineando a cuatro directores con sesiones de requisitos tempranas y seguimientos semanales.' },
          { t: 'Restricciones', d: 'Sistemas legacy sin enlaces directos, huecos en los datos entre canales, una regulación estricta y una sola solución para particulares y empresas.' },
        ],
      },
    ],
    reflection:
      'Los datos son el principio, no el final. La analítica nos dijo dónde abandonaban los clientes; el shadowing en oficina nos dijo por qué: necesitaban la tranquilidad de una persona. Diseñar el puente entre lo digital y lo físico fue lo más complejo y lo más gratificante del proyecto.',
  },
};

export default c;
