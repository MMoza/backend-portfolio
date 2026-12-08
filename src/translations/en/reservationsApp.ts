export const reservationsApp = {
  back: "Back to projects",
  label: "Technical test · MisterPlan",

  meta: {
    title: "Accommodation reservations — Technical test (MisterPlan) | Case study",
    description:
      "Case study of the technical test for MisterPlan: a reservations app in plain PHP with Twig, vanilla JavaScript, MySQL and a hexagonal-lite architecture.",
    socialTitle: "Accommodation reservations — Technical test (MisterPlan)",
    socialDescription:
      "Reservations API and panel in plain PHP, no framework: four layers, one port, a state machine and 36 tests."
  },

  nav: {
    hero: "Overview",
    challenge: "The challenge",
    features: "Features",
    architecture: "Architecture",
    security: "Security",
    tests: "Tests",
    nextSteps: "Pending improvements",
    cta: "Repository"
  },

  hero: {
    badges: ["Technical test", "MisterPlan", "No framework"],
    name: "Accommodation reservations",
    claim: "Reservations API and panel in plain PHP",
    description:
      "A reservations management application built without a framework: a plain PHP API, server-side views with Twig and a vanilla JavaScript interface that consumes the API without reloading the page. MySQL as the database and PHPUnit for the tests.",
    ctaLabel: "View repository",
    ctaUrl: "https://github.com/MMoza/reservations-app",
    image: "/reservations/list.webp",
    imageAlt: "Reservations list with filters in the application",
    metrics: [
      { value: "4", label: "layers", note: "Domain, Application, Infrastructure, Presentation" },
      { value: "1", label: "port", note: "ReservationRepositoryInterface" },
      { value: "36", label: "tests", note: "62 assertions" }
    ]
  },

  challenge: {
    title: "The challenge",
    paragraphs: [
      "The technical test asked for an accommodation reservations management application in <strong>PHP without a framework</strong> and with <strong>MySQL</strong> as the database.",
      "The solution covers the full cycle: a list with combinable filters and pagination, a detail view with event history, creation with validation, and confirming or cancelling reservations, all against a <strong>JSON API</strong>."
    ],
    note: "The application is not deployed yet. The repository includes the schema and sample data to run it locally."
  },

  features: {
    title: "Features",
    intro: "Captures taken from the application running locally, with the sample data from the repository.",
    items: [
      {
        title: "List with filters and pagination",
        description:
          "Combinable filters by status, date range with overlap semantics and guest search by name or email, with pagination.",
        points: [
          "14 sample reservations in the seed",
          "Amounts stored as decimal strings on DECIMAL(10,2)"
        ],
        image: "/reservations/list.webp",
        imageAlt: "Reservations list with its filters",
        caption: "Reservations list",
        width: 1440,
        height: 900,
        imageClass: null
      },
      {
        title: "Filtering without reloading the page",
        description:
          "The list repaints on the client when filters change, with a 300 ms debounce and a synchronised URL so the search can be shared or reloaded.",
        points: ["Status, dates and guest can be combined", "URL synchronised with the active filters"],
        image: "/reservations/filters.webp",
        imageAlt: "List filtered by confirmed status and guest",
        caption: "Status and guest filter applied, with the URL synchronised",
        width: 1440,
        height: 900,
        imageClass: null
      },
      {
        title: "Creation with per-field validation",
        description:
          "The form validates on the client and on the server. When the server rejects the request, every error is shown under its own field.",
        points: [
          "Server-side validation of dates, email, lengths and amount",
          "400 response with the per-field detail"
        ],
        image: "/reservations/form-errors.webp",
        imageAlt: "New reservation form with per-field validation errors",
        caption: "Validation errors returned by the server",
        width: 1100,
        height: 406,
        imageClass: null
      },
      {
        title: "Detail with audit history",
        description:
          "Every reservation shows its data and the event timeline: creation and every status change are recorded.",
        points: [
          "Audit event written in the same transaction as the reservation",
          "If the reservation fails, no event is stored, and vice versa"
        ],
        image: "/reservations/detail.webp",
        imageAlt: "Reservation detail with its event history",
        caption: "Reservation detail with its history",
        width: 1440,
        height: 900,
        imageClass: null
      },
      {
        title: "Confirm and cancel",
        description:
          "Status changes can be made from the list or the detail, with confirmation and visual feedback for loading, success and error. The state machine only allows valid transitions.",
        points: [
          "PENDING → CONFIRMED or CANCELLED; CANCELLED is terminal",
          "An invalid transition returns 409 and writes nothing"
        ],
        image: "/reservations/mobile.webp",
        imageAlt: "Reservations list seen from a mobile phone",
        caption: "The list on mobile",
        width: 780,
        height: 1688,
        imageClass: "max-w-[300px] mx-auto"
      }
    ]
  },

  architecture: {
    title: "Architecture",
    intro:
      "Hexagonal-lite: four layers, a single port and no ceremony. The rule is the direction of dependencies: the domain depends on nothing.",
    layers: [
      {
        name: "Presentation",
        detail: "Thin controllers: API (JSON, HTTP codes, Location) and Web (Twig). They translate HTTP into a use case and nothing else."
      },
      {
        name: "Application",
        detail: "Use cases, input validation, DTOs and the persistence port."
      },
      {
        name: "Domain",
        detail: "Entities, enums, state machine and business exceptions. Pure PHP: no PDO, no Twig, no HTTP."
      },
      {
        name: "Infrastructure",
        detail: "Adapters: PDO repository, Request and Response, ExceptionHandler, Twig and environment loading."
      }
    ],
    diagramCaption:
      "Dependencies point towards the domain: infrastructure implements the port defined in the application layer.",
    port: {
      title: "One port, two implementations",
      description:
        "All persistence goes through ReservationRepositoryInterface, with two implementations of the same interface:",
      items: [
        {
          name: "PdoReservationRepository",
          detail: "Production: native prepares, parameter binding and escaped LIKE."
        },
        {
          name: "FakeReservationRepository",
          detail: "Application tests without a database, in milliseconds."
        }
      ]
    },
    api: {
      title: "JSON API",
      items: [
        { method: "GET", path: "/api.php/reservations", detail: "List with filters and pagination" },
        { method: "GET", path: "/api.php/reservations/{id}", detail: "Detail and history" },
        { method: "POST", path: "/api.php/reservations", detail: "Create reservation (201 + Location)" },
        {
          method: "PATCH",
          path: "/api.php/reservations/{id}/status",
          detail: "Confirm or cancel (409 if the transition is not valid)"
        },
        { method: "GET", path: "/api.php/health", detail: "Liveness check without a database" }
      ]
    },
    decisions: {
      title: "Technical decisions",
      items: [
        {
          title: "Hexagonal-lite with one port",
          description:
            "Proportional to the size of the challenge: testable without a database and without ceremony. Both a flat monolith and a full hexagonal design with CQRS or an event bus were discarded."
        },
        {
          title: "Business rules in the entity",
          description:
            "The status transition lives in the entity, not in the database or the controller, and produces the domain 409."
        },
        {
          title: "Manual PDO, no ORM",
          description: "Full control of queries and native server prepares, without emulation."
        },
        {
          title: "Amounts as decimal strings",
          description: "DECIMAL(10,2) in the database and strings in PHP to avoid rounding errors."
        },
        {
          title: "Audit in a table",
          description:
            "Every creation and status change writes a queryable event, in the same transaction as the reservation."
        },
        {
          title: "Twig and progressive JavaScript",
          description:
            "First paint on the server without JavaScript; ES modules enhance the page without breaking if they fail."
        },
        {
          title: "Centralised errors",
          description:
            "A single ExceptionHandler translates every exception into its HTTP code and the same JSON envelope."
        }
      ]
    }
  },

  security: {
    title: "Security",
    intro: "Every input is treated as untrusted.",
    items: [
      {
        title: "SQL injection",
        description:
          "Prepared statements in 100% of the queries; columns, ordering and operators are fixed in the code and only values are bound. The LIKE search text escapes %, _ and backslashes."
      },
      {
        title: "XSS",
        description: "Twig autoescaping on the server and textContent or createElement on the client, never innerHTML."
      },
      {
        title: "CSRF",
        description:
          "Three independent defences on mutations: JSON Content-Type, the X-Requested-With header and Origin checking."
      },
      {
        title: "Dispatch order",
        description:
          "Route (404 or 405) → CSRF (400 or 403) → database connection. An invalid request never reaches MySQL."
      },
      {
        title: "Limits",
        description: "Maximum body of 32 KB and pagination capped at 100 records."
      },
      {
        title: "Headers and paths",
        description:
          "nosniff and no-store on every response; the router resolves realpath inside public/ and the .env file is never served over HTTP."
      }
    ]
  },

  tests: {
    title: "Tests",
    intro:
      "36 tests and 62 assertions, organised as a pyramid anchored to the architecture: each level tests exactly what its layer promises.",
    items: [
      {
        title: "Domain",
        description: "Full transition matrix (9 cases) and enum values. No database."
      },
      {
        title: "Application",
        description:
          "Validator and service with FakeReservationRepository: creation writes its event, a rejected transition changes neither the status nor the events, and nothing is persisted if validation fails."
      },
      {
        title: "Infrastructure",
        description:
          "Read-only integration against MySQL: guest search, combination with status, LIKE escaping and date overlap. It skips itself when there is no database."
      }
    ],
    note: "Domain and application tests run without instantiating PDO or MySQL, and the full suite runs in 0.04 s."
  },

  nextSteps: {
    title: "What I would do with more time",
    intro: "The repository itself documents the pending improvements:",
    items: [
      "Real authentication and authorisation, plus rate limiting",
      "Versioned migrations instead of a single schema.sql",
      "HTTP tests for the endpoints: routes, codes and headers",
      "Continuous integration with GitHub Actions: validation, tests with MySQL, linter and static analysis",
      "Reservation editing and soft deletes, not only status changes",
      "Cursor pagination, list caching and an ETag header"
    ]
  },

  cta: {
    title: "Interested in the code?",
    description:
      "The repository is public: architecture, technical decisions and tests are documented in the README.",
    button: "View repository on GitHub",
    url: "https://github.com/MMoza/reservations-app"
  }
};
