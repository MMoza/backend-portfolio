export const reservationsApp = {
  back: "Volver a proyectos",
  label: "Prueba técnica · MisterPlan",

  meta: {
    title: "Reservas de alojamiento — Prueba técnica (MisterPlan) | Case study",
    description:
      "Case study de la prueba técnica para MisterPlan: aplicación de reservas en PHP sin framework, con Twig, JavaScript vanilla, MySQL y arquitectura hexagonal-lite.",
    socialTitle: "Reservas de alojamiento — Prueba técnica (MisterPlan)",
    socialDescription:
      "API y panel de reservas en PHP nativo, sin framework: cuatro capas, un puerto, máquina de estados y 36 tests."
  },

  nav: {
    hero: "Inicio",
    challenge: "El reto",
    features: "Funcionalidades",
    architecture: "Arquitectura",
    security: "Seguridad",
    tests: "Tests",
    nextSteps: "Mejoras pendientes",
    cta: "Repositorio"
  },

  hero: {
    badges: ["Prueba técnica", "MisterPlan", "Sin framework"],
    name: "Reservas de alojamiento",
    claim: "API y panel de reservas en PHP nativo",
    description:
      "Aplicación de gestión de reservas construida sin framework: API en PHP nativo, vistas en servidor con Twig e interfaz en JavaScript vanilla que consume la API sin recargar la página. MySQL como base de datos y PHPUnit para los tests.",
    ctaLabel: "Ver repositorio",
    ctaUrl: "https://github.com/MMoza/reservations-app",
    image: "/reservations/list.webp",
    imageAlt: "Listado de reservas con filtros en la aplicación",
    metrics: [
      { value: "4", label: "capas", note: "Domain, Application, Infrastructure, Presentation" },
      { value: "1", label: "puerto", note: "ReservationRepositoryInterface" },
      { value: "36", label: "tests", note: "62 assertions" }
    ]
  },

  challenge: {
    title: "El reto",
    paragraphs: [
      "La prueba técnica pedía una aplicación de gestión de reservas de alojamiento en <strong>PHP sin framework</strong> y con <strong>MySQL</strong> como base de datos.",
      "La solución cubre el ciclo completo: listado con filtros combinables y paginación, detalle con historial de eventos, alta con validación, y confirmación o cancelación de reservas, todo contra una <strong>API JSON</strong>."
    ],
    note: "La aplicación no está desplegada por ahora. El repositorio incluye el esquema y los datos de ejemplo para levantarla en local."
  },

  features: {
    title: "Funcionalidades",
    intro: "Capturas tomadas sobre la aplicación en local, con los datos de ejemplo del repositorio.",
    items: [
      {
        title: "Listado con filtros y paginación",
        description:
          "Filtros combinables por estado, rango de fechas con semántica de solape y búsqueda por huésped en nombre o email, con paginación.",
        points: [
          "14 reservas de ejemplo en el seed",
          "Importes como cadena decimal sobre DECIMAL(10,2)"
        ],
        image: "/reservations/list.webp",
        imageAlt: "Listado de reservas con sus filtros",
        caption: "Listado de reservas",
        width: 1440,
        height: 900,
        imageClass: null
      },
      {
        title: "Filtrado sin recargar la página",
        description:
          "El listado se repinta en cliente al cambiar los filtros, con debounce de 300 ms y la URL sincronizada para poder compartir o recargar la búsqueda.",
        points: ["Estado, fechas y huésped combinables", "URL sincronizada con los filtros activos"],
        image: "/reservations/filters.webp",
        imageAlt: "Listado filtrado por estado confirmada y huésped",
        caption: "Filtro por estado y huésped aplicado, con la URL sincronizada",
        width: 1440,
        height: 900,
        imageClass: null
      },
      {
        title: "Alta con validación campo a campo",
        description:
          "El formulario valida en cliente y en servidor. Cuando el servidor rechaza la petición, cada error se pinta bajo su campo correspondiente.",
        points: [
          "Validación en servidor de fechas, email, longitudes e importe",
          "Respuesta 400 con el detalle por campo"
        ],
        image: "/reservations/form-errors.webp",
        imageAlt: "Formulario de nueva reserva con errores de validación por campo",
        caption: "Errores de validación devueltos por el servidor",
        width: 1100,
        height: 406,
        imageClass: null
      },
      {
        title: "Detalle con historial de auditoría",
        description:
          "Cada reserva muestra sus datos y el timeline de eventos: la creación y cada cambio de estado quedan registrados.",
        points: [
          "Evento de auditoría en la misma transacción que la reserva",
          "Si falla la reserva, no queda evento, y viceversa"
        ],
        image: "/reservations/detail.webp",
        imageAlt: "Detalle de una reserva con su historial de eventos",
        caption: "Detalle de una reserva con su historial",
        width: 1440,
        height: 900,
        imageClass: null
      },
      {
        title: "Confirmar y cancelar",
        description:
          "El cambio de estado se puede hacer desde el listado o desde el detalle, con confirmación y feedback visual de cargando, éxito y error. La máquina de estados solo permite las transiciones válidas.",
        points: [
          "PENDING → CONFIRMED o CANCELLED; CANCELLED es terminal",
          "Una transición inválida devuelve 409 y no escribe nada"
        ],
        image: "/reservations/mobile.webp",
        imageAlt: "Listado de reservas visto desde un móvil",
        caption: "El listado en móvil",
        width: 780,
        height: 1688,
        imageClass: "max-w-[300px] mx-auto"
      }
    ]
  },

  architecture: {
    title: "Arquitectura",
    intro:
      "Hexagonal-lite: cuatro capas, un único puerto y nada de ceremonial. La regla es la dirección de las dependencias: el dominio no depende de nada.",
    layers: [
      {
        name: "Presentation",
        detail: "Controladores finos: API (JSON, códigos HTTP, Location) y Web (Twig). Traducen HTTP a caso de uso y nada más."
      },
      {
        name: "Application",
        detail: "Casos de uso, validación de entrada, DTOs y el puerto de persistencia."
      },
      {
        name: "Domain",
        detail: "Entidades, enums, máquina de estados y excepciones de negocio. PHP puro: ni PDO, ni Twig, ni HTTP."
      },
      {
        name: "Infrastructure",
        detail: "Adaptadores: repositorio PDO, Request y Response, ExceptionHandler, Twig y carga de variables de entorno."
      }
    ],
    diagramCaption:
      "Las dependencias apuntan hacia el dominio: la infraestructura implementa el puerto definido en la aplicación.",
    port: {
      title: "Un puerto, dos implementaciones",
      description:
        "Toda la persistencia pasa por ReservationRepositoryInterface, con dos implementaciones de la misma interfaz:",
      items: [
        {
          name: "PdoReservationRepository",
          detail: "Producción: prepares nativos, binding de parámetros y LIKE escapado."
        },
        {
          name: "FakeReservationRepository",
          detail: "Tests de aplicación sin base de datos, en milisegundos."
        }
      ]
    },
    api: {
      title: "API JSON",
      items: [
        { method: "GET", path: "/api.php/reservations", detail: "Listado con filtros y paginación" },
        { method: "GET", path: "/api.php/reservations/{id}", detail: "Detalle e historial" },
        { method: "POST", path: "/api.php/reservations", detail: "Crear reserva (201 + Location)" },
        {
          method: "PATCH",
          path: "/api.php/reservations/{id}/status",
          detail: "Confirmar o cancelar (409 si la transición no es válida)"
        },
        { method: "GET", path: "/api.php/health", detail: "Liveness check sin base de datos" }
      ]
    },
    decisions: {
      title: "Decisiones técnicas",
      items: [
        {
          title: "Hexagonal-lite con un puerto",
          description:
            "Proporcional al tamaño del reto: testeable sin base de datos y sin ceremonia. Se descartaron tanto el monolito plano como la hexagonal completa con CQRS o event bus."
        },
        {
          title: "Reglas de negocio en la entidad",
          description:
            "La transición de estado vive en la entidad, no en la base de datos ni en el controlador, y produce el 409 del dominio."
        },
        {
          title: "PDO manual, sin ORM",
          description: "Control total de las consultas y prepares nativos del servidor, sin emulación."
        },
        {
          title: "Importes como cadena decimal",
          description: "DECIMAL(10,2) en la base de datos y cadenas en PHP para evitar errores de redondeo."
        },
        {
          title: "Auditoría en tabla",
          description:
            "Cada creación y cambio de estado escribe un evento consultable, en la misma transacción que la reserva."
        },
        {
          title: "Twig y JavaScript progresivo",
          description:
            "Primera pintura en servidor sin JavaScript; los módulos ES enriquecen la página sin romper si fallan."
        },
        {
          title: "Errores centralizados",
          description:
            "Un único ExceptionHandler traduce cada excepción a su código HTTP y al mismo envelope JSON."
        }
      ]
    }
  },

  security: {
    title: "Seguridad",
    intro: "Toda entrada se trata como no fiable.",
    items: [
      {
        title: "SQL injection",
        description:
          "Prepared statements en el 100% de las consultas; columnas, orden y operadores son fijos en el código y solo se bindan valores. El texto de búsqueda LIKE escapa %, _ y barras invertidas."
      },
      {
        title: "XSS",
        description: "Autoescape de Twig en el servidor y textContent o createElement en el cliente, nunca innerHTML."
      },
      {
        title: "CSRF",
        description:
          "Tres defensas independientes en las mutaciones: Content-Type JSON, cabecera X-Requested-With y comprobación de Origin."
      },
      {
        title: "Orden de despacho",
        description:
          "Ruta (404 o 405) → CSRF (400 o 403) → conexión a la base de datos. Una petición inválida nunca llega a tocar MySQL."
      },
      {
        title: "Límites",
        description: "Cuerpo máximo de 32 KB y paginación con techo de 100 registros."
      },
      {
        title: "Cabeceras y rutas",
        description:
          "nosniff y no-store en cada respuesta; el router resuelve realpath dentro de public/ y el .env no se sirve por HTTP."
      }
    ]
  },

  tests: {
    title: "Tests",
    intro:
      "36 tests y 62 assertions, organizados como una pirámide anclada a la arquitectura: cada nivel prueba exactamente lo que su capa promete.",
    items: [
      {
        title: "Dominio",
        description: "Matriz completa de transiciones (9 casos) y valores del enum. Sin base de datos."
      },
      {
        title: "Aplicación",
        description:
          "Validador y servicio con FakeReservationRepository: la creación escribe su evento, una transición rechazada no cambia el estado ni escribe evento, y nada se persiste si la validación falla."
      },
      {
        title: "Infraestructura",
        description:
          "Integración de solo lectura contra MySQL: búsqueda por huésped, combinación con estado, escapes de LIKE y solape de fechas. Se auto-omite si no hay base de datos."
      }
    ],
    note: "Los tests de dominio y aplicación corren sin instanciar PDO ni MySQL, y la suite completa se ejecuta en 0,04 s."
  },

  nextSteps: {
    title: "Qué haría con más tiempo",
    intro: "El propio repositorio documenta las mejoras pendientes:",
    items: [
      "Autenticación y autorización reales, y rate limiting",
      "Migraciones versionadas en lugar de un único schema.sql",
      "Tests HTTP de los endpoints: rutas, códigos y cabeceras",
      "Integración continua con GitHub Actions: validación, tests con MySQL, linter y análisis estático",
      "Edición de reservas y borrado lógico, no solo cambio de estado",
      "Paginación por cursor, caché del listado y cabecera ETag"
    ]
  },

  cta: {
    title: "¿Te interesa el código?",
    description:
      "El repositorio es público: la arquitectura, las decisiones técnicas y los tests están documentados en el README.",
    button: "Ver repositorio en GitHub",
    url: "https://github.com/MMoza/reservations-app"
  }
};
