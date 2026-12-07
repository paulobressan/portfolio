import type { Messages } from "./en";

export const es: Messages = {
  title: "Ingeniero de software y emprendedor",
  nav: {
    companies: "Empresas",
    engineering: "Experiencia",
    skills: "Habilidades",
    contact: "Contacto",
  },
  a11y: {
    skip: "Ir al contenido",
    menu: "Menú",
    language: "Idioma",
    sections: "Secciones",
    toDark: "Cambiar al modo oscuro",
    toLight: "Cambiar al modo claro",
  },
  hero: {
    headline: "Creo software y también las empresas detrás de él.",
    intro:
      "Trabajo en software desde 2015, desde maquinaria agrícola y comercio hasta herramientas open source para blockchain. También soy cofundador de Tapper y Batatais Food, que ayudan a restaurantes de Brasil a vender y gestionar su negocio.",
    email: "Enviar correo",
  },
  companies: {
    title: "Mis empresas",
    intro: "Empresas que fundé o de las que soy socio.",
  },
  engineering: {
    title: "Experiencia",
    intro: "Empleos y contratos, del más reciente al más antiguo.",
  },
  entry: {
    more: "Más detalles",
    visit: "Visitar sitio",
    since: (year) => `Desde ${year}`,
    builtWith: "Hecho con",
    stats: { orders: "pedidos", customers: "clientes", installs: "instalaciones", businesses: "negocios" },
  },
  entries: {
    kindweek: {
      role: "Cofundador y CTO",
      summary:
        "Reservas en línea para negocios que trabajan con cita. Compartes tu disponibilidad, los clientes reservan y Kindweek se encarga de créditos, recordatorios y cancelaciones.",
      more: [
        "Diseñé la plataforma desde la primera línea, pensada para crecer sin empezar de nuevo.",
        "También participo en las decisiones del negocio: el rumbo del producto, cómo escala y cómo lo vendemos.",
        "La confianza es lo primero: un horario nunca se reserva dos veces, y cada cambio de créditos queda registrado con su motivo.",
        "El negocio puede gestionar su semana hablando con un asistente de IA, con las mismas reglas que la app.",
        "Costos bajos hoy, con espacio para crecer a medida que llegan los clientes.",
      ],
    },
    replyos: {
      role: "Socio, infraestructura",
      summary:
        "Agentes de IA que responden a los clientes de una empresa por WhatsApp en segundos, con su propio material, y pasan al equipo lo que necesita a una persona. Para ventas y atención al cliente.",
      more: [
        "Monté la infraestructura: de bajo costo, pero segura y confiable desde el primer día.",
        "Cada nueva versión sale siempre de la misma forma, sin detener el servicio.",
        "Las alertas detectan los problemas antes de que el cliente los note.",
      ],
    },
    "on-fire": {
      role: "Socio, gestión",
      summary:
        "Una hamburguesería a la brasa en Batatais, conocida por combinaciones agridulces que ningún otro local de la ciudad hace.",
      more: [
        "Me encargo de todo lo que está fuera de la cocina: administración, finanzas, organización, marketing y tecnología.",
        "Antes de entrar, estudié el negocio del menú a los números y convertí lo que lo frenaba en un plan.",
        "Cada costo y cada venta quedan registrados, para que los precios y las decisiones salgan de los datos.",
        "Dirigí la nueva marca: un nombre más corto, listo para un menú más grande, una nueva identidad y una firma clara.",
      ],
    },
    tapper: {
      role: "Cofundador y líder técnico",
      summary:
        "Un sistema que los restaurantes usan para recibir pedidos y gestionar el negocio: punto de venta, menú digital, entregas y un asistente de IA que atiende a los clientes por WhatsApp.",
      more: [
        "Diseñé cómo encajan todas las partes, del mostrador a la cocina y a la entrega.",
        "Primero sin conexión: el restaurante sigue vendiendo cuando se cae internet, y no se pierde nada cuando vuelve.",
        "Al sumarse más restaurantes, estudié dónde la plataforma llegaba a su límite y lideré el plan para llevarla a una base más sólida, un restaurante a la vez, sin detener el servicio de nadie.",
        "El monitoreo muestra los problemas antes de que el restaurante los sienta.",
      ],
    },
    "batatais-food": {
      role: "Cofundador, tiempo parcial",
      summary:
        "La aplicación de entregas de Batatais, mi ciudad, con las herramientas que los restaurantes locales necesitan para vender en ella.",
      more: [
        "Diseñé la arquitectura que sostiene toda la operación, desde el primer pedido del día hasta la última entrega.",
        "Monté la infraestructura que la soporta, lista para las noches de más movimiento de la ciudad.",
        "Trabajé en los dos extremos: los sistemas detrás de escena y las pantallas que clientes y restaurantes usan todos los días, hechas en Vue y Flutter.",
        "Esa base ya llevó más de dos millones de pedidos.",
      ],
    },
    "cardano-warriors": {
      role: "Cofundador y líder técnico",
      summary:
        "Una de las primeras colecciones creadas en la blockchain Cardano, pensada para ser un juego de rol.",
      proof: "Lanzamos una beta del juego en tiempo real.",
      more: [
        "Diseñé la plataforma detrás del juego y lideré al equipo de diseñadores y desarrolladores que la construyó.",
        "Los objetos vivían fuera de la blockchain para ganar velocidad, y el jugador podía convertir cualquiera en un NFT realmente suyo.",
        "La tienda soportaba picos de venta sin vender nunca el mismo objeto dos veces.",
        "Los resultados del juego estaban protegidos, para que nadie falsificara su puntuación.",
      ],
    },
    iog: {
      role: "Ingeniero de experiencia del desarrollador, contrato de seis meses",
      summary:
        "Un trabajo para facilitar los primeros pasos de quienes desarrollan en Cardano, con TapDano, en un contrato para IOG.",
      more: [
        "Una herramienta que lleva a quien empieza de cero a un proyecto funcionando en un solo paso.",
        "Nuevas lecciones de introducción en el Cardano Developer Portal, con ejemplos que se verifican automáticamente para que sigan funcionando.",
      ],
    },
    txpipe: {
      role: "Ingeniero de software",
      summary:
        "Creé herramientas open source para desarrolladores de blockchain, incluida una plataforma en la nube hecha desde cero.",
      more: [
        "Demeter: una plataforma en la nube con servicios de Cardano listos para usar, para que los desarrolladores creen sin mantener sus propios servidores. Creé las partes que la hacen funcionar y escalar.",
        "Creé los gateways que controlan el acceso y miden el uso de cada cliente.",
        "Oura: una herramienta que lee los datos de la blockchain y los entrega a otros sistemas en tiempo real.",
      ],
    },
    luizalabs: {
      role: "Desarrollador de software",
      summary:
        "Luizalabs es el equipo de tecnología de Magalu, una de las mayores cadenas de tiendas de Brasil. Creé productos para sus tiendas físicas.",
      more: [
        "Horus: contaba a las personas en las tiendas con las cámaras de seguridad, para mostrar a marketing las horas con más público.",
        "Pantallas en tienda: marketing enviaba campañas a las pantallas de las tiendas elegidas.",
        "Venta remota: en la pandemia, el cliente encontraba en línea a un vendedor de la tienda más cercana.",
        "Maga Chat: un solo número de WhatsApp para todos los vendedores, conectado a su punto de venta móvil.",
      ],
    },
    citel: {
      role: "Desarrollador de software",
      summary:
        "Trabajé en una plataforma de comercio electrónico que conectaba tiendas con servicios de pago, mercados en línea y correo en Brasil.",
      more: [
        "La plataforma estaba dividida en servicios para crecer según la demanda.",
        "Trabajé en el almacenamiento de grandes volúmenes de datos de las tiendas y en mantener rápida la búsqueda de productos.",
      ],
    },
    marispan: {
      role: "Desarrollador de software",
      summary:
        "Mi primer empleo en informática, en una empresa que fabrica maquinaria agrícola para Brasil y otros países.",
      more: [
        "Ayudé a diseñar la red de computadoras de la empresa.",
        "Junto al responsable de TI, me encargué del mantenimiento de las computadoras, la red y el centro de datos propio de la empresa.",
        "Creé sistemas que ayudaban a los ingenieros a controlar proyectos y herramientas de fabricación.",
      ],
    },
  },
  skills: {
    title: "Habilidades",
    groups: {
      code: "Código",
      infrastructure: "Infraestructura",
      data: "Datos y visión",
      blockchain: "Blockchain",
    },
    peopleTitle: "Personas",
    people: ["Liderazgo de equipos", "decisiones de producto", "charlas"],
    languagesTitle: "Idiomas",
    languages: ["Portugués (nativo)", "inglés (competente)", "español (intermedio)"],
  },
  learning: {
    talksTitle: "Charlas",
    talks: {
      blockchain: "Blockchain",
      "company-week": "Company Week",
      uemg: "Universidad del Estado de Minas Gerais",
      ifsuldeminas: "Instituto Federal del Sur de Minas Gerais",
    },
    educationTitle: "Formación",
    courses: {
      mba: "MBA en Ciencia de Datos y Machine Learning",
      systems: "Análisis y Desarrollo de Sistemas",
      technical: "Informática y Desarrollo de Sistemas",
    },
  },
  contact: {
    title: "Hablemos",
    text: "Sobre un contrato, un producto o una idea de negocio. Escríbeme en inglés, portugués o español sencillo.",
    copy: "Copiar correo",
    copied: "Correo copiado",
  },
};
