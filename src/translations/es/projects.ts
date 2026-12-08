export const projectsPage = {
  title: "Proyectos",
  description:
    "Experimentos y proyectos centrados en arquitectura backend, evolución de sistemas y decisiones de diseño de software.",

  back: "Volver al inicio",

  sections: {
    backend: {
      title: "Proyectos Backend",
      description: "Arquitectura del lado del servidor, APIs y experimentos de diseño de sistemas."
    },
    web: {
      title: "Proyectos Web y Full-Stack",
      description: "Aplicaciones web completas e interfaces interactivas."
    }
  },

  items: {
    "auth-package": {
      title: "php-auth",
      tagline: "Autenticación para PHP sin depender de un framework.",
      description:
        "Core sin dependencias de infraestructura, adaptadores para PDO, Laravel y Symfony, y cliente OpenID Connect con validación completa del ID Token.",
      highlights: ["5 paquetes", "26 ADRs", "PHPStan max"]
    },

    "reservations-app": {
      title: "Reservas de alojamiento",
      tagline: "Prueba técnica para MisterPlan: API y panel de reservas sin framework.",
      description:
        "PHP nativo, Twig y JavaScript vanilla con arquitectura hexagonal-lite, máquina de estados y auditoría transaccional.",
      highlights: ["Sin framework", "36 tests", "PHPUnit"]
    },

    "pedales": {
      title: "Pedales",
      tagline: "Predice cada etapa, compite con tus amigos y sube en la clasificación.",
      description:
        "Fantasy cycling con ligas, pronósticos por etapa y clasificaciones de temporada, desplegado en Railway.",
      highlights: ["29 competiciones oficiales", "32 usuarios únicos", "Laravel + React"]
    },

    "architecture-comparison": {
      title: "Laboratorio de Comparación de Arquitecturas",
      description:
        "Experimento que compara distintas arquitecturas backend y cómo evolucionan a medida que aumenta la complejidad del dominio."
    },

    "api-benchmark": {
      title: "Benchmark de Arquitecturas de API",
      description:
        "Comparación de implementaciones de API usando PHP nativo, Symfony y Laravel analizando complejidad y mantenibilidad."
    },

    "patterns-playground": {
      title: "Laboratorio de Patrones de Diseño",
      description:
        "Exploración práctica de patrones de diseño backend aplicados a reglas de negocio reales y modelado de dominio."
    },

    "randomuser-technical-test": {
      title: "Primera Prueba Técnica",
      description:
        "Proyecto realizado durante el proceso de selección para mi primer puesto profesional como desarrollador web."
    },

    "laravel-ddd": {
      title: "Paquete Laravel DDD",
      description:
        "Paquete de Composer que convierte la estructura MVC por defecto de Laravel en una arquitectura DDD. Incluye comandos CLI, AGENTS.md para integración con agentes IA y documentación completa."
    },

    "design-antipatterns": {
      title: "Catálogo de Antipatrones de Diseño",
      description:
        "Un catálogo exhaustivo que identifica más de 100 antipatrones de diseño y malas prácticas, cada uno con soluciones prácticas y alternativas basadas en buenas prácticas."
    },

    "milon-ai": {
      title: "milonAI",
      description:
        "Portal web con un chat de IA integrado impulsado por Gemini Nano a través de Prompt API. Simula una interfaz de chat IA real y es totalmente funcional."
    },

    "mmodula": {
      title: "mmodula",
      description:
        "Plataforma modular para autónomos y pequeños negocios. Incluye módulo de facturación con Verifactu y blockchain, y módulo de RRHH con control de fichajes y cumplimiento normativo mediante blockchain. Diseñada para ser extensible con módulos específicos por tipo de negocio."
    },

    "social-drum": {
      title: "Social Drum",
      description:
        "Aplicación web construida con React y Laravel que se conecta a una batería electrónica mediante interfaz MIDI. Reproduce partituras y tiene como objetivo convertirse en un juego estilo Guitar Hero para bateristas."
    },

    "pura-vida": {
      title: "Pura Vida",
      description:
        "Web del restaurante Pura Vida - Piscinas Bar. Incluye una carta dinámica conectada a Google Sheets API, permitiendo que el local actualice su oferta directamente."
    }
  }
};