import type { FormValues } from "@/lib/schemas";

export interface PromptOutput {
  type: "single" | "multi";
  prompts: string[] | string;
  generatorType: "Built-in";
  metadata: {
    creativityWeight: number;
    promptCount?: number;
    outputVerbosity: string;
    strictnessLevel: string;
  };
}

function bulletize(value: string): string {
  return value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => `- ${item}`)
    .join("\n");
}

function getCreativityModifier(weight: number): {
  tone: string;
  scope: string;
  detail: string;
  innovation: string;
} {
  if (weight <= 0.15) {
    return {
      tone: "conservative, pragmatic, implementation-focused",
      scope: "focused, minimal, essential",
      detail: "concrete, specific, actionable",
      innovation: "proven, standard, reliable"
    };
  } else if (weight <= 0.30) {
    return {
      tone: "balanced, practical, production-ready",
      scope: "comprehensive, well-structured, complete",
      detail: "clear, detailed, implementable",
      innovation: "modern, best-practice, efficient"
    };
  } else if (weight <= 0.60) {
    return {
      tone: "creative, innovative, forward-thinking",
      scope: "expansive, feature-rich, scalable",
      detail: "thorough, explanatory, educational",
      innovation: "contemporary, advanced, optimized"
    };
  } else {
    return {
      tone: "exploratory, inventive, boundary-pushing",
      scope: "ambitious, comprehensive, visionary",
      detail: "extensive, research-backed, cutting-edge",
      innovation: "pioneering, experimental, state-of-the-art"
    };
  }
}

function generateSinglePrompt(form: FormValues): string {
  const creativity = getCreativityModifier(form.creativityWeight);
  
  return `# ${form.productName} - Implementation Brief

## Project Overview
**App Summary:** ${form.appSummary}
**Target Users:** ${form.targetUsers}
**Business Goals:** ${bulletize(form.businessGoals)}
**Success Criteria:** ${bulletize(form.successCriteria)}

## Problem Statement
${form.problemStatement}

## Frontend Requirements
- **Framework:** ${form.frontendFramework}
- **Styling:** ${form.stylingPreference}
${form.componentLibrary ? `- **Component Library:** ${form.componentLibrary}` : ""}
- **Responsive Design:** ${form.responsiveExpectations}
- **Accessibility:** ${form.accessibilityExpectations}
${form.i18nExpectations ? `- **Internationalization:** ${form.i18nExpectations}` : ""}
- **UX Style:** ${form.uxStyle}

## Backend Requirements
- **Stack:** ${form.backendStack}
- **API Style:** ${form.apiStyle}
- **Authentication:** ${form.authenticationStrategy}
- **Authorization:** ${form.authorizationStrategy}
${form.backgroundJobs ? `- **Background Jobs:** ${form.backgroundJobs}` : ""}
${form.fileUploadNeeds ? `- **File Uploads:** ${form.fileUploadNeeds}` : ""}
${form.notificationNeeds ? `- **Notifications:** ${form.notificationNeeds}` : ""}

## Architecture
- **Pattern:** ${form.architecturePattern}
${form.bffPreference ? `- **BFF:** ${form.bffPreference}` : ""}
${form.workerServiceSeparation ? `- **Worker/Service Separation:** ${form.workerServiceSeparation}` : ""}
${form.sharedContracts ? `- **Shared Contracts:** ${form.sharedContracts}` : ""}
- **Logging & Observability:** ${form.loggingObservability}
- **Multi-tenancy:** ${form.multiTenancyRequirement}

## Database & Data
- **Engine:** ${form.databaseEngine}
- **ORM:** ${form.ormPreference}
- **Migration Strategy:** ${form.migrationStrategy}
${form.seedDataRequirement ? `- **Seed Data:** ${form.seedDataRequirement}` : ""}
${form.domainModelNotes ? `- **Domain Model Notes:** ${form.domainModelNotes}` : ""}

## DevOps & Deployment
- **Docker:** ${form.dockerRequirement}
- **CI/CD:** ${form.cicdExpectation}
- **Hosting:** ${form.hostingTarget}
- **Environment Strategy:** ${form.environmentStrategy}
- **Secrets & Config:** ${form.secretsConfigStrategy}

## Testing & Quality
- **Unit Tests:** ${form.unitTests}
- **Integration Tests:** ${form.integrationTests}
- **E2E Tests:** ${form.e2eTests}
- **Lint/Typecheck/Format:** ${form.lintTypecheckFormat}
- **Performance & Security:** ${form.performanceSecurityExpectations}

## Constraints & Scope
${form.thingsToAvoid ? `**Things to Avoid:**\n${bulletize(form.thingsToAvoid)}\n` : ""}${form.nonGoals ? `**Non-Goals:**\n${bulletize(form.nonGoals)}\n` : ""}${form.mandatoryTechnologies ? `**Mandatory Technologies:**\n${bulletize(form.mandatoryTechnologies)}\n` : ""}${form.prohibitedTechnologies ? `**Prohibited Technologies:**\n${bulletize(form.prohibitedTechnologies)}` : ""}

## Implementation Instructions

**Approach:** ${creativity.tone}
**Scope:** ${creativity.scope} 
**Detail Level:** ${creativity.detail}
**Innovation Level:** ${creativity.innovation}

### Core Requirements
1. **Production-Ready Code:** Write clean, maintainable, TypeScript-first code
2. **Architecture:** Follow ${form.architecturePattern} principles with clear separation of concerns
3. **Security:** Implement proper authentication, authorization, and data validation
4. **Performance:** Optimize for ${form.outputVerbosity === "concise" ? "speed and efficiency" : form.outputVerbosity === "detailed" ? "completeness and robustness" : "balance of speed and maintainability"}
5. **Testing:** Implement ${form.unitTests} unit tests, ${form.integrationTests} integration tests, and ${form.e2eTests} E2E tests

### Technical Implementation
- Use ${form.frontendFramework} with TypeScript throughout
- Implement ${form.apiStyle} API with proper error handling
- Set up ${form.databaseEngine} with ${form.ormPreference}
- Configure ${form.hostingTarget} deployment with ${form.dockerRequirement} Docker support
- Implement ${form.authenticationStrategy} with ${form.authorizationStrategy}

### Success Metrics
- Code should be immediately deployable to production
- All tests should pass with ${form.lintTypecheckFormat} linting rules
- Performance should meet ${form.performanceSecurityExpectations}
- Security should follow industry best practices

### ${form.strictnessLevel === "strict" ? "Strict" : form.strictnessLevel === "flexible" ? "Flexible" : "Standard"} Guidelines
${form.strictnessLevel === "strict" ? "- Follow exact specifications without deviation\n- Implement all mentioned features completely\n- Use established patterns and best practices\n- Include comprehensive error handling and validation" : form.strictnessLevel === "flexible" ? "- Adapt requirements as needed for better UX\n- Suggest improvements to the proposed architecture\n- Prioritize developer experience and maintainability\n- Feel free to enhance the feature set" : "- Balance requirements with practical considerations\n- Implement core features completely\n- Use judgment on optional enhancements\n- Focus on production readiness"}

Generate a complete, production-ready implementation that addresses all requirements with ${creativity.tone} approach.`;
}

const PROMPT_SEQUENCE: Array<{
  title: string;
  objective: string;
  scopeFn: (form: FormValues) => string;
  dependenciesFn: (index: number) => string;
  detailsFn: (form: FormValues) => string;
  outOfScope: string;
}> = [
  {
    title: "Foundation & Setup",
    objective: "Establish project scaffolding, authentication, and core infrastructure",
    scopeFn: (f) => `- Initialize ${f.frontendFramework} project with TypeScript and ${f.stylingPreference}
- Set up ${f.backendStack} with ${f.apiStyle} API layer
- Configure ${f.databaseEngine} with ${f.ormPreference} and initial migrations
- Implement ${f.authenticationStrategy} authentication system
- Set up ${f.cicdExpectation} CI/CD pipeline
- Configure ${f.hostingTarget} deployment with ${f.dockerRequirement} Docker support
- Establish project structure following ${f.architecturePattern} pattern
- Set up linting, formatting, and TypeScript strict mode`,
    dependenciesFn: () => "None — this is the foundation",
    detailsFn: (f) => `- Repo setup: monorepo or single-repo per ${f.architecturePattern} decision
- TypeScript config, eslint, prettier, husky pre-commit hooks
- Database connection, ${f.migrationStrategy} migration workflow
- ${f.authenticationStrategy} with ${f.authorizationStrategy}
- Basic UI shell with navigation and routing
- Environment variable management: ${f.secretsConfigStrategy}
- Base ${f.apiStyle} API with health check endpoint`,
    outOfScope: "Business logic beyond auth, advanced features, performance tuning, comprehensive testing"
  },
  {
    title: "Core Domain & Data Model",
    objective: "Define and implement core business entities, data models, and basic CRUD operations",
    scopeFn: (f) => `- Design and implement core domain entities
- Create ${f.databaseEngine} schemas and migrations
- Implement CRUD API endpoints for all core entities
- Build data validation and business rule enforcement
- Set up relationships, indexes, and constraints
- Create base UI components for data management
${f.seedDataRequirement ? `- Implement seed data: ${f.seedDataRequirement}` : "- Add basic demo/seed data for development"}`,
    dependenciesFn: () => "Prompt 1 (Foundation & Setup) must be complete",
    detailsFn: (f) => `${f.domainModelNotes ? `- Domain model context: ${f.domainModelNotes}\n` : ""}- ${f.databaseEngine} schema with all core tables and relationships
- ${f.ormPreference} model definitions with TypeScript types
- ${f.apiStyle} endpoints: list, get, create, update, delete for each entity
- Input validation with typed request/response contracts
- Error handling and meaningful error messages
- Basic search, filter, and pagination where applicable`,
    outOfScope: "Advanced workflows, complex business logic, performance optimization, admin surfaces"
  },
  {
    title: "Primary User Flows",
    objective: "Implement the main user journeys and core product features end-to-end",
    scopeFn: (f) => `- Build primary user workflows based on ${f.uxStyle} UX direction
- Implement core product feature set
- Responsive UI for ${f.responsiveExpectations}
- Accessibility: ${f.accessibilityExpectations}
- State management for complex flows
- Loading states, error boundaries, and empty states
- Client-side form validation and server error surfacing`,
    dependenciesFn: () => "Prompt 2 (Core Domain & Data Model) must be complete",
    detailsFn: (f) => `- User flow implementation aligned with ${f.uxStyle} principles
- Component composition for reusable UI building blocks
- ${f.componentLibrary ? `Component library: ${f.componentLibrary}` : "Custom component system"}
- Responsive layouts for all core views
- Accessible markup: ARIA roles, keyboard navigation, focus management
- Optimistic UI updates and error recovery
- Navigation improvements and breadcrumbs`,
    outOfScope: "Admin surfaces, billing, third-party integrations, performance tuning"
  },
  {
    title: "Advanced Features & Workflows",
    objective: "Implement advanced product capabilities and complex business workflows",
    scopeFn: (f) => `- Complex business logic and multi-step workflows
${f.backgroundJobs ? `- Background job processing: ${f.backgroundJobs}` : "- Async task handling and queuing"}
${f.fileUploadNeeds ? `- File handling: ${f.fileUploadNeeds}` : ""}
- Advanced filtering, sorting, and search
- Bulk operations and batch processing
- Advanced state management for power user flows
- Performance-sensitive feature optimizations`,
    dependenciesFn: () => "Prompt 3 (Primary User Flows) must be complete",
    detailsFn: (f) => `- Complex workflow orchestration following ${f.architecturePattern} patterns
- Background processing${f.backgroundJobs ? `: ${f.backgroundJobs}` : ""}
- Advanced UI patterns: drag-and-drop, inline editing, virtual lists
- Optimistic updates with conflict resolution
- Feature flagging and progressive enhancement`,
    outOfScope: "Admin surfaces, billing, final polish, comprehensive E2E tests"
  },
  {
    title: "Admin & Operational Features",
    objective: "Build admin dashboards, operational tooling, and reporting surfaces",
    scopeFn: (f) => `- Admin panel with ${f.authorizationStrategy} permission controls
- User management and role assignment UI
- Data management and moderation tools
- Operational dashboards and basic analytics
- Audit logging and activity feeds
- Content management for configurable data
- ${f.multiTenancyRequirement !== "none" ? `Multi-tenancy management: ${f.multiTenancyRequirement}` : "Organization settings"}`,
    dependenciesFn: () => "Prompt 3 (Primary User Flows) must be complete",
    detailsFn: (f) => `- Admin routing with ${f.authorizationStrategy} guards
- Data tables with search, filter, export
- Impersonation and debugging tools (dev/staging only)
- Audit log viewer
- System health dashboard
- Bulk admin operations`,
    outOfScope: "Billing, integrations, E2E testing suite, final hardening"
  },
  {
    title: "Notifications & Communication",
    objective: "Implement notification infrastructure, email workflows, and in-app messaging",
    scopeFn: (f) => `${f.notificationNeeds ? `- Notification system: ${f.notificationNeeds}` : "- In-app notification system with read/unread state"}
- Transactional email templates and delivery
- Real-time notification updates (WebSocket or SSE)
- User notification preferences and opt-out
- Notification history and digests
- Email queue with retry logic`,
    dependenciesFn: () => "Prompt 2 (Core Domain) and Prompt 3 (User Flows) must be complete",
    detailsFn: (f) => `- Notification model with type, recipient, read state, metadata
- Email templates with ${f.stylingPreference}-consistent design
- Delivery provider integration (Resend, SendGrid, or equivalent)
- WebSocket/SSE server for real-time push
- Notification bell UI with count badge
- Preference management UI`,
    outOfScope: "Billing, SMS (unless specified), analytics, production hardening"
  },
  {
    title: "Integrations & Third-party Services",
    objective: "Integrate external services, webhooks, and third-party APIs",
    scopeFn: (f) => `- Third-party API integrations relevant to ${f.productName}
- Webhook ingestion and outbound event emission
- OAuth provider connections beyond auth
- External data sync and import/export
- Payment provider integration (if applicable)
- API client abstraction layer with retry/fallback`,
    dependenciesFn: () => "Prompt 4 (Advanced Features) must be complete",
    detailsFn: (f) => `- Typed API client wrappers for each external service
- Webhook handler with signature verification
- Idempotency keys for safe retry logic
- Background job integration for async data sync
- Environment-specific integration configuration
- Integration health checks and failure alerting`,
    outOfScope: "Full billing system (separate prompt), E2E testing, final hardening"
  },
  {
    title: "Billing & Monetization",
    objective: "Implement subscription billing, usage tracking, and payment flows",
    scopeFn: () => `- Subscription plan definitions and enforcement
- Payment provider integration (Stripe or equivalent)
- Billing portal and plan upgrade/downgrade flows
- Usage metering and quota enforcement
- Invoice generation and payment history
- Trial period and conversion flows
- Revenue-critical error handling and alerting`,
    dependenciesFn: () => "Prompt 5 (Admin) and Prompt 7 (Integrations) must be complete",
    detailsFn: (f) => `- Plan model: free, paid tiers with feature gates
- Stripe Checkout + Customer Portal (or equivalent)
- Webhook handling for subscription lifecycle events
- Quota enforcement middleware on API routes
- Billing dashboard in admin panel
- Grace period and dunning management
- Audit trail for all billing events`,
    outOfScope: "Tax calculation (use provider), financial reporting, E2E full suite"
  },
  {
    title: "Search & Discovery",
    objective: "Implement full-text search, faceted filtering, and discovery features",
    scopeFn: (f) => `- Full-text search across core ${f.productName} entities
- Faceted filtering and advanced query UI
- Search indexing strategy for ${f.databaseEngine}
- Autocomplete and type-ahead suggestions
- Search result ranking and relevance tuning
- Saved searches and search history`,
    dependenciesFn: () => "Prompt 2 (Core Domain) must be complete",
    detailsFn: (f) => `- Search index design for ${f.databaseEngine} (full-text or dedicated search engine)
- Query builder with type-safe filters
- Debounced search input with loading states
- Highlighted search result snippets
- Analytics on search terms and zero-result queries
- Index synchronization on data mutations`,
    outOfScope: "AI-powered semantic search (future), ML ranking, production load testing"
  },
  {
    title: "Analytics & Reporting",
    objective: "Build analytics dashboards, usage reports, and data visualization",
    scopeFn: (f) => `- Usage analytics and key metric dashboards
- Chartable time-series data collection
- Exportable reports (CSV, PDF)
- Custom date range filtering
- Per-entity drill-down analytics
- ${f.loggingObservability} observability integration`,
    dependenciesFn: () => "Prompt 5 (Admin) must be complete",
    detailsFn: (f) => `- Analytics event schema and ingestion pipeline
- Aggregation queries for time-series data
- Chart components (line, bar, pie, funnel)
- Report builder with column selection and filters
- Scheduled report delivery via email
- Data retention policy and archiving`,
    outOfScope: "Real-time streaming analytics, ML predictions, full data warehouse"
  },
  {
    title: "Performance & Optimization",
    objective: "Optimize application performance, implement caching, and reduce latency",
    scopeFn: (f) => `- Database query optimization and index analysis
- API response caching strategy
- Frontend bundle optimization and code splitting
- Image and asset optimization
- ${f.databaseEngine} connection pooling and query profiling
- Core Web Vitals improvements
- Load testing and bottleneck identification`,
    dependenciesFn: () => "All core feature prompts must be complete",
    detailsFn: (f) => `- Query explain plans and index additions for hot paths
- Redis or in-memory caching for computed results
- Next.js ISR/SSG where applicable
- Lazy loading and dynamic imports
- CDN configuration for static assets
- Database connection pool tuning for ${f.hostingTarget}
- Performance budget enforcement in CI`,
    outOfScope: "Full infrastructure autoscaling, ML-based optimization, load balancer config"
  },
  {
    title: "Security & Compliance",
    objective: "Harden security posture, implement compliance controls, and run security audit",
    scopeFn: (f) => `- Security audit of all ${f.apiStyle} endpoints
- Input sanitization and SQL injection prevention
- CSRF, XSS, clickjacking protections
- Rate limiting and abuse prevention
- ${f.authorizationStrategy} permission boundary audit
- Secrets rotation and credential hygiene
- Security headers and CORS policy hardening`,
    dependenciesFn: () => "All feature development must be functionally complete",
    detailsFn: (f) => `- Automated security scan in ${f.cicdExpectation} pipeline (e.g. Snyk, CodeQL)
- HTTP security headers (CSP, HSTS, X-Frame-Options)
- Rate limiting per endpoint and per user
- Input validation at all API boundaries
- Audit log review and anomaly detection hooks
- ${f.secretsConfigStrategy} secrets rotation procedure
- Penetration test checklist and remediation`,
    outOfScope: "Full SOC 2 certification, GDPR DPA, pen test execution (external)"
  },
  {
    title: "Testing & Quality Assurance",
    objective: "Build out the full test suite and quality gates",
    scopeFn: (f) => `- ${f.unitTests} unit test coverage for all business logic
- ${f.integrationTests} integration tests for API endpoints and DB
- ${f.e2eTests} E2E tests for critical user flows
- ${f.lintTypecheckFormat} lint, typecheck, and format enforcement
- Performance and security expectations: ${f.performanceSecurityExpectations}
- Test coverage reporting and threshold enforcement
- Automated test run in ${f.cicdExpectation} on every PR`,
    dependenciesFn: () => "All features and performance optimization must be complete",
    detailsFn: (f) => `- Jest/Vitest unit tests for all utility functions and hooks
- Supertest or equivalent for ${f.apiStyle} API integration tests
- Playwright or Cypress E2E for ${f.e2eTests} coverage level
- Coverage gate: fail CI below threshold
- ${f.lintTypecheckFormat} standards enforced in pre-commit and CI
- Snapshot tests for critical UI components
- Contract tests for third-party integrations`,
    outOfScope: "Load testing infrastructure, manual QA processes, accessibility audits (covered in earlier prompts)"
  },
  {
    title: "Documentation & Developer Experience",
    objective: "Write developer documentation, API docs, and onboarding guides",
    scopeFn: (f) => `- README with full local setup instructions for ${f.frontendFramework} + ${f.backendStack}
- API documentation for all ${f.apiStyle} endpoints
- Architecture decision records (ADRs) for key choices
- Environment variable reference with descriptions
- Contribution guide and coding standards
- Deployment runbook for ${f.hostingTarget}
- Data model and ERD documentation`,
    dependenciesFn: () => "Testing and security prompts must be complete",
    detailsFn: (f) => `- README sections: prerequisites, setup, environment, testing, deployment
- OpenAPI/Swagger spec or GraphQL schema documentation (per ${f.apiStyle})
- ADRs for: architecture pattern, database choice, auth strategy
- Storybook or component documentation if ${f.componentLibrary} is used
- Runbook: deploy, rollback, secrets rotation, DB migration
- CONTRIBUTING.md with PR process and code review guidelines`,
    outOfScope: "User-facing product documentation, marketing site, video tutorials"
  },
  {
    title: "Multi-tenancy & Advanced Permissions",
    objective: "Implement multi-tenant data isolation and advanced permission systems",
    scopeFn: (f) => `- Tenant isolation at the data layer (${f.multiTenancyRequirement} level)
- Per-tenant configuration and feature flags
- ${f.authorizationStrategy} with tenant-scoped permissions
- Tenant onboarding and provisioning flows
- Cross-tenant data prevention and audit
- Tenant-scoped API rate limiting`,
    dependenciesFn: () => "Foundation, Auth, and Core Domain prompts must be complete",
    detailsFn: (f) => `- Row-level security or schema-per-tenant in ${f.databaseEngine}
- Tenant context middleware injected into all API handlers
- Tenant admin role with isolated management scope
- Tenant provisioning wizard in onboarding flow
- Data export per-tenant for compliance
- Billing integration per-tenant seat count`,
    outOfScope: "Cross-tenant analytics, tenant marketplace, reseller tier"
  },
  {
    title: "Accessibility & Internationalization",
    objective: "Harden accessibility compliance and add i18n support",
    scopeFn: (f) => `- WCAG 2.1 AA compliance audit and remediation
- Keyboard navigation for all interactive elements
- Screen reader compatibility testing
${f.i18nExpectations ? `- Internationalization: ${f.i18nExpectations}` : "- i18n message extraction and locale support framework"}
- RTL layout support for applicable locales
- Accessible color contrast verification
- Focus management for modals and dynamic content`,
    dependenciesFn: () => "All UI-building prompts must be complete",
    detailsFn: (f) => `- Automated axe-core or similar a11y audit in CI
- Manual keyboard navigation walkthrough of all flows
- ARIA label audit and semantic HTML review
- i18n library integration (next-intl or react-i18next)
- Translation file structure and extraction workflow
- Locale switcher and locale-aware formatting (dates, numbers)`,
    outOfScope: "Machine translation, professional translation services, WCAG 2.2 AAA"
  },
  {
    title: "Mobile & Progressive Web App",
    objective: "Optimize mobile experience and add PWA capabilities",
    scopeFn: (f) => `- Mobile-first layout audit for ${f.responsiveExpectations}
- Touch gesture support and mobile navigation patterns
- Progressive Web App manifest and service worker
- Offline capability for key flows
- Push notification support (if applicable)
- App-like navigation and smooth transitions
- Mobile performance optimization`,
    dependenciesFn: () => "Primary user flows and accessibility must be complete",
    detailsFn: (f) => `- PWA manifest with icons, theme color, display mode
- Service worker for offline caching strategy
- Touch-friendly tap targets (minimum 44x44px)
- Bottom navigation or hamburger menu for mobile
- Viewport-aware image loading
- App install prompt and installation flow`,
    outOfScope: "Native app (React Native), app store submission, push notification service setup"
  },
  {
    title: "CI/CD, Environments & Deployment",
    objective: "Finalize CI/CD pipelines, environment parity, and zero-downtime deployment",
    scopeFn: (f) => `- Complete ${f.cicdExpectation} pipeline for all environments
- ${f.environmentStrategy} environment configuration
- ${f.dockerRequirement} Docker setup and container optimization
- Zero-downtime deployment strategy for ${f.hostingTarget}
- Database migration automation in deployment pipeline
- Rollback procedure and incident response runbook
- Environment health checks and smoke tests`,
    dependenciesFn: () => "Testing and documentation prompts must be complete",
    detailsFn: (f) => `- CI: lint → typecheck → test → build → security scan
- CD: staging deploy on merge to main, prod on tag/release
- Docker multi-stage build for production image
- ${f.secretsConfigStrategy} secrets in all environments
- DB migration run as pre-deployment step with dry-run
- Smoke test suite run post-deployment
- Automated rollback trigger on smoke test failure`,
    outOfScope: "Kubernetes cluster management, infrastructure provisioning (Terraform), DR site"
  },
  {
    title: "Observability & Monitoring",
    objective: "Implement production observability, alerting, and incident response tooling",
    scopeFn: (f) => `- Structured logging per ${f.loggingObservability} requirements
- APM and distributed tracing setup
- Error tracking integration (Sentry or equivalent)
- Uptime and latency alerting
- ${f.databaseEngine} performance monitoring
- Business metric dashboards (conversion, retention, errors)
- On-call runbook and escalation procedure`,
    dependenciesFn: () => "Deployment and CI/CD prompt must be complete",
    detailsFn: (f) => `- Structured JSON logging with correlation IDs
- OpenTelemetry traces for all ${f.apiStyle} requests
- Error budget and SLO definition
- Alert rules: error rate, p99 latency, DB connection saturation
- Dashboard: key business KPIs + infrastructure health
- Log aggregation (Datadog, Grafana, or CloudWatch per ${f.hostingTarget})
- Incident response playbook per alert type`,
    outOfScope: "Chaos engineering, full SRE program, incident management tooling (PagerDuty setup)"
  },
  {
    title: "Launch Preparation & Production Hardening",
    objective: "Final production hardening, launch checklist, and go-live verification",
    scopeFn: (f) => `- Pre-launch security and performance checklist
- Load testing for ${f.hostingTarget} production capacity
- Data backup and recovery verification
- Final ${f.performanceSecurityExpectations} validation
- Stakeholder demo environment and acceptance sign-off
- Production cutover plan and DNS/CDN configuration
- Post-launch monitoring plan and rollback window`,
    dependenciesFn: () => "All previous prompts must be complete and approved",
    detailsFn: (f) => `- Pre-flight: run full test suite, security scan, lighthouse audit
- Load test to validate ${f.hostingTarget} handles expected traffic
- Verify backup/restore procedure works end-to-end
- Production environment smoke test post-cutover
- Feature flag based rollout for risky features
- ${f.cicdExpectation} prod deploy with approval gate
- 72-hour hypercare monitoring window with on-call coverage`,
    outOfScope: "Ongoing operations, SRE retainer, post-launch feature development"
  }
];

function generateMultiPrompts(form: FormValues): string[] {
  const creativity = getCreativityModifier(form.creativityWeight);
  const count = Math.min(form.promptCount, PROMPT_SEQUENCE.length);

  const baseIntro = `# ${form.productName} — Implementation Sequence

**Creativity Weight:** ${form.creativityWeight} (${creativity.tone})
**Total Prompts:** ${form.promptCount}
**Approach:** ${creativity.scope} with ${creativity.detail} instructions
**Verbosity:** ${form.outputVerbosity} | **Strictness:** ${form.strictnessLevel}`;

  return PROMPT_SEQUENCE.slice(0, count).map((seq, index) => {
    const number = index + 1;
    return `${baseIntro}

---

## Prompt ${number}: ${seq.title}

**Objective:** ${seq.objective}

**Dependencies:** ${seq.dependenciesFn(number)}

### Scope
${seq.scopeFn(form)}

### Implementation Details
${seq.detailsFn(form)}
- Approach: ${creativity.tone}
- Innovation: ${creativity.innovation}
- Follow ${form.strictnessLevel} implementation guidelines

### Acceptance Criteria
- All in-scope items are implemented and verified
- Code passes ${form.lintTypecheckFormat} lint/typecheck/format checks
- No regressions in previously delivered prompts
- ${form.performanceSecurityExpectations ? `Performance/security: ${form.performanceSecurityExpectations}` : "Security best practices applied"}
- Deliverables are demo-ready and reviewable

### Out of Scope
${seq.outOfScope}

---
**Generator:** Built-in | **Creativity:** ${form.creativityWeight}`;
  });
}

export function generateDeterministicPrompt(form: FormValues): PromptOutput {
  const metadata = {
    creativityWeight: form.creativityWeight,
    promptCount: form.outputMode === "multi" ? form.promptCount : undefined,
    outputVerbosity: form.outputVerbosity,
    strictnessLevel: form.strictnessLevel
  };

  if (form.outputMode === "single") {
    return {
      type: "single",
      prompts: generateSinglePrompt(form),
      generatorType: "Built-in",
      metadata
    };
  }

  return {
    type: "multi",
    prompts: generateMultiPrompts(form),
    generatorType: "Built-in", 
    metadata
  };
}
