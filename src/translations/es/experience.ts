export const experience = {
  back: "Volver a inicio",

  header: {
    title: "Experiencia",
    description:
      "Mi trayectoria profesional combina desarrollo backend con más de 10 años de experiencia en otros campos profesionales que ayudaron a formar mi mentalidad de resolución de problemas."
  },

  experiences: [
    {
      slug: "finizens",
      date: "2026 — Presente",
      title: "Desarrollador Senior FullStack en Finizens",
      description: [
        "Desarrollo y evolución de soluciones Full Stack para una plataforma de inversión digital, con especial foco en backend. Participo en el diseño arquitectónico y desarrollo de soluciones utilizando Symfony y Angular, trabajando con MySQL y Docker.",
        "Mi trabajo está orientado a construir software robusto, escalable y mantenible, contribuyendo a la evolución tecnológica de la plataforma."
      ],
      metrics: [
        {
          label: "Activos",
          value: "+659 Millones €",
          caption: "Gestionados y asesorados en 2026"
        },
        {
          label: "Clientes",
          value: "26.080+",
          caption: "Éxito reconocido"
        },
        {
          label: "Excelencia",
          value: "15",
          caption: "Premios desde 2015"
        }
      ],
      companyName: "Finizens",
      companyUrl: "https://finizens.com/",
      logo: "/logos/finizens.svg",
      logoClass: "h-6",
      skills: ["PHP", "Symfony", "Angular", "MySQL", "Docker", "Arquitectura"],
      size: "full"
    },
    {
      slug: "backend-developer",
      date: "2023 — 2026",
      title: "Desarrollador FullStack en MrPlan",
      description:
        "Desarrollador full-stack principalmente enfocado en arquitectura backend e integraciones de APIs.",
      companyName: "MisterPlan",
      companyUrl: "https://misterplan.com/es",
      logo: "/logos/mrplan.webp",
      logoClass: "h-10",
      logoInvertInDark: true,
      points: [
        "Integraciones de APIs con plataformas externas",
        "Desarrollo backend con PHP",
        "Mantenimiento y evolución de sistemas heredados",
        "Trabajo en sistemas de producción críticos para el negocio"
      ],
      skills: ["PHP", "MySQL", "APIs", "Integraciones", "Arquitectura"],
      size: "large"
    },
    {
      slug: "previous-experience",
      date: "2010 - 2023",
      title: "Experiencia anterior",
      description:
        "Más de 10 años de experiencia en otros campos profesionales que ayudaron a formar mi mentalidad de resolución de problemas.",
      skills: ["Resolución de problemas", "Responsabilidad", "Pensamiento analítico"],
      size: "normal"
    }
  ]
};
