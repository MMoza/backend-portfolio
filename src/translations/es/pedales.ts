export const pedales = {
  back: "Volver a proyectos",
  label: "Proyecto personal · En producción",

  meta: {
    title: "Pedales — Predictor Cycling | Case study de producto",
    description:
      "Case study de Pedales: plataforma de fantasy cycling con Laravel y React. Origen, evolución, funcionalidades, arquitectura y resultados reales.",
    socialTitle: "Pedales — Predictor Cycling | Case study",
    socialDescription:
      "De una porra entre amigos a una plataforma de fantasy cycling con 29 competiciones oficiales. Laravel, React, Inertia y MySQL."
  },

  nav: {
    hero: "Inicio",
    origin: "Origen",
    evolution: "Evolución",
    features: "Funcionalidades",
    architecture: "Arquitectura",
    results: "Resultados",
    nextSteps: "Próximos pasos",
    cta: "Probar Pedales"
  },

  hero: {
    badges: ["Proyecto personal", "Producto en producción"],
    name: "Pedales",
    claim: "Predictor Cycling",
    description:
      "Plataforma de predicciones ciclistas: los usuarios se unen a ligas, pronostican cada etapa y compiten en clasificaciones durante toda la temporada.",
    ctaLabel: "Probar Pedales",
    ctaUrl: "https://cycling-fantasy-game-production.up.railway.app/",
    image: "/pedales-hero.webp",
    imageAlt: "Identidad visual de Pedales sobre una carretera de montaña al atardecer",
    metrics: [
      { value: "24", label: "usuarios activos", note: "Vuelta a España 2026" },
      { value: "32", label: "usuarios activos únicos", note: "Temporada 2027" },
      { value: "29", label: "competiciones oficiales", note: "Temporada 2027" }
    ]
  },

  origin: {
    title: "El origen de una idea",
    paragraphs: [
      "La semana anterior al <strong>Tour de Francia 2026</strong> quería organizar una pequeña porra de predicciones entre unos cuantos amigos. Se me ocurrió digitalizarla para que todos pudieran introducir sus predicciones y consultar los resultados y las clasificaciones en tiempo real.",
      "Así nació <strong>Pedales</strong>. No era un ejercicio académico: era una necesidad real de un aficionado al ciclismo que quería jugar con sus amigos.",
      "La primera versión era mucho más sencilla y estaba centrada en esa experiencia inicial: una liga, unas predicciones por etapa y una clasificación que se actualizaba con los resultados.",
      "Con el tiempo el producto fue evolucionando: carreras por etapas de una semana, grandes vueltas, clásicas de un día, campeonatos y otros formatos de competición, con un sistema de predicciones, puntuaciones y clasificaciones.",
      "El objetivo pasó de organizar una pequeña competición entre amigos a construir una plataforma de <strong>fantasy cycling</strong> que pueda utilizarse durante toda la temporada ciclista."
    ],
    image: "/pedales/landing-mobile.webp",
    imageAlt: "Pantalla de inicio de Pedales vista desde un móvil",
    caption: "La aplicación en producción, vista desde un móvil"
  },

  evolution: {
    title: "Evolución del producto",
    intro: "El producto no se diseñó de golpe: cada etapa respondió a lo que pedía la competición anterior.",
    items: [
      {
        period: "Junio 2026",
        title: "Primera versión: la porra del Tour de Francia",
        description:
          "Una liga entre amigos para el Tour de Francia 2026, con predicciones por etapa y clasificación. El primer commit del repositorio es del 17 de junio de 2026.",
        image: null,
        imageAlt: null,
        caption: null,
        pending: "Captura pendiente: interfaz de la primera versión"
      },
      {
        period: "Agosto – septiembre 2026",
        title: "Segunda etapa: la Vuelta a España",
        description:
          "Segunda competición oficial disputada en Pedales, con 24 usuarios activos, sobre la aplicación ya desplegada en Railway.",
        image: null,
        imageAlt: null,
        caption: null,
        pending: "Captura pendiente: pantalla de la Vuelta a España 2026"
      },
      {
        period: "Temporada 2027",
        title: "Una plataforma para toda la temporada",
        description:
          "29 competiciones oficiales creadas para la temporada 2027 y 32 usuarios activos únicos. El producto cubre grandes vueltas, vueltas de una semana, monumentos, clásicas y campeonatos.",
        image: "/pedales/landing-calendar.webp",
        imageAlt: "Calendario de competiciones de la temporada en Pedales",
        caption: "Calendario de competiciones en la aplicación",
        pending: null
      }
    ]
  },

  features: {
    title: "Funcionalidades principales",
    intro: "Funcionalidades comprobadas sobre la aplicación en producción y el código del proyecto.",
    items: [
      {
        title: "Creación y participación en ligas",
        description:
          "Cada competición tiene su liga oficial, a la que cualquier usuario puede unirse. Además, se pueden crear ligas propias y compartirlas con un código de invitación.",
        points: [
          "Ligas oficiales por competición",
          "Ligas privadas con código de invitación",
          "Límite de jugadores por liga"
        ],
        image: "/pedales/landing-how.webp",
        imageAlt: "Sección de la aplicación que explica cómo funciona Pedales",
        caption: "Cómo funciona Pedales, en la aplicación en producción",
        pending: null
      },
      {
        title: "Sistema de predicciones",
        description:
          "Los usuarios pronostican cada etapa y, antes de la carrera, el resultado final. Los pronósticos se sellan antes del inicio y nadie puede verlos hasta que empieza la etapa.",
        points: [
          "Por etapa: podio, posiciones, líder y combativo",
          "Pre-carrera: Top 5 de la general, maillots y equipos",
          "Propuesta de predicción generada con IA"
        ],
        image: "/pedales/member-profile.webp",
        imageAlt: "Perfil de un participante en Pedales con sus etapas, aciertos, puntos y el desglose de su mejor etapa",
        caption: "Perfil de un participante: etapas, aciertos, puntos y desglose de su mejor etapa",
        width: 622,
        height: 1286,
        imageClass: "max-w-[300px] mx-auto",
        pending: null
      },
      {
        title: "Diferentes formatos de carreras",
        description:
          "El producto distingue tipos de competición y de etapa, y adapta la puntuación a cada formato.",
        points: [
          "Grandes vueltas, vueltas de una semana, monumentos, clásicas y campeonatos",
          "Etapas llanas, de montaña, colinas, contrarrelojes y días de descanso",
          "Sistemas de puntuación distintos según el tipo de competición"
        ],
        image: "/pedales/landing-hero.webp",
        imageAlt: "Pantalla de inicio de Pedales con las competiciones de la temporada",
        caption: "Competiciones de la temporada en la aplicación",
        pending: null
      },
      {
        title: "Clasificaciones y puntuaciones",
        description:
          "Cada punto ganado se registra como un evento de puntuación, y las clasificaciones se calculan a partir de esos eventos.",
        points: [
          "Clasificación general y por etapa dentro de cada liga",
          "Clasificación de temporada: general, por especialidad y por competición",
          "Reglas de puntuación configurables, con aciertos parciales"
        ],
        image: "/pedales/season-classification-mobile.webp",
        imageAlt: "Clasificación general de la temporada 2026 en Pedales, vista desde un móvil",
        caption: "Clasificación general de la temporada 2026 en la aplicación",
        width: 614,
        height: 1252,
        imageClass: "max-w-[300px] mx-auto",
        pending: null
      },
      {
        title: "Seguimiento de resultados",
        description:
          "Los resultados de cada etapa se cargan en la aplicación y actualizan las puntuaciones, las clasificaciones y la actividad de la liga.",
        points: [
          "Resultados por etapa y clasificaciones finales",
          "Actividad de la liga y notificaciones",
          "Insignias por participación y victorias"
        ],
        image: "/pedales/league-classification.webp",
        imageAlt: "Clasificación de una liga y actividad reciente en Pedales",
        caption: "Clasificación de la liga y actividad reciente",
        width: 1253,
        height: 1289,
        imageClass: null,
        pending: null
      }
    ]
  },

  architecture: {
    title: "Arquitectura y tecnología",
    intro:
      "Pedales está construido con una arquitectura en capas que separa la presentación, la aplicación, el dominio y la infraestructura. El objetivo es que las reglas de negocio no dependan del framework ni de la base de datos.",
    layers: [
      {
        name: "Frontend",
        detail: "React 18, TypeScript, Tailwind CSS e Inertia.js sobre componentes propios."
      },
      {
        name: "Presentación",
        detail: "Controladores y Form Requests: validan la entrada, delegan la lógica y renderizan la página."
      },
      {
        name: "Aplicación",
        detail: "Casos de uso y DTOs tipados que fijan el contrato de datos con el frontend."
      },
      {
        name: "Dominio",
        detail: "Entidades, value objects y servicios de dominio sin dependencias del framework."
      },
      {
        name: "Infraestructura",
        detail: "Modelos Eloquent, repositorios y servicios externos (IA, notificaciones, almacenamiento)."
      },
      {
        name: "Datos",
        detail: "MySQL, colas de trabajo y almacenamiento de archivos."
      }
    ],
    diagramCaption:
      "Las dependencias apuntan hacia el dominio: la infraestructura implementa las interfaces definidas en él. Hay tests de arquitectura que vigilan esas fronteras.",
    stack: {
      title: "Stack tecnológico",
      items: [
        { technology: "PHP 8.4 / Laravel 13", usage: "Backend y reglas de negocio" },
        { technology: "Inertia.js", usage: "Comunicación entre backend y frontend" },
        { technology: "React 18 / TypeScript", usage: "Interfaz de usuario tipada" },
        { technology: "Tailwind CSS + shadcn/ui", usage: "Sistema de componentes y estilos" },
        { technology: "MySQL", usage: "Persistencia de datos" },
        { technology: "Sesiones + Google OAuth", usage: "Autenticación de usuarios" },
        { technology: "Railway", usage: "Aplicación, scheduler y worker de colas" },
        { technology: "Aiven", usage: "Base de datos MySQL gestionada" },
        { technology: "Pest + Vitest", usage: "Tests de backend y frontend" }
      ]
    },
    decisions: {
      title: "Decisiones de arquitectura",
      items: [
        {
          title: "Arquitectura en capas",
          description:
            "El dominio no depende de Laravel ni de la base de datos. Hay tests de arquitectura que comprueban automáticamente que esas fronteras se respetan."
        },
        {
          title: "Casos de uso y DTOs",
          description:
            "La lógica de negocio vive en casos de uso; los controladores solo validan, delegan y renderizan. Los DTOs tipados definen qué datos recibe el frontend."
        },
        {
          title: "Puntuación como libro de eventos",
          description:
            "Cada punto se guarda como un evento de puntuación inmutable y las clasificaciones se derivan de él, de modo que el histórico se puede recalcular."
        },
        {
          title: "Reglas de puntuación configurables",
          description:
            "Cada liga usa un sistema de puntuación con reglas por tipo, dificultad y posición. El motor de puntuación no tiene los puntos escritos en el código."
        },
        {
          title: "Puertos y adaptadores",
          description:
            "Las integraciones externas —predicciones con IA, datos de carreras o almacenamiento— se declaran como interfaces en el dominio y se resuelven en infraestructura."
        },
        {
          title: "Ciclo de vida automatizado",
          description:
            "Un scheduler sella los pronósticos y arranca las etapas cada cinco minutos, y un worker procesa las colas de correos y notificaciones."
        },
        {
          title: "Calidad en integración continua",
          description:
            "Cinco jobs en GitHub Actions: estilo, tipado, tests de backend sobre MySQL, tests de frontend y build."
        }
      ]
    },
    quality:
      "El proyecto cuenta con alrededor de 350 tests de backend (Pest) y 52 tests de frontend (Vitest)."
  },

  results: {
    title: "Resultados",
    intro:
      "El proyecto pasó de una porra entre amigos a una plataforma con competiciones oficiales y usuarios que repiten.",
    metrics: [
      {
        value: "24",
        label: "usuarios activos",
        description: "durante la Vuelta a España 2026, segunda competición oficial disputada en Pedales"
      },
      {
        value: "32",
        label: "usuarios activos únicos",
        description: "durante la temporada 2027"
      },
      {
        value: "29",
        label: "competiciones oficiales",
        description: "creadas para la temporada 2027"
      }
    ],
    paragraphs: [
      "En 2026 la aplicación acogió cuatro competiciones oficiales: Tour de Francia, Vuelta a España, Campeonato del Mundo e Il Lombardia.",
      "Cada competición ha ido ampliando el alcance del producto, hasta cubrir distintos formatos de carrera y una clasificación de temporada."
    ]
  },

  nextSteps: {
    title: "Próximos pasos",
    intro: "Pedales es un producto vivo: la aplicación y el código siguen evolucionando.",
    items: [
      {
        title: "Sistema de puntuación v2",
        paragraphs: [
          "El sistema de puntuación actual ya permite configurar reglas por liga. La nueva versión busca un equilibrio más claro entre accesibilidad y profundidad: premiar el conocimiento sin penalizar en exceso los pequeños errores.",
          "El diseño da más peso a las grandes vueltas y a los monumentos, sitúa las vueltas de una semana en un punto intermedio, mantiene relevantes las clásicas y añade bonificaciones por aciertos perfectos. Está documentado y pendiente de implementación."
        ],
        groups: null,
        note: null
      },
      {
        title: "Temporada 2027",
        paragraphs: [
          "El calendario de la temporada ya está preparado con 29 competiciones oficiales, cada una con su liga oficial."
        ],
        image: "/pedales/season-2027.webp",
        imageAlt: "Pantalla de la temporada 2027 en Pedales con las competiciones oficiales",
        caption: "La temporada 2027 en la aplicación",
        width: 1707,
        height: 1285,
        imageClass: null,
        groups: [
          {
            name: "Grandes vueltas",
            competitions: [
              { name: "Giro d'Italia", date: "8–30 may" },
              { name: "Tour de France", date: "2–25 jul" },
              { name: "Vuelta a España", date: "4–24 sep" }
            ]
          },
          {
            name: "Vueltas de una semana",
            competitions: [
              { name: "Paris-Nice", date: "7–14 mar" },
              { name: "Tirreno-Adriatico", date: "8–14 mar" },
              { name: "Volta a Catalunya", date: "22–28 mar" },
              { name: "Itzulia Basque Country", date: "5–10 abr" },
              { name: "Tour de Romandie", date: "27 abr – 2 may" },
              { name: "Tour Auvergne - Rhône-Alpes", date: "6–13 jun" },
              { name: "Tour de Suisse", date: "16–20 jun" }
            ]
          },
          {
            name: "Monumentos",
            competitions: [
              { name: "Milano-SanRemo", date: "20 mar" },
              { name: "Ronde van Vlaanderen", date: "4 abr" },
              { name: "Paris-Roubaix", date: "11 abr" },
              { name: "Liège-Bastogne-Liège", date: "25 abr" },
              { name: "Il Lombardia", date: "9 oct" }
            ]
          },
          {
            name: "Campeonatos",
            competitions: [
              { name: "European Championships", date: "8–12 sep" },
              { name: "World Championships", date: "19–26 sep" }
            ]
          },
          {
            name: "Clásicas",
            competitions: [
              { name: "Omloop Het Nieuwsblad", date: "27 feb" },
              { name: "Strade Bianche", date: "6 mar" },
              { name: "E3 Classic", date: "26 mar" },
              { name: "Gent-Wevelgem", date: "28 mar" },
              { name: "Dwars door Vlaanderen", date: "31 mar" },
              { name: "Amstel Gold Race", date: "18 abr" },
              { name: "La Flèche Wallonne", date: "21 abr" },
              { name: "Eschborn-Frankfurt", date: "1 may" },
              { name: "San Sebastian", date: "31 jul" },
              { name: "Bretagne Classic", date: "22 ago" },
              { name: "GP Québec", date: "10 sep" },
              { name: "GP Montréal", date: "12 sep" }
            ]
          }
        ],
        note: "Fechas del calendario cargado en la aplicación. Las de los campeonatos son provisionales."
      },
      {
        title: "Comunidad",
        paragraphs: [
          "En 2026 conseguí que tanto aficionados al ciclismo como jugadores recreacionales que no saben mucho de este deporte pudieran competir y pasárselo bien.",
          "El reto ahora es seguir creciendo sin que Pedales se convierta en algo ultraespecializado que solo llame la atención de un grupo reducido de gente: mantener la profundidad para quien sabe y una experiencia accesible para quien solo quiere jugar con sus amigos."
        ],
        groups: null,
        note: null
      }
    ]
  },

  cta: {
    title: "¿Te animas a competir?",
    description: "Entra en Pedales, únete a la competición de la temporada y haz tus pronósticos.",
    button: "Ir a Pedales",
    url: "https://cycling-fantasy-game-production.up.railway.app/"
  }
};
