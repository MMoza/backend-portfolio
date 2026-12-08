export const authPackage = {
  back: "Volver a proyectos",
  label: "Librería PHP · En desarrollo",

  meta: {
    title: "php-auth — Autenticación para PHP sin framework | Case study",
    description:
      "Case study de php-auth: librería PHP de autenticación con core sin dependencias de infraestructura, adaptadores para PDO, Laravel y Symfony, y cliente OpenID Connect.",
    socialTitle: "php-auth — Autenticación para PHP sin framework",
    socialDescription:
      "Core sin dependencias, cinco paquetes, cliente OIDC con validación completa del ID Token y 26 decisiones de arquitectura documentadas."
  },

  nav: {
    hero: "Inicio",
    what: "Qué es",
    packages: "Paquetes",
    flows: "Flujos",
    architecture: "Arquitectura",
    security: "Seguridad",
    quality: "Calidad",
    status: "Estado",
    cta: "Repositorio"
  },

  hero: {
    badges: ["Librería PHP", "Sin framework", "MIT", "En desarrollo"],
    name: "php-auth",
    claim: "Autenticación sólida. Sin ataduras.",
    description:
      "Librería PHP de autenticación para aplicaciones que no quieren depender de un framework: un core pequeño sin dependencias de infraestructura, adaptadores separados y un cliente OpenID Connect con validación completa del ID Token.",
    ctaLabel: "Ver repositorio",
    ctaUrl: "https://github.com/MMoza/auth-package",
    image: "/auth/welcome-top.webp",
    imageAlt: "Página de bienvenida de la aplicación de ejemplo de php-auth",
    metrics: [
      { value: "5", label: "paquetes", note: "core, PDO, OIDC, Laravel y Symfony" },
      { value: "26", label: "ADRs", note: "decisiones de arquitectura registradas" },
      { value: "96", label: "ficheros de test", note: "alrededor de 490 casos de test" }
    ]
  },

  what: {
    title: "Qué es y qué no es",
    paragraphs: [
      "La mayoría de soluciones de autenticación en PHP vienen atadas a un framework. <strong>php-auth</strong> plantea lo contrario: un core pequeño que solo requiere PHP, con casos de uso que dependen de contratos y las implementaciones fuera —persistencia, reloj, hashing, generadores y HTTP—.",
      "El transporte del token, las cookies, la protección CSRF y el envío de correos siguen siendo de la aplicación: la librería entrega los tokens a remitentes que implementa quien integra."
    ],
    notIncludedTitle: "Lo que no incluye",
    notIncluded: [
      "No toca cookies ni cabeceras",
      "No envía correos",
      "No tiene roles, permisos, MFA, passkeys, SAML ni LDAP",
      "No es un proveedor de identidad"
    ]
  },

  packages: {
    title: "Cinco paquetes, un core",
    intro: "El monorepo se divide en paquetes Composer independientes. Los adaptadores de framework solo cablean el core.",
    items: [
      {
        name: "php-auth/core",
        detail: "Dominio, casos de uso, contratos y la fachada Auth. Sin dependencias de framework ni de infraestructura: solo requiere PHP."
      },
      {
        name: "php-auth/persistence-pdo",
        detail: "Repositorios PDO, mapeo, transacciones y migraciones para MySQL 8, con la fábrica PdoAuthFactory."
      },
      {
        name: "php-auth/oidc-client",
        detail: "Cliente OpenID Connect y la fachada OidcClient."
      },
      {
        name: "php-auth/laravel",
        detail: "Service provider, configuración y migraciones para Laravel 13, con los comandos php-auth:migrate y php-auth:purge."
      },
      {
        name: "php-auth/symfony",
        detail: "Bundle, configuración tipada y migraciones para Symfony 7.4 LTS, con los mismos comandos."
      }
    ],
    note: "Los adaptadores no incluyen rutas, controladores, middleware, vistas ni firewall: el transporte del token y CSRF siguen siendo de la aplicación."
  },

  flows: {
    title: "Flujos que cubre",
    intro: "Capturas de la aplicación de ejemplo en PHP nativo, que integra la librería de principio a fin.",
    items: [
      {
        title: "Registro con verificación de email",
        description:
          "En dos pasos: se pide el email, la cuenta queda pendiente y un enlace permite elegir la contraseña. La respuesta es la misma exista o no el email.",
        points: [
          "Enlace de un solo uso que caduca en 24 horas",
          "La cuenta no puede iniciar sesión hasta activarse"
        ],
        images: [
          {
            src: "/auth/register.webp",
            alt: "Formulario de registro de la aplicación de ejemplo",
            caption: "Registro: solo se pide el email",
            width: 1440,
            height: 900,
            imageClass: null
          },
          {
            src: "/auth/register-complete.webp",
            alt: "Pantalla para elegir la contraseña y activar la cuenta",
            caption: "Activación de la cuenta desde el enlace",
            width: 1440,
            height: 900,
            imageClass: null
          }
        ]
      },
      {
        title: "Inicio de sesión",
        description:
          "Login con email y contraseña, y enlace al proveedor federado. Mismos errores y mismos tiempos para email inexistente y contraseña incorrecta.",
        points: [
          "Hash Argon2id con actualización automática si el algoritmo queda obsoleto",
          "Sesión con token opaco del que solo se guarda el hash"
        ],
        images: [
          {
            src: "/auth/login.webp",
            alt: "Pantalla de inicio de sesión de la aplicación de ejemplo",
            caption: "Inicio de sesión",
            width: 1440,
            height: 900,
            imageClass: null
          },
          {
            src: "/auth/login-dark.webp",
            alt: "Pantalla de inicio de sesión en tema oscuro",
            caption: "La misma pantalla en tema oscuro",
            width: 1440,
            height: 900,
            imageClass: null
          }
        ]
      },
      {
        title: "Sesiones y zona protegida",
        description:
          "Validación de sesión, cierre de sesión y revocación. El perfil muestra la sesión actual y las identidades vinculadas.",
        points: [
          "Vida absoluta de 12 horas e inactividad de 30 minutos",
          "Cambiar la contraseña revoca todas las sesiones"
        ],
        images: [
          {
            src: "/auth/profile.webp",
            alt: "Perfil de usuario con la sesión actual y las identidades vinculadas",
            caption: "Perfil con la sesión actual",
            width: 1440,
            height: 1146,
            imageClass: null
          }
        ]
      },
      {
        title: "Recuperación de contraseña",
        description:
          "Token de un solo uso que caduca en 30 minutos. Al restablecer la contraseña se revocan todas las sesiones.",
        points: ["Misma respuesta para emails que no existen", "Purga programable de solicitudes caducadas"],
        images: [
          {
            src: "/auth/password-reset.webp",
            alt: "Pantalla para pedir el enlace de restablecimiento de contraseña",
            caption: "Solicitud de restablecimiento",
            width: 1440,
            height: 900,
            imageClass: null
          }
        ]
      },
      {
        title: "OpenID Connect e identidades federadas",
        description:
          "Authorization Code Flow con PKCE y validación de state, nonce, firma, emisor, audiencia, tiempos y at_hash.",
        points: [
          "Aprovisionamiento de cuentas federadas y vinculación con contraseña actual",
          "Desvincular revoca todas las sesiones; nunca se vincula por coincidencia de email",
          "Establecer contraseña en cuentas federadas exige reautenticación en el proveedor"
        ],
        images: []
      }
    ]
  },

  architecture: {
    title: "Arquitectura",
    intro:
      "El core no conoce bases de datos, sesiones nativas ni HTTP. Los casos de uso dependen de contratos y las implementaciones viven fuera.",
    layers: [
      {
        name: "Fachadas",
        detail: "Auth y OidcClient agrupan los casos de uso para que la aplicación no cablee cada uno."
      },
      {
        name: "Casos de uso",
        detail: "Registro, login, sesiones, cambio y recuperación de contraseña, identidades externas y purgas."
      },
      {
        name: "Dominio",
        detail: "Entidades, value objects y políticas: usuario, credencial, sesión e identidades externas."
      },
      {
        name: "Contratos",
        detail: "Repositorios, hasher, generador de tokens, reloj, remitentes de correo, limitador de intentos y gestor de transacciones."
      },
      {
        name: "Implementaciones",
        detail: "PDO, reloj del sistema en UTC, Argon2id, generadores aleatorios, HTTP con PSR-18 y JOSE."
      }
    ],
    diagramCaption:
      "Las dependencias apuntan hacia dentro: añadir una dependencia al core es una decisión que requiere un ADR.",
    decisions: {
      title: "Decisiones de arquitectura",
      items: [
        {
          title: "Core sin dependencias de infraestructura",
          description:
            "El paquete core solo requiere PHP. Persistencia, reloj, hashing, generadores, transacciones, correo y rate limiting son contratos."
        },
        {
          title: "Implementaciones nativas por defecto",
          description:
            "Reloj del sistema en UTC, Argon2id con parámetros explícitos, tokens de 32 bytes y UUID v7 con contador monotónico, fuera del dominio."
        },
        {
          title: "Fachadas como API pública",
          description:
            "Auth, PdoAuthFactory, OidcClient y OidcClientFactory agrupan los casos de uso y reducen el cableado de la aplicación."
        },
        {
          title: "El transporte es de la aplicación",
          description:
            "La librería no toca cookies ni cabeceras: el token opaco y la protección CSRF los decide quien integra, con una guía y un ejemplo."
        },
        {
          title: "Validación del ID Token en código propio",
          description:
            "La firma se delega en una librería JOSE, pero emisor, audiencia, nonce, tiempos y at_hash se validan en el proyecto, con lista blanca de algoritmos asimétricos."
        },
        {
          title: "Nunca vincular por email",
          description:
            "Las identidades externas se vinculan con sesión y contraseña actual; desvincular revoca todas las sesiones."
        },
        {
          title: "Monorepo con split por paquete",
          description:
            "Paquetes Composer independientes en un monorepo, con split automático a cinco repositorios al etiquetar y un verificador de release."
        }
      ]
    }
  },

  security: {
    title: "Seguridad",
    intro: "Lo que hace la librería y lo que debe hacer quien integra.",
    libraryTitle: "La librería",
    library: [
      "Contraseñas con Argon2id y actualización automática de hashes obsoletos",
      "Tokens de 256 bits generados con random_bytes(), de los que solo se almacena el hash SHA-256",
      "Mismos errores y tiempos para email inexistente y contraseña incorrecta, y misma respuesta al pedir registro o restablecimiento",
      "ID Tokens rechazados si la firma, el emisor, la audiencia, el nonce, los tiempos o el at_hash no son válidos",
      "Sesiones con vida absoluta e inactividad, revocación y purga programable"
    ],
    integratorTitle: "Quien integra",
    integrator: [
      "HTTPS en producción y cookies de sesión con Secure, HttpOnly y SameSite",
      "Cambios de estado por POST con protección CSRF",
      "Límite de intentos por IP, además del límite por email que aplica la librería",
      "Una tarea programada que purgue sesiones caducadas, registros pendientes y solicitudes vencidas"
    ],
    note: "La aplicación de ejemplo aplica todo lo anterior: cookie de sesión HttpOnly, CSRF de doble envío con hash_equals, ningún cambio de estado por GET, cabeceras de seguridad y limitador por IP."
  },

  quality: {
    title: "Calidad",
    intro: "Herramientas estándar del ecosistema PHP y una CI que prueba el flujo completo.",
    items: [
      {
        title: "PHPStan",
        detail: "Nivel max sobre el core, los cinco paquetes, los tests y la aplicación de ejemplo."
      },
      {
        title: "PHP-CS-Fixer",
        detail: "PSR-12, declare(strict_types) y comparaciones estrictas."
      },
      {
        title: "PHPUnit",
        detail: "96 ficheros de test y alrededor de 490 casos entre unitarios, de integración y de contrato, con configuración estricta."
      },
      {
        title: "Tests de contrato",
        detail: "Los mismos contratos de repositorio se ejecutan contra la implementación en memoria y contra PDO."
      },
      {
        title: "Integración continua",
        detail: "Cuatro jobs: comprobaciones en PHP 8.4 y 8.5, integración contra MySQL 8.4, instalación como consumidor y flujo OpenID Connect completo contra Keycloak 26."
      },
      {
        title: "Documentación",
        detail: "26 ADRs, un blueprint de arquitectura, guías de integración para PHP nativo, Laravel y Symfony, política de seguridad y changelog."
      }
    ]
  },

  status: {
    title: "Estado y pendientes",
    paragraphs: [
      "Versión 0.2.0, con el MVP de autenticación local, el cliente OpenID Connect y los adaptadores de Laravel 13 y Symfony 7.4 LTS, probada contra MySQL 8.4 y Keycloak 26.",
      "Todavía no está registrada en Packagist: falta hacer públicos los repositorios divididos y completar el paso manual de la guía de release."
    ],
    pendingTitle: "Pendiente",
    pending: [
      "Registrar los paquetes en Packagist",
      "Adaptador PSR-15, cuando haya una aplicación que lo necesite"
    ],
    limitationsTitle: "Limitaciones conocidas de la versión actual",
    limitations: [
      "Los adaptadores no incluyen rutas, controladores, middleware, vistas ni firewall",
      "El cliente OpenID Connect no se cablea en los adaptadores"
    ]
  },

  cta: {
    title: "¿Te interesa la librería?",
    description:
      "El repositorio es público: código, ADRs, guías de integración y la aplicación de ejemplo están disponibles.",
    button: "Ver repositorio en GitHub",
    url: "https://github.com/MMoza/auth-package"
  }
};
