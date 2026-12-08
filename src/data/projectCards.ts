export type ProjectCardData = {
  slug: string;
  date: string;
  tech: string[];
  github?: string;
  website?: string;
  status: "in_progress" | "finished" | "upcoming";
  image: string;
  width: number;
  height: number;
};

export const backendProjects: ProjectCardData[] = [
  {
    slug: "reservations-app",
    date: "2026",
    tech: ["PHP", "Twig", "MySQL", "Vanilla JS", "PHPUnit"],
    github: "https://github.com/MMoza/reservations-app",
    status: "finished",
    image: "/cards/reservations-app.webp",
    width: 640,
    height: 400
  },
  {
    slug: "auth-package",
    date: "2026",
    tech: ["PHP", "OIDC", "MySQL", "Laravel", "Symfony"],
    github: "https://github.com/MMoza/auth-package",
    status: "in_progress",
    image: "/cards/auth-package.webp",
    width: 640,
    height: 400
  },
  {
    slug: "architecture-comparison",
    date: "2026",
    tech: ["PHP", "Laravel", "Architecture"],
    github: "https://github.com/MMoza/reservations",
    status: "finished",
    image: "/cards/arhitecture-lab.webp",
    width: 640,
    height: 427
  },
  {
    slug: "api-benchmark",
    date: "2026",
    tech: ["PHP", "Symfony", "Laravel", "REST", "API"],
    github: "https://github.com/MMoza/benchmark-api",
    status: "finished",
    image: "/cards/api-benchmark.webp",
    width: 640,
    height: 427
  },
  {
    slug: "patterns-playground",
    date: "2026",
    tech: ["PHP", "Design Patterns"],
    github: "https://github.com/MMoza/design-patterns",
    status: "upcoming",
    image: "/cards/patterns.webp",
    width: 640,
    height: 427
  },
  {
    slug: "randomuser-technical-test",
    date: "2023",
    tech: ["PHP", "Ajax", "JQuery"],
    github: "https://github.com/MMoza/pruebaAjax",
    status: "finished",
    image: "/cards/random-user.webp",
    width: 640,
    height: 427
  },
  {
    slug: "laravel-ddd",
    date: "2025",
    tech: ["PHP", "Laravel", "DDD", "Composer"],
    github: "https://github.com/MMoza/laravel-ddd",
    status: "finished",
    image: "/cards/laravel-ddd.webp",
    width: 640,
    height: 427
  },
  {
    slug: "design-antipatterns",
    date: "2026",
    tech: ["PHP", "Software Design", "Best Practices"],
    github: "https://github.com/MMoza/antipatterns",
    status: "in_progress",
    image: "/cards/antipatterns.webp",
    width: 640,
    height: 427
  }
];

export const webProjects: ProjectCardData[] = [
  {
    slug: "pedales",
    date: "2026",
    tech: ["Laravel", "React", "TypeScript", "MySQL", "Railway"],
    website: "https://cycling-fantasy-game-production.up.railway.app/",
    status: "in_progress",
    image: "/cards/pedales-hero.webp",
    width: 640,
    height: 383
  },
  {
    slug: "pura-vida",
    date: "2025",
    tech: ["Astro", "Google Sheets API", "Tailwind"],
    website: "https://pura-vida-web.vercel.app/",
    status: "finished",
    image: "/cards/pura-vida-v2.webp",
    width: 640,
    height: 427
  },
  {
    slug: "social-drum",
    date: "2026",
    tech: ["React", "Laravel", "MIDI", "Web Audio API"],
    website: "https://drum-trainer-orpin.vercel.app",
    status: "in_progress",
    image: "/cards/social-drum-v2.webp",
    width: 640,
    height: 427
  },
  {
    slug: "mmodula",
    date: "2025",
    tech: ["Modular Architecture", "Verifactu", "Blockchain", "HR"],
    website: "https://mmodula.example.com",
    status: "in_progress",
    image: "/cards/mmodula-v2.webp",
    width: 640,
    height: 427
  },
  {
    slug: "milon-ai",
    date: "2025",
    tech: ["Astro", "Prompt API", "Gemini Nano", "AI"],
    website: "https://milonai.example.com",
    status: "finished",
    image: "/cards/milon-ai.webp",
    width: 640,
    height: 427
  }
];

/** Number of cards per row that load eagerly with high priority */
export const priorityCards = 3;

/** Card images, used to prefetch them from the home page */
export const cardImages = [...backendProjects, ...webProjects].map(
  (project) => project.image
);
