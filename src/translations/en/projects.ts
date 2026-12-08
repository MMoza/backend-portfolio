export const projectsPage = {
  title: "Projects",
  description:
    "Experiments and projects focused on backend architecture, system evolution and software design decisions.",

  back: "Back to home",

  sections: {
    backend: {
      title: "Backend Projects",
      description: "Server-side architecture, APIs and system design experiments."
    },
    web: {
      title: "Web & Full-Stack Projects",
      description: "Complete web applications and interactive interfaces."
    }
  },

  items: {
    "auth-package": {
      title: "php-auth",
      tagline: "Authentication for PHP without depending on a framework.",
      description:
        "A core with no infrastructure dependencies, adapters for PDO, Laravel and Symfony, and an OpenID Connect client with full ID Token validation.",
      highlights: ["5 packages", "26 ADRs", "PHPStan max"]
    },

    "reservations-app": {
      title: "Accommodation reservations",
      tagline: "Technical test for MisterPlan: reservations API and panel with no framework.",
      description:
        "Plain PHP, Twig and vanilla JavaScript with a hexagonal-lite architecture, state machine and transactional audit.",
      highlights: ["No framework", "36 tests", "PHPUnit"]
    },

    "pedales": {
      title: "Pedales",
      tagline: "Predict every stage, compete with your friends and climb the classification.",
      description:
        "Fantasy cycling with leagues, stage predictions and season classifications, deployed on Railway.",
      highlights: ["29 official competitions", "32 unique users", "Laravel + React"]
    },

    "architecture-comparison": {
      title: "Architecture Comparison Lab",
      description:
        "Experiment comparing multiple backend architectures and how they evolve as domain complexity increases."
    },

    "api-benchmark": {
      title: "API Architecture Benchmark",
      description:
        "Comparison of API implementations using native PHP, Symfony and Laravel analysing complexity and maintainability."
    },

    "patterns-playground": {
      title: "Design Patterns Playground",
      description:
        "Practical exploration of backend design patterns applied to real business rules and domain modelling."
    },

    "randomuser-technical-test": {
      title: "First Technical Test",
      description:
        "This project represents the technical test I completed during the selection process for my first professional role as a web developer."
    },

    "laravel-ddd": {
      title: "Laravel DDD Package",
      description:
        "Composer package that converts Laravel's default MVC scaffolding into a DDD structure. Includes CLI commands, AGENTS.md for AI agent integration, and comprehensive documentation."
    },

    "design-antipatterns": {
      title: "Design Antipatterns Catalog",
      description:
        "A comprehensive catalog identifying over 100 design antipatterns and bad practices, each with practical solutions and best practice alternatives."
    },

    "milon-ai": {
      title: "milonAI",
      description:
        "Web portal with an integrated AI chat powered by Gemini Nano via Prompt API. Simulates a real AI chat interface and is fully functional."
    },

    "mmodula": {
      title: "mmodula",
      description:
        "Modular platform for freelancers and small businesses. Includes invoicing with Verifactu and blockchain, plus HR module with time tracking and blockchain compliance. Designed to be extensible with business-specific modules."
    },

    "social-drum": {
      title: "Social Drum",
      description:
        "Web application built with React and Laravel that connects to an electronic drum kit via MIDI interface. Plays sheet music and aims to become a Guitar Hero-style game for drummers."
    },

    "pura-vida": {
      title: "Pura Vida",
      description:
        "Restaurant website for Pura Vida - Piscinas Bar. Features a dynamic menu powered by Google Sheets API, allowing the venue to update their offerings directly."
    }
  }
};