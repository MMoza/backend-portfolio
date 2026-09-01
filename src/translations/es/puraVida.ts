export const puraVida = {
  back: "Volver a proyectos",
  title: "Pura Vida",
  subtitle: "Web de restaurante para Pura Vida - Piscinas Bar con menú dinámico impulsado por Google Sheets API",

  sections: [
    {
      id: "requirements",
      type: "text",
      title: "Requisitos",
      paragraphs: [
        "La idea principal detrás del proyecto <strong>Pura Vida</strong> era proporcionar al restaurante una carta dinámica y siempre actualizada accesible mediante <strong>código QR</strong>. La gerencia necesitaba la capacidad de añadir o retirar platos, promocionar ofertas, anunciar nuevos productos y ajustar precios en tiempo real sin depender de un desarrollador para cada cambio.",
        "La solución tenía que ser lo suficientemente sencilla para que el personal no técnico pudiera gestionarla de forma independiente, lo suficientemente fiable para funcionar durante las horas punta y accesible para los clientes en cualquier dispositivo."
      ]
    },
    {
      id: "proposed-solution",
      type: "text",
      title: "Solución Propuesta",
      paragraphs: [
        "Como desarrollador orientado principalmente al <strong>backend</strong>, creo que hay que saber elegir la mejor opción posible para cada proyecto. Desplegar un backend mínimo para algo tan simple, en lo que tan solamente interactuarían desde la gerencia del restaurante, lo consideré una <strong>mala idea</strong> desde el principio.",
        "Tras investigar alternativas, encontré que la <strong>API de Google Sheets</strong> era una excelente opción. Es familiar para el personal del restaurante, mucho menos costosa de desarrollar que un backend personalizado y prácticamente <strong>cero coste de mantenimiento</strong>. La interfaz de hoja de cálculo no requiere formación y los cambios se propagan a la web al instante.",
        "Además, ya que íbamos a desplegar un pequeño proyecto web con la carta, propuse la creación de una <strong>web de presentación mínima</strong> del local con datos básicos de contacto y fotos que muestren el ambiente y la decoración. Esto convirtió una simple página de carta en una <strong>presencia digital completa</strong> para el restaurante."
      ]
    },
    {
      id: "ui-ux",
      type: "group",
      title: "UI/UX",
      children: [
        {
          id: "ui-ux-hero",
          type: "image-right",
          title: "Hero",
          text: "La página está diseñada para que cualquier visitante pueda realizar la acción que busca <strong>desde el primer segundo</strong>. Todos los elementos importantes del negocio están accesibles directamente desde el hero, eliminando pasos innecesarios y reduciendo la fricción durante la navegación.\n\nLos dos llamados a la acción principales — <strong>Ver carta</strong> y <strong>Reservar mesa</strong> — ocupan una posición destacada y permiten acceder inmediatamente a las funcionalidades más demandadas por los clientes. Esto resulta especialmente relevante en un contexto donde gran parte de las visitas llegan mediante <strong>códigos QR</strong> y esperan encontrar la información en cuestión de segundos.\n\nLa estrategia de diseño prioriza la <strong>conversión y la experiencia de usuario</strong>: menos búsquedas, menos clics y acceso inmediato a todo lo que el restaurante ofrece.",
          image: "/pura-vida-hero.png",
          imageAlt: "Sección hero de Pura Vida mostrando la marca del restaurante y mensaje de bienvenida"
        },
        {
          id: "ui-ux-menu",
          type: "image-left",
          title: "Carta",
          text: "La interfaz de la carta está diseñada para ser <strong>legible en dispositivos móviles</strong>. Los platos están organizados por categorías con tipografía clara, precios e indicadores de disponibilidad. El diseño se adapta con elegancia desde pantallas pequeñas de móvil hasta tablets, asegurando una <strong>experiencia consistente</strong> independientemente del dispositivo.\n\nCada categoría despliega sus platos de forma ordenada, permitiendo al cliente explorar las opciones sin sentirse abrumado. Los indicadores visuales de alérgenos y el sello de carne extremeña aparecen directamente junto a cada plato relevante, facilitando una <strong>toma de decisiones rápida</strong>.\n\nLa navegación por la carta prioriza la <strong>simplicidad y la claridad</strong>: el usuario siempre sabe dónde está, qué está viendo y cómo volver atrás. No hay menús ocultos ni funcionalidades innecesarias — solo lo que el cliente necesita para disfrutar de su experiencia.",
          image: "/pura-vida-menu.png",
          imageAlt: "Visualización de la carta mostrando platos categorizados con precios y descripciones"
        },
        {
          id: "ui-ux-wine",
          type: "image-right",
          title: "Bodega",
          text: "La sección de bodega presenta la selección de vinos del restaurante con <strong>tarjetas visuales para cada referencia</strong>. Cada entrada incluye origen, variedad de uva, notas de cata y sugerencias de maridaje. Esto eleva la experiencia gastronómica ayudando a los clientes a tomar <strong>decisiones informadas</strong> que complementen su comida.",
          image: "/pura-vida-wine.png",
          imageAlt: "Sección de bodega mostrando selecciones de vinos con detalles"
        },
        {
          id: "ui-ux-reservations",
          type: "image-left",
          title: "Reservas",
          text: "La sección de reservas proporciona <strong>información de contacto clara</strong> y anima a los clientes a reservar con antelación. Con botones de llamada a la acción prominentes y datos esenciales como horarios y ubicación, convertir un navegador de carta en una reserva es <strong>natural</strong>.\n\nSe han integrado <strong>todos los métodos de contacto</strong> de forma accesible: WhatsApp para reservas rápidas, llamada directa para consultas inmediatas y email para comunicaciones formales. Cada canal está claramente identificado con iconos reconocibles y textos descriptivos que eliminan cualquier duda sobre cómo proceder.\n\nEsta accesibilidad multi-canal no solo mejora la experiencia del usuario, sino que también contribuye al <strong>SEO local</strong>: los datos de contacto estructurados y visibles ayudan a los motores de búsqueda a entender y posicionar mejor el negocio en resultados locales.",
          image: "/pura-vida-reservations.png",
          imageAlt: "Sección de reservas con información de contacto y detalles de reserva"
        }
      ]
    },
    {
      id: "seo",
      type: "text",
      title: "Estrategia SEO",
      paragraphs: [
        "Aunque el SEO no es mi área principal de experiencia, me lo tomé en serio para este proyecto. Siendo sinceros, no es demasiado difícil competir en posicionamiento con locales de un pueblo de <strong>2.500 habitantes</strong>, pero de igual modo, me lo tomé al <strong>100% en serio</strong> y apliqué las mejores prácticas posibles.",
        "El sitio implementa <strong>estructura HTML5 semántica</strong> con jerarquía de encabezados adecuada, meta descripciones adaptadas a la intención de búsqueda local y etiquetas Open Graph para compartir en redes sociales. La optimización del rendimiento mediante la <strong>generación estática de Astro</strong> asegura tiempos de carga rápidos — un factor crítico en los rankings de búsqueda.",
        "Las consideraciones de SEO local incluyen <strong>marcado de datos estructurados</strong> para la información del negocio del restaurante, datos NAP (Nombre, Dirección, Teléfono) consistentes y diseño <strong>responsive mobile-first</strong>. La propia integración del código QR sirve como puente físico-digital que impulsa tráfico directo, complementando los esfuerzos de búsqueda orgánica.",
        "El resultado es un sitio que no solo se <strong>posiciona bien en búsquedas locales</strong> relevantes, sino que también proporciona una experiencia de calidad que fomenta visitas repetidas y <strong>referencias boca a boca</strong>."
      ]
    },
    {
      id: "impact",
      type: "group",
      title: "Repercusión",
      children: [
        {
          id: "impact-intro",
          type: "text",
          title: "Resumen",
          paragraphs: [
            "La carta en versión web ha gustado mucho a los clientes del local. Se ha conseguido hacer una <strong>interfaz intuitiva</strong> y fácilmente usable en dispositivos móviles, incluso por personas de mayor edad y menor cultura tecnológica.",
            "El sistema de <strong>código QR</strong> ha reducido la necesidad de actualizaciones de cartas impresas, ahorrando costes y asegurando que los clientes vean siempre las ofertas actuales. La capacidad de destacar nuevos productos y promociones ha contribuido directamente a una <strong>mayor visibilidad</strong> de artículos especiales."
          ]
        },
        {
          id: "impact-sections",
          type: "image-right",
          title: "Platos por Secciones",
          text: "La carta está estructurada en <strong>secciones claras</strong> — entrantes, principales, postres y bebidas — facilitando que los clientes naveguen y encuentren lo que buscan. Cada sección es visualmente distinta con un <strong>formato consistente</strong>.",
          image: "/pura-vida-dishes.png",
          imageAlt: "Carta mostrando platos organizados por secciones de categoría"
        },
        {
          id: "impact-meat",
          type: "image-left",
          title: "Sello Carne Extremeña",
          text: "Un sello prominente destaca el compromiso del restaurante de servir <strong>carne 100% extremeña</strong>. Esta insignia de calidad se muestra de forma destacada en los platos relevantes, reforzando la dedicación del restaurante a <strong>ingredientes locales y premium</strong>, diferenciándolo de la competencia.",
          image: "/pura-vida-meat-seal.png",
          imageAlt: "Platos de la carta mostrando el sello de calidad de carne 100% extremeña"
        },
        {
          id: "impact-allergens",
          type: "image-right",
          title: "Alérgenos",
          text: "La información de alérgenos está claramente marcada en cada plato mediante <strong>iconos estandarizados</strong>. Esto asegura que los clientes con restricciones dietéticas puedan identificar rápidamente opciones seguras sin necesidad de preguntar al personal, mejorando tanto la <strong>seguridad como la experiencia gastronómica</strong>.",
          image: "/pura-vida-allergens.png",
          imageAlt: "Platos de la carta con iconos e indicadores de alérgenos claramente visibles"
        },
        {
          id: "impact-offers",
          type: "image-left",
          title: "Productos en Oferta",
          text: "Las ofertas especiales y promociones se destacan con un <strong>tratamiento visual distintivo</strong>: insignias, acentos de color y secciones dedicadas atraen la atención sobre ofertas por tiempo limitado. Esta capacidad dinámica permite al restaurante responder rápidamente a <strong>cambios de inventario o promociones estacionales</strong>.",
          image: "/pura-vida-offers.png",
          imageAlt: "Carta destacando ofertas especiales y artículos promocionales"
        },
        {
          id: "impact-new",
          type: "image-right",
          title: "Nuevos Productos",
          text: "Las nuevas incorporaciones a la carta reciben un <strong>destacado especial</strong> para captar la atención del público. Esta funcionalidad ayuda al restaurante a generar interés en nuevos platos y ofertas estacionales, asegurando que obtengan la visibilidad que merecen sin necesidad de <strong>rediseños de carta impresa</strong>.",
          image: "/pura-vida-new.png",
          imageAlt: "Carta mostrando nuevas incorporaciones de productos destacadas"
        }
      ]
    },
    {
      id: "implementation",
      type: "code",
      title: "Implementación",
      files: [
        {
          name: "menu.ts",
          language: "typescript",
          code: "import { google } from \"googleapis\";\n\nconst sheets = google.sheets({ version: \"v4\" });\n\nexport async function getMenu() {\n  const auth = new google.auth.GoogleAuth({\n    keyFile: \"credentials.json\",\n    scopes: [\"https://www.googleapis.com/auth/spreadsheets.readonly\"],\n  });\n\n  const response = await sheets.spreadsheets.values.get({\n    auth,\n    spreadsheetId: process.env.SHEET_ID,\n    range: \"Menu!A:E\",\n  });\n\n  const rows = response.data.values || [];\n  const headers = rows.shift();\n\n  return rows.map((row) => ({\n    category: row[0],\n    name: row[1],\n    description: row[2],\n    price: row[3],\n    available: row[4] === \"yes\",\n  }));\n}"
        },
        {
          name: "Menu.astro",
          language: "astro",
          code: "---\nimport { getMenu } from \"../lib/menu\";\n\nconst menuItems = await getMenu();\nconst categories = [...new Set(menuItems.map((i) => i.category))];\n---\n\n<div class=\"menu\">\n  {categories.map((category) => (\n    <section class=\"menu-category\">\n      <h2>{category}</h2>\n      <div class=\"menu-grid\">\n        {menuItems\n          .filter((item) => item.category === category && item.available)\n          .map((item) => (\n            <article class=\"menu-item\">\n              <h3>{item.name}</h3>\n              <p>{item.description}</p>\n              <span class=\"price\">{item.price} EUR</span>\n            </article>\n          ))}\n      </div>\n    </section>\n  ))}\n</div>"
        }
      ]
    }
  ]
};
