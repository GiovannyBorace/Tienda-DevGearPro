# DevGear Pro — Engineering Case Study

> A public, recruiter-focused case study of a private production-oriented commerce platform built by [Giovanny Borace](https://github.com/GiovannyBorace).

[View the live showcase](https://giovannyborace.github.io/DevGearStore-ShowCase/)

## Why this repository exists

DevGear Pro is a full-stack e-commerce platform designed around the realities of operating a technology store in Panama. The production source is private because it contains proprietary business logic, operational integrations and security-sensitive implementation details.

This repository communicates the engineering scope responsibly through:

- A bilingual, responsive project showcase.
- A sanitized system architecture.
- Verified repository-level engineering metrics.
- Representative patterns written specifically for this case study.
- A clear boundary between demonstrable work and private production code.

No production secrets, customer data, credentials, private workflows or proprietary source files are included.

## Verified scope

The figures below come from a repository inventory captured in August 2026:

| Engineering area | Verified count |
| --- | ---: |
| Versioned project files | 197 |
| Backend test suites | 18 |
| Route modules | 13 |
| Service modules | 24 |
| Middleware modules | 8 |
| Automation workflows | 11 |

Counts communicate project scope, not production traffic or business performance.

## System overview

```mermaid
flowchart TB
  subgraph Client[Client experiences]
    Storefront[Storefront SPA]
    Admin[Admin workspace]
  end

  subgraph Application[Application boundary]
    API[REST API]
    Services[Domain services]
    Auth[Authentication and policy]
  end

  subgraph Infrastructure[Infrastructure adapters]
    Data[(Postgres + pgvector)]
    AI[AI providers]
    Payments[Payment gateways]
    Automation[n8n workflows]
  end

  Storefront --> API
  Admin --> API
  API --> Services
  API --> Auth
  Services --> Data
  Services --> AI
  Services --> Payments
  Services --> Automation
```

The production system covers storefront experiences, product management, account and session handling, checkout and order workflows, regional payments, retrieval-aware AI assistance, notifications, invoicing and CRM automation.

## Engineering principles represented

- **Explicit boundaries:** HTTP routes coordinate requests while domain services own behavior and adapters isolate infrastructure.
- **Failure-aware integrations:** provider fallbacks, webhook verification and idempotent commands protect critical paths.
- **Layered security:** validation, authentication, authorization, token rotation, request identity and rate controls complement one another.
- **Operational thinking:** commerce events continue into notification, invoicing, CRM and analytics workflows.
- **Focused verification:** tests target commands, policies, sessions, payment behavior and integration contracts.

## Technology landscape

- JavaScript SPA and an evolving Next.js/React/TypeScript frontend.
- Node.js and Express application services.
- Supabase with PostgreSQL, Auth and pgvector.
- OpenAI and Gemini integrations with retrieval and fallback behavior.
- n8n orchestration for operational automation.
- Zod, Helmet, JWT, rate controls and structured middleware.
- Node's native test runner.

This list describes the technology landscape without exposing configuration, endpoints or provider credentials.

## Showcase implementation

The public site intentionally has no build step and no runtime dependencies:

```text
.
├── index.html          # Semantic, SEO-ready case study
├── css/styles.css      # Responsive design system
├── js/app.js           # Language, navigation and accessible interactions
├── assets/             # Public brand presentation assets
└── SECURITY.md         # Responsible disclosure boundary
```

To preview locally, serve the directory with any static HTTP server. For example:

```bash
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Accessibility and quality

The showcase includes keyboard-operable tabs and navigation, visible focus states, 44px minimum touch targets, semantic landmarks, responsive layouts, reduced-motion support and print-friendly styles.

## Public/private boundary

The code examples shown on the website are representative patterns authored for this case study. They are not excerpts from the production repository. See [SECURITY.md](SECURITY.md) for the disclosure policy.

## Author

**Giovanny Borace**<br>
Full-stack developer and product-minded builder based in Panama.<br>
[GitHub profile](https://github.com/GiovannyBorace)

---

© 2026 Giovanny Borace. The DevGear Pro production project and its private source code remain proprietary. No license to the private implementation is granted through this showcase.
