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
      description:
        "FullStack developer with a backend focus at an investment robo-advisor, contributing to solution architecture with Symfony, Angular, MySQL and Docker.",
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
      skills: ["Symfony", "Angular", "MySQL", "Architecture", "Docker"],
      size: "full"
    },
    {
      slug: "backend-developer",
      date: "2024 — 2026",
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
