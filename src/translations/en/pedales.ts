export const pedales = {
  back: "Back to projects",
  label: "Personal project · In production",

  meta: {
    title: "Pedales — Predictor Cycling | Product case study",
    description:
      "Pedales case study: a fantasy cycling platform built with Laravel and React. Origin, evolution, features, architecture and real results.",
    socialTitle: "Pedales — Predictor Cycling | Case study",
    socialDescription:
      "From a pool between friends to a fantasy cycling platform with 29 official competitions. Laravel, React, Inertia and MySQL."
  },

  nav: {
    hero: "Overview",
    origin: "Origin",
    evolution: "Evolution",
    features: "Features",
    architecture: "Architecture",
    results: "Results",
    nextSteps: "Next steps",
    cta: "Try Pedales"
  },

  hero: {
    badges: ["Personal project", "Product in production"],
    name: "Pedales",
    claim: "Predictor Cycling",
    description:
      "A cycling prediction platform: users join leagues, predict every stage and compete in classifications across the whole season.",
    ctaLabel: "Try Pedales",
    ctaUrl: "https://cycling-fantasy-game-production.up.railway.app/",
    image: "/pedales-hero.webp",
    imageAlt: "Pedales visual identity over a mountain road at sunset",
    metrics: [
      { value: "24", label: "active users", note: "Vuelta a España 2026" },
      { value: "32", label: "unique active users", note: "2027 season" },
      { value: "29", label: "official competitions", note: "2027 season" }
    ]
  },

  origin: {
    title: "Where the idea came from",
    paragraphs: [
      "The week before the <strong>2026 Tour de France</strong> I wanted to organise a small prediction pool between a few friends. I decided to digitise it so everyone could enter their predictions and check results and classifications in real time.",
      "That is how <strong>Pedales</strong> was born. It was not an academic exercise: it was a real need from a cycling fan who wanted to play with his friends.",
      "The first version was much simpler and focused on that initial experience: one league, stage predictions and a classification that updated with the results.",
      "Over time the product evolved: one-week stage races, grand tours, one-day classics, championships and other competition formats, with a system for predictions, scoring and classifications.",
      "The goal went from organising a small competition between friends to building a <strong>fantasy cycling</strong> platform that can be used across the whole cycling season."
    ],
    image: "/pedales/landing-mobile.webp",
    imageAlt: "Pedales landing screen on a mobile phone",
    caption: "The application in production, seen from a mobile phone"
  },

  evolution: {
    title: "Product evolution",
    intro: "The product was not designed all at once: every stage responded to what the previous competition asked for.",
    items: [
      {
        period: "June 2026",
        title: "First version: the Tour de France pool",
        description:
          "A league between friends for the 2026 Tour de France, with stage predictions and a classification. The first commit in the repository is dated 17 June 2026.",
        image: null,
        imageAlt: null,
        caption: null,
        pending: "Pending capture: interface of the first version"
      },
      {
        period: "August – September 2026",
        title: "Second stage: the Vuelta a España",
        description:
          "The second official competition held on Pedales, with 24 active users, on the application already deployed on Railway.",
        image: null,
        imageAlt: null,
        caption: null,
        pending: "Pending capture: Vuelta a España 2026 screen"
      },
      {
        period: "2027 season",
        title: "A platform for the whole season",
        description:
          "29 official competitions created for the 2027 season and 32 unique active users. The product covers grand tours, one-week tours, monuments, classics and championships.",
        image: "/pedales/landing-calendar.webp",
        imageAlt: "Season competition calendar in Pedales",
        caption: "Competition calendar in the application",
        pending: null
      }
    ]
  },

  features: {
    title: "Main features",
    intro: "Features verified against the application in production and the project code.",
    items: [
      {
        title: "Creating and joining leagues",
        description:
          "Every competition has its official league, which any user can join. Users can also create their own leagues and share them with an invitation code.",
        points: [
          "Official leagues per competition",
          "Private leagues with an invitation code",
          "Player limit per league"
        ],
        image: "/pedales/landing-how.webp",
        imageAlt: "Application section explaining how Pedales works",
        caption: "How Pedales works, in the application in production",
        pending: null
      },
      {
        title: "Prediction system",
        description:
          "Users predict every stage and, before the race, the final result. Predictions are sealed before the start and nobody can see them until the stage begins.",
        points: [
          "Per stage: podium, positions, leader and most combative rider",
          "Pre-race: general classification Top 5, jerseys and teams",
          "AI-generated prediction proposal"
        ],
        image: "/pedales/member-profile.webp",
        imageAlt: "A participant profile in Pedales with stages, correct predictions, points and the breakdown of their best stage",
        caption: "A participant profile: stages, correct predictions, points and the breakdown of their best stage",
        width: 622,
        height: 1286,
        imageClass: "max-w-[300px] mx-auto",
        pending: null
      },
      {
        title: "Different race formats",
        description:
          "The product distinguishes competition and stage types, and adapts scoring to each format.",
        points: [
          "Grand tours, one-week tours, monuments, classics and championships",
          "Flat, mountain, hill stages, time trials and rest days",
          "Different scoring systems depending on the competition type"
        ],
        image: "/pedales/landing-hero.webp",
        imageAlt: "Pedales landing screen with the season competitions",
        caption: "Season competitions in the application",
        pending: null
      },
      {
        title: "Classifications and scoring",
        description:
          "Every point earned is recorded as a score event, and classifications are calculated from those events.",
        points: [
          "General and per-stage classification inside each league",
          "Season classification: overall, by specialty and by competition",
          "Configurable scoring rules, with partial hits"
        ],
        image: "/pedales/season-classification-mobile.webp",
        imageAlt: "2026 season general classification in Pedales, seen from a mobile phone",
        caption: "2026 season general classification in the application",
        width: 614,
        height: 1252,
        imageClass: "max-w-[300px] mx-auto",
        pending: null
      },
      {
        title: "Results tracking",
        description:
          "Stage results are loaded into the application and update scores, classifications and league activity.",
        points: [
          "Stage results and final classifications",
          "League activity and notifications",
          "Badges for participation and wins"
        ],
        image: "/pedales/league-classification.webp",
        imageAlt: "League classification and recent activity in Pedales",
        caption: "League classification and recent activity",
        width: 1253,
        height: 1289,
        imageClass: null,
        pending: null
      }
    ]
  },

  architecture: {
    title: "Architecture and technology",
    intro:
      "Pedales is built with a layered architecture that separates presentation, application, domain and infrastructure. The goal is that business rules do not depend on the framework or the database.",
    layers: [
      {
        name: "Frontend",
        detail: "React 18, TypeScript, Tailwind CSS and Inertia.js on top of custom components."
      },
      {
        name: "Presentation",
        detail: "Controllers and Form Requests: they validate input, delegate logic and render the page."
      },
      {
        name: "Application",
        detail: "Use cases and typed DTOs that define the data contract with the frontend."
      },
      {
        name: "Domain",
        detail: "Entities, value objects and domain services with no framework dependencies."
      },
      {
        name: "Infrastructure",
        detail: "Eloquent models, repositories and external services (AI, notifications, storage)."
      },
      {
        name: "Data",
        detail: "MySQL, job queues and file storage."
      }
    ],
    diagramCaption:
      "Dependencies point towards the domain: infrastructure implements the interfaces defined there. Architecture tests guard those boundaries.",
    stack: {
      title: "Tech stack",
      items: [
        { technology: "PHP 8.4 / Laravel 13", usage: "Backend and business rules" },
        { technology: "Inertia.js", usage: "Communication between backend and frontend" },
        { technology: "React 18 / TypeScript", usage: "Typed user interface" },
        { technology: "Tailwind CSS + shadcn/ui", usage: "Component system and styling" },
        { technology: "MySQL", usage: "Data persistence" },
        { technology: "Sessions + Google OAuth", usage: "User authentication" },
        { technology: "Railway", usage: "Application, scheduler and queue worker" },
        { technology: "Aiven", usage: "Managed MySQL database" },
        { technology: "Pest + Vitest", usage: "Backend and frontend tests" }
      ]
    },
    decisions: {
      title: "Architecture decisions",
      items: [
        {
          title: "Layered architecture",
          description:
            "The domain does not depend on Laravel or the database. Architecture tests automatically check that those boundaries are respected."
        },
        {
          title: "Use cases and DTOs",
          description:
            "Business logic lives in use cases; controllers only validate, delegate and render. Typed DTOs define which data the frontend receives."
        },
        {
          title: "Scoring as an event ledger",
          description:
            "Every point is stored as an immutable score event and classifications are derived from it, so the whole history can be recalculated."
        },
        {
          title: "Configurable scoring rules",
          description:
            "Each league uses a scoring system with rules by type, difficulty and position. The scoring engine has no points hardcoded."
        },
        {
          title: "Ports and adapters",
          description:
            "External integrations —AI predictions, race data or storage— are declared as interfaces in the domain and resolved in infrastructure."
        },
        {
          title: "Automated race lifecycle",
          description:
            "A scheduler seals predictions and starts stages every five minutes, and a worker processes email and notification queues."
        },
        {
          title: "Quality in continuous integration",
          description:
            "Five jobs in GitHub Actions: style, typing, backend tests against MySQL, frontend tests and build."
        }
      ]
    },
    quality:
      "The project has around 350 backend tests (Pest) and 52 frontend tests (Vitest)."
  },

  results: {
    title: "Results",
    intro:
      "The project went from a pool between friends to a platform with official competitions and returning users.",
    metrics: [
      {
        value: "24",
        label: "active users",
        description: "during the Vuelta a España 2026, the second official competition held on Pedales"
      },
      {
        value: "32",
        label: "unique active users",
        description: "during the 2027 season"
      },
      {
        value: "29",
        label: "official competitions",
        description: "created for the 2027 season"
      }
    ],
    paragraphs: [
      "In 2026 the application hosted four official competitions: Tour de France, Vuelta a España, World Championship and Il Lombardia.",
      "Every competition has expanded the scope of the product, until it covered different race formats and a season classification."
    ]
  },

  nextSteps: {
    title: "Next steps",
    intro: "Pedales is a living product: the application and the code keep evolving.",
    items: [
      {
        title: "Scoring system v2",
        paragraphs: [
          "The current scoring system already allows configurable rules per league. The new version aims for a clearer balance between accessibility and depth: rewarding knowledge without over-penalising small mistakes.",
          "The design gives more weight to grand tours and monuments, places one-week tours in between, keeps classics relevant and adds bonuses for perfect hits. It is documented and pending implementation."
        ],
        groups: null,
        note: null
      },
      {
        title: "2027 season",
        paragraphs: [
          "The season calendar is already prepared with 29 official competitions, each with its official league."
        ],
        image: "/pedales/season-2027.webp",
        imageAlt: "2027 season screen in Pedales with the official competitions",
        caption: "The 2027 season in the application",
        width: 1707,
        height: 1285,
        imageClass: null,
        groups: [
          {
            name: "Grand tours",
            competitions: [
              { name: "Giro d'Italia", date: "8–30 May" },
              { name: "Tour de France", date: "2–25 Jul" },
              { name: "Vuelta a España", date: "4–24 Sep" }
            ]
          },
          {
            name: "One-week tours",
            competitions: [
              { name: "Paris-Nice", date: "7–14 Mar" },
              { name: "Tirreno-Adriatico", date: "8–14 Mar" },
              { name: "Volta a Catalunya", date: "22–28 Mar" },
              { name: "Itzulia Basque Country", date: "5–10 Apr" },
              { name: "Tour de Romandie", date: "27 Apr – 2 May" },
              { name: "Tour Auvergne - Rhône-Alpes", date: "6–13 Jun" },
              { name: "Tour de Suisse", date: "16–20 Jun" }
            ]
          },
          {
            name: "Monuments",
            competitions: [
              { name: "Milano-SanRemo", date: "20 Mar" },
              { name: "Ronde van Vlaanderen", date: "4 Apr" },
              { name: "Paris-Roubaix", date: "11 Apr" },
              { name: "Liège-Bastogne-Liège", date: "25 Apr" },
              { name: "Il Lombardia", date: "9 Oct" }
            ]
          },
          {
            name: "Championships",
            competitions: [
              { name: "European Championships", date: "8–12 Sep" },
              { name: "World Championships", date: "19–26 Sep" }
            ]
          },
          {
            name: "Classics",
            competitions: [
              { name: "Omloop Het Nieuwsblad", date: "27 Feb" },
              { name: "Strade Bianche", date: "6 Mar" },
              { name: "E3 Classic", date: "26 Mar" },
              { name: "Gent-Wevelgem", date: "28 Mar" },
              { name: "Dwars door Vlaanderen", date: "31 Mar" },
              { name: "Amstel Gold Race", date: "18 Apr" },
              { name: "La Flèche Wallonne", date: "21 Apr" },
              { name: "Eschborn-Frankfurt", date: "1 May" },
              { name: "San Sebastian", date: "31 Jul" },
              { name: "Bretagne Classic", date: "22 Aug" },
              { name: "GP Québec", date: "10 Sep" },
              { name: "GP Montréal", date: "12 Sep" }
            ]
          }
        ],
        note: "Dates from the calendar loaded in the application. Championship dates are provisional."
      },
      {
        title: "Community",
        paragraphs: [
          "In 2026 I managed to get both cycling fans and recreational players who do not know much about the sport to compete and have a good time.",
          "The challenge now is to keep growing without turning Pedales into something ultra-specialised that only appeals to a small group of people: keeping depth for those who know, and an accessible experience for those who just want to play with their friends."
        ],
        groups: null,
        note: null
      }
    ]
  },

  cta: {
    title: "Fancy competing?",
    description: "Enter Pedales, join the season competition and make your predictions.",
    button: "Go to Pedales",
    url: "https://cycling-fantasy-game-production.up.railway.app/"
  }
};
