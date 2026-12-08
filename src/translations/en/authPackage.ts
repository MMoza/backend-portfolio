export const authPackage = {
  back: "Back to projects",
  label: "PHP library · In development",

  meta: {
    title: "php-auth — Authentication for PHP without a framework | Case study",
    description:
      "php-auth case study: a PHP authentication library with an infrastructure-free core, adapters for PDO, Laravel and Symfony, and an OpenID Connect client.",
    socialTitle: "php-auth — Authentication for PHP without a framework",
    socialDescription:
      "Dependency-free core, five packages, an OIDC client with full ID Token validation and 26 documented architecture decisions."
  },

  nav: {
    hero: "Overview",
    what: "What it is",
    packages: "Packages",
    flows: "Flows",
    architecture: "Architecture",
    security: "Security",
    quality: "Quality",
    status: "Status",
    cta: "Repository"
  },

  hero: {
    badges: ["PHP library", "No framework", "MIT", "In development"],
    name: "php-auth",
    claim: "Solid authentication. No strings attached.",
    description:
      "A PHP authentication library for applications that do not want to depend on a framework: a small core with no infrastructure dependencies, separate adapters and an OpenID Connect client with full ID Token validation.",
    ctaLabel: "View repository",
    ctaUrl: "https://github.com/MMoza/auth-package",
    image: "/auth/welcome-top.webp",
    imageAlt: "Welcome page of the php-auth example application",
    metrics: [
      { value: "5", label: "packages", note: "core, PDO, OIDC, Laravel and Symfony" },
      { value: "26", label: "ADRs", note: "documented architecture decisions" },
      { value: "96", label: "test files", note: "around 490 test cases" }
    ]
  },

  what: {
    title: "What it is and what it is not",
    paragraphs: [
      "Most authentication solutions in PHP are tied to a framework. <strong>php-auth</strong> proposes the opposite: a small core that only requires PHP, with use cases that depend on contracts and implementations living outside —persistence, clock, hashing, generators and HTTP.",
      "Token transport, cookies, CSRF protection and email delivery stay in the application: the library hands tokens to senders implemented by the integrator."
    ],
    notIncludedTitle: "What it does not include",
    notIncluded: [
      "It does not touch cookies or headers",
      "It does not send emails",
      "It has no roles, permissions, MFA, passkeys, SAML or LDAP",
      "It is not an identity provider"
    ]
  },

  packages: {
    title: "Five packages, one core",
    intro: "The monorepo is split into independent Composer packages. Framework adapters only wire the core.",
    items: [
      {
        name: "php-auth/core",
        detail: "Domain, use cases, contracts and the Auth facade. No framework or infrastructure dependencies: it only requires PHP."
      },
      {
        name: "php-auth/persistence-pdo",
        detail: "PDO repositories, mapping, transactions and migrations for MySQL 8, with the PdoAuthFactory."
      },
      {
        name: "php-auth/oidc-client",
        detail: "OpenID Connect client and the OidcClient facade."
      },
      {
        name: "php-auth/laravel",
        detail: "Service provider, configuration and migrations for Laravel 13, with the php-auth:migrate and php-auth:purge commands."
      },
      {
        name: "php-auth/symfony",
        detail: "Bundle, typed configuration and migrations for Symfony 7.4 LTS, with the same commands."
      }
    ],
    note: "Adapters do not include routes, controllers, middleware, views or firewall: token transport and CSRF stay in the application."
  },

  flows: {
    title: "Flows it covers",
    intro: "Captures from the native PHP example application, which integrates the library end to end.",
    items: [
      {
        title: "Registration with email verification",
        description:
          "In two steps: the email is requested, the account stays pending and a link lets the user choose a password. The response is the same whether or not the email exists.",
        points: [
          "Single-use link that expires in 24 hours",
          "The account cannot sign in until it is activated"
        ],
        images: [
          {
            src: "/auth/register.webp",
            alt: "Registration form of the example application",
            caption: "Registration: only the email is requested",
            width: 1440,
            height: 900,
            imageClass: null
          },
          {
            src: "/auth/register-complete.webp",
            alt: "Screen to choose the password and activate the account",
            caption: "Account activation from the link",
            width: 1440,
            height: 900,
            imageClass: null
          }
        ]
      },
      {
        title: "Sign in",
        description:
          "Email and password login, plus a link to the federated provider. Same errors and same timings for a non-existent email and a wrong password.",
        points: [
          "Argon2id hashing with automatic upgrade when the algorithm becomes obsolete",
          "Session with an opaque token of which only the hash is stored"
        ],
        images: [
          {
            src: "/auth/login.webp",
            alt: "Sign-in screen of the example application",
            caption: "Sign in",
            width: 1440,
            height: 900,
            imageClass: null
          },
          {
            src: "/auth/login-dark.webp",
            alt: "Sign-in screen in dark theme",
            caption: "The same screen in dark theme",
            width: 1440,
            height: 900,
            imageClass: null
          }
        ]
      },
      {
        title: "Sessions and protected area",
        description:
          "Session validation, sign out and revocation. The profile shows the current session and the linked identities.",
        points: [
          "Absolute lifetime of 12 hours and 30 minutes of inactivity",
          "Changing the password revokes every session"
        ],
        images: [
          {
            src: "/auth/profile.webp",
            alt: "User profile with the current session and linked identities",
            caption: "Profile with the current session",
            width: 1440,
            height: 1146,
            imageClass: null
          }
        ]
      },
      {
        title: "Password recovery",
        description:
          "Single-use token that expires in 30 minutes. Resetting the password revokes every session.",
        points: ["Same response for emails that do not exist", "Programmable purge of expired requests"],
        images: [
          {
            src: "/auth/password-reset.webp",
            alt: "Screen to request the password reset link",
            caption: "Reset request",
            width: 1440,
            height: 900,
            imageClass: null
          }
        ]
      },
      {
        title: "OpenID Connect and federated identities",
        description:
          "Authorization Code Flow with PKCE and validation of state, nonce, signature, issuer, audience, times and at_hash.",
        points: [
          "Provisioning of federated accounts and linking with the current password",
          "Unlinking revokes every session; accounts are never linked by email match",
          "Setting a password on federated accounts requires re-authentication at the provider"
        ],
        images: []
      }
    ]
  },

  architecture: {
    title: "Architecture",
    intro:
      "The core knows nothing about databases, native sessions or HTTP. Use cases depend on contracts and implementations live outside.",
    layers: [
      {
        name: "Facades",
        detail: "Auth and OidcClient group the use cases so the application does not wire each one."
      },
      {
        name: "Use cases",
        detail: "Registration, login, sessions, password change and recovery, external identities and purges."
      },
      {
        name: "Domain",
        detail: "Entities, value objects and policies: user, credential, session and external identities."
      },
      {
        name: "Contracts",
        detail: "Repositories, hasher, token generator, clock, email senders, rate limiter and transaction manager."
      },
      {
        name: "Implementations",
        detail: "PDO, system clock in UTC, Argon2id, random generators, HTTP with PSR-18 and JOSE."
      }
    ],
    diagramCaption:
      "Dependencies point inwards: adding a dependency to the core is a decision that requires an ADR.",
    decisions: {
      title: "Architecture decisions",
      items: [
        {
          title: "Core without infrastructure dependencies",
          description:
            "The core package only requires PHP. Persistence, clock, hashing, generators, transactions, email and rate limiting are contracts."
        },
        {
          title: "Native default implementations",
          description:
            "System clock in UTC, Argon2id with explicit parameters, 32-byte tokens and UUID v7 with a monotonic counter, outside the domain."
        },
        {
          title: "Facades as the public API",
          description:
            "Auth, PdoAuthFactory, OidcClient and OidcClientFactory group the use cases and reduce application wiring."
        },
        {
          title: "Transport belongs to the application",
          description:
            "The library does not touch cookies or headers: the opaque token and CSRF protection are decided by the integrator, with a guide and an example."
        },
        {
          title: "ID Token validation in our own code",
          description:
            "The signature is delegated to a JOSE library, but issuer, audience, nonce, times and at_hash are validated in the project, with an asymmetric algorithm allow-list."
        },
        {
          title: "Never link by email",
          description:
            "External identities are linked with a session and the current password; unlinking revokes every session."
        },
        {
          title: "Monorepo with per-package split",
          description:
            "Independent Composer packages in a monorepo, with automatic split into five repositories on tagging and a release checker."
        }
      ]
    }
  },

  security: {
    title: "Security",
    intro: "What the library does and what the integrator must do.",
    libraryTitle: "The library",
    library: [
      "Argon2id passwords with automatic upgrade of obsolete hashes",
      "256-bit tokens generated with random_bytes(), of which only the SHA-256 hash is stored",
      "Same errors and timings for a non-existent email and a wrong password, and the same response when requesting registration or a reset",
      "ID Tokens rejected if the signature, issuer, audience, nonce, times or at_hash are not valid",
      "Sessions with absolute lifetime and inactivity, revocation and programmable purge"
    ],
    integratorTitle: "The integrator",
    integrator: [
      "HTTPS in production and session cookies with Secure, HttpOnly and SameSite",
      "State changes through POST with CSRF protection",
      "Per-IP rate limiting, on top of the per-email limit applied by the library",
      "A scheduled task that purges expired sessions, pending registrations and stale requests"
    ],
    note: "The example application applies all of the above: HttpOnly session cookie, double-submit CSRF with hash_equals, no state changes through GET, security headers and a per-IP rate limiter."
  },

  quality: {
    title: "Quality",
    intro: "Standard tools from the PHP ecosystem and a CI that tests the whole flow.",
    items: [
      {
        title: "PHPStan",
        detail: "Max level over the core, the five packages, the tests and the example application."
      },
      {
        title: "PHP-CS-Fixer",
        detail: "PSR-12, declare(strict_types) and strict comparisons."
      },
      {
        title: "PHPUnit",
        detail: "96 test files and around 490 cases across unit, integration and contract tests, with a strict configuration."
      },
      {
        title: "Contract tests",
        detail: "The same repository contracts run against the in-memory implementation and against PDO."
      },
      {
        title: "Continuous integration",
        detail: "Four jobs: checks on PHP 8.4 and 8.5, integration against MySQL 8.4, install as a consumer and a full OpenID Connect flow against Keycloak 26."
      },
      {
        title: "Documentation",
        detail: "26 ADRs, an architecture blueprint, integration guides for native PHP, Laravel and Symfony, a security policy and a changelog."
      }
    ]
  },

  status: {
    title: "Status and pending work",
    paragraphs: [
      "Version 0.2.0, with the local authentication MVP, the OpenID Connect client and the Laravel 13 and Symfony 7.4 LTS adapters, tested against MySQL 8.4 and Keycloak 26.",
      "It is not registered on Packagist yet: the split repositories still have to be made public and the manual step of the release guide completed."
    ],
    pendingTitle: "Pending",
    pending: [
      "Register the packages on Packagist",
      "PSR-15 adapter, when an application needs it"
    ],
    limitationsTitle: "Known limitations of the current version",
    limitations: [
      "Adapters do not include routes, controllers, middleware, views or firewall",
      "The OpenID Connect client is not wired into the adapters"
    ]
  },

  cta: {
    title: "Interested in the library?",
    description:
      "The repository is public: code, ADRs, integration guides and the example application are available.",
    button: "View repository on GitHub",
    url: "https://github.com/MMoza/auth-package"
  }
};
