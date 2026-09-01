export const puraVida = {
  back: "Back to projects",
  title: "Pura Vida",
  subtitle: "Restaurant website for Pura Vida - Piscinas Bar with a dynamic menu powered by Google Sheets API",

  sections: [
    {
      id: "requirements",
      type: "text",
      title: "Requirements",
      paragraphs: [
        "The core idea behind the Pura Vida project was to provide the restaurant with a dynamic, always-up-to-date menu accessible via QR code. The management needed the ability to add or remove dishes, promote offers, announce new products and adjust prices in real-time without depending on a developer for every change.",
        "The solution had to be simple enough for non-technical staff to manage independently, reliable enough to work during peak hours and accessible to customers on any device."
      ]
    },
    {
      id: "proposed-solution",
      type: "text",
      title: "Proposed Solution",
      paragraphs: [
        "As a developer primarily oriented towards backend systems, I believe in choosing the right tool for each project. Deploying even a minimal backend for something this simple — where only restaurant management would interact with it — felt like the wrong decision from the start.",
        "After researching alternatives, I found Google Sheets API to be an excellent fit. It's familiar to the restaurant staff, far less costly to develop than a custom backend and virtually zero cost to maintain. The spreadsheet interface requires no training and changes propagate to the website instantly.",
        "Additionally, since we were already deploying a small web project for the menu, I proposed creating a minimal presentation website for the venue — including basic contact information, location details and photos that showcase the atmosphere and décor. This turned a simple menu page into a complete digital presence for the restaurant."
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
          text: "The page is designed so that any visitor can perform their <strong>desired action from the very first second</strong>. All key business elements are accessible directly from the hero, eliminating unnecessary steps and reducing friction during navigation.\n\nThe two main calls to action — <strong>View Menu</strong> and <strong>Book a Table</strong> — occupy a prominent position and allow immediate access to the most demanded functionalities. This is especially relevant in a context where most visits arrive via <strong>QR codes</strong> and expect to find information within seconds.\n\nThe design strategy prioritizes <strong>conversion and user experience</strong>: fewer searches, fewer clicks and immediate access to everything the restaurant offers.",
          image: "/pura-vida-hero.png",
          imageAlt: "Pura Vida hero section showing restaurant branding and welcome message"
        },
        {
          id: "ui-ux-menu",
          type: "image-left",
          title: "Menu Display",
          text: "The menu interface is designed for <strong>readability on mobile devices</strong>. Dishes are organized by category with clear typography, pricing and availability indicators. The layout adapts gracefully from small phone screens to tablets, ensuring a <strong>consistent experience</strong> regardless of device.\n\nEach category expands its dishes in an orderly fashion, allowing customers to explore options without feeling overwhelmed. Visual allergen indicators and the Extremaduran meat seal appear directly next to relevant dishes, facilitating <strong>quick decision-making</strong>.\n\nMenu navigation prioritizes <strong>simplicity and clarity</strong>: the user always knows where they are, what they're viewing and how to go back. There are no hidden menus or unnecessary features — only what the customer needs to enjoy their experience.",
          image: "/pura-vida-menu.png",
          imageAlt: "Menu display showing categorized dishes with prices and descriptions"
        },
        {
          id: "ui-ux-wine",
          type: "image-right",
          title: "Wine Cellar",
          text: "The wine section showcases the restaurant's cellar with <strong>visual cards for each selection</strong>. Each wine entry includes origin, grape variety, tasting notes and pairing suggestions. This elevates the dining experience by helping customers make <strong>informed choices</strong> that complement their meal.",
          image: "/pura-vida-wine.png",
          imageAlt: "Wine cellar section displaying wine selections with details"
        },
        {
          id: "ui-ux-reservations",
          type: "image-left",
          title: "Reservations",
          text: "The reservations section provides <strong>clear contact information</strong> and encourages customers to book in advance. With prominent call-to-action buttons and essential details like opening hours and location, converting a menu browser into a reservation is <strong>seamless</strong>.\n\n<strong>All contact methods</strong> have been integrated in an accessible way: WhatsApp for quick bookings, direct calling for immediate inquiries and email for formal communications. Each channel is clearly identified with recognizable icons and descriptive text that eliminates any doubt about how to proceed.\n\nThis multi-channel accessibility not only improves the user experience but also contributes to <strong>local SEO</strong>: structured and visible contact data helps search engines better understand and rank the business in local results.",
          image: "/pura-vida-reservations.png",
          imageAlt: "Reservations section with contact information and booking details"
        }
      ]
    },
    {
      id: "seo",
      type: "text",
      title: "SEO Strategy",
      paragraphs: [
        "Although SEO is not my primary area of expertise, I took it seriously for this project. While it's admittedly not particularly difficult to compete for search rankings in a town of 2,500 inhabitants, I applied best practices throughout to ensure the site performs optimally.",
        "The site implements semantic HTML5 structure with proper heading hierarchy, meta descriptions tailored to local search intent and Open Graph tags for social sharing. Performance optimization through Astro's static generation ensures fast load times — a critical factor in search rankings.",
        "Local SEO considerations include structured data markup for the restaurant's business information, consistent NAP (Name, Address, Phone) data and mobile-first responsive design. The QR code integration itself serves as a physical-to-digital bridge that drives direct traffic, complementing organic search efforts.",
        "The result is a site that not only ranks well for relevant local searches but also provides a quality experience that encourages repeat visits and word-of-mouth referrals."
      ]
    },
    {
      id: "impact",
      type: "group",
      title: "Impact",
      children: [
        {
          id: "impact-intro",
          type: "text",
          title: "Overview",
          paragraphs: [
            "The web-based menu has been very well received by the restaurant's customers. We've achieved an intuitive interface that's easily usable on mobile devices — even by older customers or those with less technological literacy.",
            "The QR code system has reduced the need for printed menu updates, saving costs and ensuring customers always see the current offerings. The ability to highlight new products and promotions has directly contributed to increased visibility of special items."
          ]
        },
        {
          id: "impact-sections",
          type: "image-right",
          title: "Dishes by Section",
          text: "The menu is structured into <strong>clear sections</strong> — starters, main courses, desserts and drinks — making it easy for customers to navigate and find what they're looking for. Each section is visually distinct with <strong>consistent formatting</strong>.",
          image: "/pura-vida-dishes.png",
          imageAlt: "Menu showing dishes organized by category sections"
        },
        {
          id: "impact-meat",
          type: "image-left",
          title: "100% Extremaduran Meat",
          text: "A prominent seal highlights the restaurant's commitment to serving <strong>100% Extremaduran meat</strong>. This quality badge is displayed prominently on relevant menu items, reinforcing the restaurant's dedication to <strong>local, premium ingredients</strong> and differentiating it from competitors.",
          image: "/pura-vida-meat-seal.png",
          imageAlt: "Menu items displaying the 100% Extremaduran meat quality seal"
        },
        {
          id: "impact-allergens",
          type: "image-right",
          title: "Allergen Indicators",
          text: "Allergen information is clearly marked on each dish using <strong>standardized icons</strong>. This ensures customers with dietary restrictions can quickly identify safe options without needing to ask staff, improving both <strong>safety and the overall dining experience</strong>.",
          image: "/pura-vida-allergens.png",
          imageAlt: "Menu items with clearly visible allergen icons and indicators"
        },
        {
          id: "impact-offers",
          type: "image-left",
          title: "Featured Offers",
          text: "Special offers and promotions are highlighted with <strong>distinct visual treatment</strong> — badges, color accents and dedicated sections draw attention to time-limited deals. This dynamic capability allows the restaurant to respond quickly to <strong>inventory changes or seasonal promotions</strong>.",
          image: "/pura-vida-offers.png",
          imageAlt: "Menu highlighting special offers and promotional items"
        },
        {
          id: "impact-new",
          type: "image-right",
          title: "New Product Highlights",
          text: "New additions to the menu receive <strong>special highlighting</strong> to capture customer attention. This feature helps the restaurant drive interest in new dishes and seasonal offerings, ensuring they get the visibility they deserve without requiring <strong>printed menu redesigns</strong>.",
          image: "/pura-vida-new.png",
          imageAlt: "Menu showing highlighted new product additions"
        }
      ]
    },
    {
      id: "implementation",
      type: "code",
      title: "Implementation",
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
