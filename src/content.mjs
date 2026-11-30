export const content = {
  en: {
    appAccess: {
      title: "Choose the SafeBus app for you.",
      intro:
        "Two apps, one connected service. Select the app for your role to request access.",
      note: "Each invitation opens Firebase App Distribution in a new tab. Follow its instructions to request access to the app.",
      company: {
        audience: "Supervisors and drivers",
        title: "SafeBus for transport teams",
        description:
          "Manage fleet operations as a supervisor or validate your shift and send an emergency as a driver.",
        features: [
          "Fleet monitoring and emergency management",
          "Shift validation and direct driver emergencies",
        ],
        action: "Request the company app",
      },
      passenger: {
        audience: "Passengers only",
        title: "SafeBus for passengers",
        description:
          "Verify your bus, start your journey and follow your own requests from the passenger app.",
        features: [
          "Bus verification and journey tracking",
          "Requests with evidence and status updates",
        ],
        action: "Request the passenger app",
      },
    },
    pauseMotion: "Pause animation",
    resumeMotion: "Play animation",
    title: "SafeBus | Public Transport Safety in Lima",
    description:
      "Driver QR validation, priority driver emergencies and passenger reports with evidence for transport companies in Lima and Callao.",
    nav: ["How it works", "Benefits", "Pricing", "Contact"],
    demo: "Request a demo",
    skip: "Skip to content",
    menu: "Menu",
    home: "SafeBus home",
    eyebrow: "For public transport companies in Lima and Callao.",
    hero: "Safer journeys, faster response.",
    intro:
      "Manage driver emergencies, review passenger reports and monitor your fleet in one place.",
    how: "How it works",
    howIntro: "Two distinct paths. One company-led response.",
    driver: "Driver",
    passenger: "Passenger",
    driverSteps: [
      [
        "Validate the shift",
        "The driver scans their credential QR code to validate the assigned shift.",
      ],
      [
        "Activate an emergency — no form, no approval",
        "The driver activates an emergency silently, without a form, passenger reports or company approval.",
      ],
      [
        "Company receives and responds",
        "The transport company receives the emergency and coordinates its response.",
      ],
    ],
    passengerSteps: [
      ["Verify the bus", "The passenger scans the bus QR code."],
      [
        "Send a request with evidence",
        "The passenger submits a message and an incident photo.",
      ],
      [
        "Three passengers in five minutes",
        "Reports from three distinct passengers within five minutes enable company review.",
      ],
      [
        "Company reviews the reports",
        "The transport company reviews the messages and photos.",
      ],
      [
        "Emergency only if approved",
        "An emergency is created only when the company approves the group of requests.",
      ],
    ],
    driverNote:
      "Driver emergencies take priority. Sending requires connectivity; offline alerts wait to be transmitted.",
    passengerNote:
      "A single passenger request does not automatically activate an emergency.",
    benefitsTitle: "Benefits for your company",
    benefits: [
      [
        "shield",
        "Prioritize driver emergencies",
        "Distinguish direct driver emergencies from passenger requests awaiting review.",
      ],
      [
        "fact_check",
        "Review reports with evidence",
        "Review each message and photo before deciding how to proceed.",
      ],
      [
        "history",
        "Keep track of each incident",
        "Record company decisions and follow-up in one place.",
      ],
    ],
    fleetTitle: "Find the right bus in your fleet.",
    fleetIntro:
      "In the SafeBus supervisor app, search your company’s fleet and review location, occupancy and incident status.",
    fleetNoteTitle: "App feature, not a public bus finder.",
    fleetNote:
      "This static preview does not query real data or provide access to any company’s information. All bus and driver details shown are fictional samples.",
    fleet: "Fleet",
    supervisor: "Supervisor",
    search: "Search by plate, route or driver",
    filters: ["Security status", "Location freshness", "Occupancy", "Route"],
    map: "Map",
    list: "List",
    schematic: "Schematic map · not live",
    sample: "Fictional sample details",
    noEmergency: "No active emergency",
    route: "Route: Sample route A",
    driverSample: "Driver: Alex Sample (fictional)",
    location: "Location: Sample stop A, Lima",
    stale: "Stale location",
    updated: "Last updated: 10:30 (sample time)",
    occupancy: "Occupancy: 24 / 40 (sample)",
    preview: "Illustrative app preview",
    toolsTitle: "Tools for everyday fleet management",
    tools: [
      [
        "qr_code_scanner",
        "QR shift validation.",
        "Validate the driver’s assigned shift using a QR code.",
      ],
      [
        "notifications_active",
        "Direct driver emergencies.",
        "Let drivers activate an emergency directly from the app.",
      ],
      [
        "photo_camera",
        "Passenger requests with evidence.",
        "Collect a message and photo for company review.",
      ],
      [
        "location_on",
        "Fleet location and occupancy.",
        "Consult bus location, its last update and occupancy.",
      ],
      [
        "priority_high",
        "Prioritized emergency management.",
        "Separate driver emergencies from requests pending review.",
      ],
      [
        "sync",
        "Pending transmission and automatic retry.",
        "Save alerts and requests while offline, then retry sending when connectivity returns.",
      ],
    ],
    critical: "Critical — Driver",
    high: "High — Passenger approved",
    pending: "Pending approval",
    queue: "App preview — Case queue",
    offlineTitle: "Offline does not mean instantly received.",
    offline:
      "Alerts and requests are stored on the device and sent automatically when connectivity returns. The company cannot receive them instantly while the device is offline.",
    pricing: "Pricing",
    pricingIntro:
      "A simple starting price for your fleet. Explore the service in a demo.",
    price: "From S/ 99 per bus/month",
    installation: "Installation included",
    discount: "20% discount from three buses",
    contactTitle: "Need a demo for your company?",
    contactIntro:
      "Request a demo to explore driver emergencies, passenger report review and fleet monitoring with your team.",
    fields: ["Company name", "Contact name", "Email"],
    consent:
      "I agree to be contacted about my request and to the stated use of my contact details.",
    termsLink: "Read our Terms and how we use your data.",
    terms: "Terms",
    product: "A product by DreamTeam",
    social: "Social channels will be announced here.",
    termsTitle: "Service information and data use",
    termsIntro:
      "This page describes the service scope and contact-data handling documented for SafeBus.",
    termsSections: [
      [
        "Contact requests",
        "We collect your company name, contact name and email with your consent to respond to your request for information or a demonstration. The server stores your request, consent, receipt time and a reference. Contact details are not published.",
      ],
      [
        "Service scope",
        "SafeBus is intended for buses of associated transport companies. The company manages emergencies and reviews passenger requests. SafeBus does not include police integration or guarantee an emergency response.",
      ],
      [
        "Protected information",
        "In the mobile service, identity, face photos, location and incident evidence are restricted by role and authorization. This landing does not request DNI, photos or location and does not expose operational information.",
      ],
      [
        "Illustrations and availability",
        "The app previews contain fictional data. Offline alerts remain pending until connectivity returns. These service notes do not replace the final contractual terms to be supplied before service activation.",
      ],
    ],
    videosTitle: "Get to know SafeBus",
    videosIntro: "Watch how SafeBus works and meet the team that built it.",
    videos: [
      [
        "About the Product",
        "A short tour of the driver, passenger and supervisor experience.",
      ],
      [
        "About the Team",
        "How DreamTeam organized the project and what each member achieved.",
      ],
    ],
    videoSoon: "Video available soon",
    back: "Back to SafeBus",
    backToTop: "Back to top",
  },
  es: {
    appAccess: {
      title: "Elija la aplicación SafeBus para usted.",
      intro:
        "Dos aplicaciones, un servicio conectado. Seleccione la app de su rol para solicitar acceso.",
      note: "Cada invitación abre Firebase App Distribution en una nueva pestaña. Siga sus indicaciones para solicitar acceso a la aplicación.",
      company: {
        audience: "Supervisores y conductores",
        title: "SafeBus para equipos de transporte",
        description:
          "Gestione su flota como supervisor o valide su turno y envíe una emergencia como conductor.",
        features: [
          "Supervisión de flota y gestión de emergencias",
          "Validación de turnos y emergencias directas del conductor",
        ],
        action: "Solicitar app de empresa",
      },
      passenger: {
        audience: "Solo pasajeros",
        title: "SafeBus para pasajeros",
        description:
          "Verifique su bus, inicie su viaje y consulte sus propias solicitudes desde la app de pasajeros.",
        features: [
          "Verificación del bus y seguimiento del viaje",
          "Solicitudes con evidencia y consulta de su estado",
        ],
        action: "Solicitar app de pasajeros",
      },
    },
    pauseMotion: "Pausar animación",
    resumeMotion: "Reproducir animación",
    title: "SafeBus | Seguridad en el transporte público",
    description:
      "Validación del conductor con QR, emergencias prioritarias y reportes de pasajeros con evidencia para empresas de transporte de Lima y Callao.",
    nav: ["Cómo funciona", "Beneficios", "Precios", "Contacto"],
    demo: "Solicitar una demostración",
    skip: "Saltar al contenido",
    menu: "Menú",
    home: "Inicio de SafeBus",
    eyebrow: "Para empresas de transporte público de Lima y Callao.",
    hero: "Viajes más seguros, respuesta más rápida.",
    intro:
      "Gestione emergencias de conductores, revise reportes de pasajeros y supervise su flota en un solo lugar.",
    how: "Cómo funciona",
    howIntro:
      "Dos recorridos distintos. Una respuesta coordinada por su empresa.",
    driver: "Conductor",
    passenger: "Pasajero",
    driverSteps: [
      [
        "Validar el turno",
        "El conductor escanea el QR de su credencial para validar el turno asignado.",
      ],
      [
        "Activar una emergencia — sin formulario ni aprobación",
        "El conductor activa una emergencia silenciosa, sin formularios, reportes de pasajeros ni aprobación de la empresa.",
      ],
      [
        "La empresa recibe y responde",
        "La empresa de transporte recibe la emergencia y coordina su respuesta.",
      ],
    ],
    passengerSteps: [
      ["Verificar el bus", "El pasajero escanea el código QR del bus."],
      [
        "Enviar una solicitud con evidencia",
        "El pasajero envía un mensaje y una foto del incidente.",
      ],
      [
        "Tres pasajeros en cinco minutos",
        "Los reportes de tres pasajeros distintos en cinco minutos habilitan la revisión de la empresa.",
      ],
      [
        "La empresa revisa los reportes",
        "La empresa de transporte revisa los mensajes y las fotos.",
      ],
      [
        "Emergencia solo si se aprueba",
        "La emergencia se crea únicamente cuando la empresa aprueba el grupo de solicitudes.",
      ],
    ],
    driverNote:
      "Las emergencias del conductor tienen prioridad. El envío requiere conexión; sin ella, las alertas quedan pendientes de envío.",
    passengerNote:
      "Una solicitud individual de un pasajero no activa una emergencia automáticamente.",
    benefitsTitle: "Beneficios para su empresa",
    benefits: [
      [
        "shield",
        "Priorice emergencias del conductor",
        "Distinga las emergencias directas de las solicitudes de pasajeros pendientes de revisión.",
      ],
      [
        "fact_check",
        "Revise reportes con evidencia",
        "Revise cada mensaje y foto antes de decidir cómo proceder.",
      ],
      [
        "history",
        "Realice seguimiento de cada incidente",
        "Registre las decisiones de la empresa y el seguimiento en un solo lugar.",
      ],
    ],
    fleetTitle: "Encuentre el bus que necesita en su flota.",
    fleetIntro:
      "En la aplicación del supervisor de SafeBus, consulte la flota de su empresa, su ubicación, aforo y estado de los incidentes.",
    fleetNoteTitle: "Función de la app, no un buscador público.",
    fleetNote:
      "Esta vista estática no consulta datos reales ni permite acceder a información de empresas. Todos los datos de buses y conductores son ejemplos ficticios.",
    fleet: "Flota",
    supervisor: "Supervisor",
    search: "Buscar por placa, ruta o conductor",
    filters: ["Estado de seguridad", "Vigencia de ubicación", "Aforo", "Ruta"],
    map: "Mapa",
    list: "Lista",
    schematic: "Mapa esquemático · no en vivo",
    sample: "Datos de ejemplo ficticios",
    noEmergency: "Sin emergencia activa",
    route: "Ruta: Ruta de ejemplo A",
    driverSample: "Conductor: Alex Ejemplo (ficticio)",
    location: "Ubicación: Paradero de ejemplo A, Lima",
    stale: "Ubicación desactualizada",
    updated: "Última actualización: 10:30 (ejemplo)",
    occupancy: "Aforo: 24 / 40 (ejemplo)",
    preview: "Vista ilustrativa de la aplicación",
    toolsTitle: "Herramientas para la gestión diaria de su flota",
    tools: [
      [
        "qr_code_scanner",
        "Validación del turno con QR.",
        "Valide el turno asignado del conductor mediante un código QR.",
      ],
      [
        "notifications_active",
        "Emergencias directas del conductor.",
        "Permita que el conductor active una emergencia desde la aplicación.",
      ],
      [
        "photo_camera",
        "Solicitudes de pasajeros con evidencia.",
        "Recopile un mensaje y una foto para la revisión de la empresa.",
      ],
      [
        "location_on",
        "Ubicación y aforo de la flota.",
        "Consulte la ubicación del bus, su última actualización y aforo.",
      ],
      [
        "priority_high",
        "Gestión priorizada de emergencias.",
        "Distinga emergencias del conductor de solicitudes pendientes de revisión.",
      ],
      [
        "sync",
        "Envío pendiente y reintento automático.",
        "Guarde alertas y solicitudes sin conexión y reintente el envío cuando se recupere.",
      ],
    ],
    critical: "Crítica — Conductor",
    high: "Alta — Pasajeros aprobada",
    pending: "Pendiente de aprobación",
    queue: "Vista de la app — Casos",
    offlineTitle: "Sin conexión no significa recepción inmediata.",
    offline:
      "Las alertas y solicitudes se guardan en el dispositivo y se envían automáticamente al recuperar la conexión. La empresa no puede recibirlas al instante mientras el dispositivo esté desconectado.",
    pricing: "Precios",
    pricingIntro:
      "Un precio inicial sencillo para su flota. Conozca el servicio en una demostración.",
    price: "Desde S/ 99 por bus/mes",
    installation: "Instalación incluida",
    discount: "20 % de descuento desde tres buses",
    contactTitle: "¿Necesita una demostración para su empresa?",
    contactIntro:
      "Solicite una demostración para conocer las emergencias del conductor, la revisión de reportes de pasajeros y la supervisión de flota.",
    fields: [
      "Nombre de la empresa",
      "Nombre del contacto",
      "Correo electrónico",
    ],
    consent:
      "Acepto que me contacten sobre mi solicitud y el uso indicado de mis datos de contacto.",
    termsLink: "Lea los términos y cómo usamos sus datos.",
    terms: "Términos",
    product: "Un producto de DreamTeam",
    social: "Los canales sociales se anunciarán aquí.",
    termsTitle: "Información del servicio y uso de datos",
    termsIntro:
      "Esta página describe el alcance del servicio y el tratamiento de datos de contacto documentados para SafeBus.",
    termsSections: [
      [
        "Solicitudes de contacto",
        "Recopilamos el nombre de su empresa, su nombre y correo con su consentimiento para responder a su solicitud de información o demostración. El servidor almacena la solicitud, el consentimiento, la hora de recepción y una referencia. Sus datos de contacto no se publican.",
      ],
      [
        "Alcance del servicio",
        "SafeBus funciona en buses de empresas de transporte asociadas. La empresa gestiona las emergencias y revisa las solicitudes de pasajeros. SafeBus no incluye integración policial ni garantiza una respuesta ante emergencias.",
      ],
      [
        "Información protegida",
        "En el servicio móvil, la identidad, fotos de rostro, ubicación y evidencia del incidente se restringen según el rol y la autorización. Esta landing no solicita DNI, fotos ni ubicación y no expone información operativa.",
      ],
      [
        "Ilustraciones y disponibilidad",
        "Las vistas de la aplicación contienen datos ficticios. Las alertas sin conexión permanecen pendientes hasta recuperarla. Estas notas no sustituyen las condiciones contractuales finales que se proporcionarán antes de activar el servicio.",
      ],
    ],
    videosTitle: "Conozca SafeBus",
    videosIntro:
      "Vea cómo funciona SafeBus y conozca al equipo que lo construyó.",
    videos: [
      [
        "About the Product",
        "Un recorrido breve por la experiencia del conductor, el pasajero y el supervisor.",
      ],
      [
        "About the Team",
        "Cómo se organizó DreamTeam en el proyecto y qué logró cada integrante.",
      ],
    ],
    videoSoon: "Video disponible pronto",
    back: "Volver a SafeBus",
    backToTop: "Volver arriba",
  },
};

// IDs de YouTube de los videos del landing: es la parte final de la URL,
// p. ej. en https://youtu.be/0qolV7gV23E el ID es "0qolV7gV23E".
// Mientras un ID esté vacío, la tarjeta muestra "Video disponible pronto".
export const videoIds = {
  product: "CmgAapos8QI",
  team: "UYOXSxXtMzw",
};
