import type { PromptFormState } from "@/lib/types";

export const optionGroups = {
  frontendStack: [
    "Next.js + TypeScript",
    "React + Vite + TypeScript",
    "Nuxt + TypeScript",
    "SvelteKit + TypeScript"
  ],
  backendType: [
    "Next.js API routes / server actions",
    "Node.js + Express",
    "Node.js + NestJS",
    "Serverless functions",
    "Supabase backend",
    "Firebase backend"
  ],
  architecturePattern: [
    "Modular monolith",
    "Layered MVC",
    "Hexagonal architecture",
    "Event-driven services",
    "Microservices",
    "Serverless-first"
  ],
  apiStyle: ["REST", "GraphQL", "tRPC", "Hybrid REST + webhooks"],
  authModel: [
    "Email/password + OAuth",
    "Magic link",
    "SSO/SAML ready",
    "Role-based auth with admin portal"
  ],
  database: ["PostgreSQL", "MySQL", "MongoDB", "Supabase Postgres", "Firebase Firestore", "SQLite"],
  orm: ["Prisma", "Drizzle", "TypeORM", "Mongoose", "Supabase client", "Native SQL"],
  deployment: ["Vercel", "AWS", "Azure", "Google Cloud", "Railway", "Docker on VPS"],
  optionalModules: [
    "Analytics dashboard",
    "Notifications",
    "Billing and subscriptions",
    "Admin panel",
    "Audit logs",
    "File uploads",
    "Search",
    "AI-powered assistant",
    "Background jobs",
    "Internationalization"
  ],
  deliveryArtifacts: [
    "Architecture diagram",
    "ERD and data model",
    "API contract",
    "Testing strategy",
    "CI/CD plan",
    "Observability plan",
    "Security checklist",
    "Phased roadmap"
  ]
} as const;

export const defaultPromptFormState: PromptFormState = {
  productName: "Prompt Generator",
  appCategory: "AI-assisted full-stack web app planning platform",
  targetUsers: "Product builders, founders, agencies, and development teams",
  problemStatement:
    "Teams need a fast way to convert scattered product requirements into a clean, implementation-ready prompt for building a full-stack web application.",
  coreFeatures:
    "Structured multi-section form, prompt composition engine, save and refine workflow, reusable templates, architecture recommendations, and export or copy actions.",
  frontendStack: "Next.js + TypeScript",
  designDirection:
    "Create a polished, modern, responsive experience with a premium dashboard feel, strong hierarchy, and a clean but distinctive visual identity.",
  userFlows:
    "Landing on the builder, filling product and system inputs, generating a prompt, refining it with AI, copying or exporting the result, and iterating quickly.",
  accessibilityNeeds:
    "WCAG-aware semantics, keyboard support, clear focus states, color contrast, and mobile-first responsive behavior.",
  backendType: "Next.js API routes / server actions",
  architecturePattern: "Modular monolith",
  apiStyle: "REST",
  authModel: "Role-based auth with admin portal",
  securityRequirements:
    "Validate all inputs, protect prompt history, isolate tenant data if multi-tenant, include secure auth flows, and document authorization boundaries.",
  database: "PostgreSQL",
  orm: "Prisma",
  deployment: "Vercel",
  integrations:
    "OpenAI for prompt refinement, email notifications, optional analytics, and object storage for exported assets.",
  constraints:
    "Production-ready TypeScript codebase, maintainable folder structure, clean environment variable handling, testing coverage for key flows, and clear setup instructions.",
  optionalModules: ["Analytics dashboard", "Admin panel", "AI-powered assistant", "Phased roadmap"],
  deliveryArtifacts: ["Architecture diagram", "ERD and data model", "API contract", "Testing strategy", "CI/CD plan"]
};

function bulletize(value: string) {
  return value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => `- ${item}`)
    .join("\n");
}

export function buildPrompt(form: PromptFormState) {
  const optionalModules = form.optionalModules.length ? bulletize(form.optionalModules.join(",")) : "- None specified";
  const deliveryArtifacts = form.deliveryArtifacts.length
    ? bulletize(form.deliveryArtifacts.join(","))
    : "- None specified";

  return `Create a comprehensive full-stack web application plan and implementation prompt for the following product.

Project overview
- Product name: ${form.productName}
- App category: ${form.appCategory}
- Target users: ${form.targetUsers}

Problem to solve
${bulletize(form.problemStatement)}

Core product capabilities
${bulletize(form.coreFeatures)}

Frontend requirements
- Preferred frontend stack: ${form.frontendStack}
- UX and visual direction:
${bulletize(form.designDirection)}
- Key user flows:
${bulletize(form.userFlows)}
- Accessibility and responsive requirements:
${bulletize(form.accessibilityNeeds)}

Backend and architecture requirements
- Preferred backend option: ${form.backendType}
- Architecture pattern: ${form.architecturePattern}
- API style: ${form.apiStyle}
- Authentication and authorization: ${form.authModel}
- Security and business-rule expectations:
${bulletize(form.securityRequirements)}

Data and infrastructure requirements
- Database option: ${form.database}
- ORM or data access strategy: ${form.orm}
- Deployment target: ${form.deployment}
- Third-party integrations:
${bulletize(form.integrations)}
- Constraints and non-functional requirements:
${bulletize(form.constraints)}

Optional modules to include
${optionalModules}

Expected delivery artifacts
${deliveryArtifacts}

Instructions for the generated solution
- Produce a production-minded solution for a modern full-stack web app.
- Include frontend architecture, backend architecture, data model guidance, API boundaries, deployment notes, and testing strategy.
- Recommend a clean folder structure and explain major modules and responsibilities.
- Call out key tradeoffs for the chosen backend, architecture, and database options.
- Include security, observability, and maintainability considerations.
- If useful, propose phased implementation milestones from MVP to later enhancements.
- Keep the output concrete enough that an engineer or AI coding agent can start implementation immediately.`;
}
