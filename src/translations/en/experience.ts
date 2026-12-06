export const experience = {
  back: "Back to home",

  header: {
    title: "Experience",
    description:
      "My professional background combines backend development with over 10 years of experience in other professional fields that helped shape my problem-solving mindset."
  },

  experiences: [
    {
      slug: "finizens",
      date: "2026 — Present",
      title: "Senior FullStack Developer at Finizens",
      description: [
        "Development and evolution of Full Stack solutions for a digital investment platform, with a strong focus on backend. I take part in the architectural design and development of solutions using Symfony and Angular, working with MySQL and Docker.",
        "My work is aimed at building robust, scalable and maintainable software, contributing to the technological evolution of the platform."
      ],
      metrics: [
        {
          label: "Assets",
          value: "€659M+",
          caption: "Managed and advised in 2026"
        },
        {
          label: "Clients",
          value: "26,080+",
          caption: "Recognised success"
        },
        {
          label: "Excellence",
          value: "15",
          caption: "Awards since 2015"
        }
      ],
      companyName: "Finizens",
      companyUrl: "https://finizens.com/",
      logo: "/logos/finizens.svg",
      logoClass: "h-6",
      skills: ["PHP", "Symfony", "Angular", "MySQL", "Docker", "Architecture"],
      size: "full"
    },
    {
      slug: "backend-developer",
      date: "2023 — 2026",
      title: "FullStack Developer at MrPlan",
      description:
        "Full-stack developer mainly focused on backend architecture and API integrations.",
      companyName: "MisterPlan",
      companyUrl: "https://misterplan.com/es",
      logo: "/logos/mrplan.webp",
      logoClass: "h-10",
      logoInvertInDark: true,
      points: [
        "API integrations with external platforms",
        "Backend development with PHP",
        "Maintaining and evolving legacy systems",
        "Working on business-critical production systems"
      ],
      skills: ["PHP", "MySQL", "APIs", "Integrations", "Architecture"],
      size: "large"
    },
    {
      slug: "previous-experience",
      date: "2010 - 2023",
      title: "Previous experience",
      description:
        "Over 10 years of experience in other professional fields that helped shape my problem-solving mindset.",
      skills: ["Problem solving", "Responsibility", "Analytical thinking"],
      size: "normal"
    }
  ]
};
