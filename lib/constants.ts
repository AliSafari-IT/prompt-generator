import { Preset } from "./schemas";

export const FRONTEND_OPTIONS = [
  "Next.js + TypeScript",
  "React + Vite + TypeScript", 
  "Nuxt + TypeScript",
  "SvelteKit + TypeScript",
  "Angular + TypeScript",
  "Vue.js + TypeScript"
] as const;

export const BACKEND_OPTIONS = [
  "Next.js API routes / server actions",
  "Node.js + Express",
  "Node.js + NestJS",
  "Serverless functions",
  "Supabase backend",
  "Firebase backend",
  "Python + FastAPI",
  "Go + Gin"
] as const;

export const ARCHITECTURE_OPTIONS = [
  "monolith",
  "modular-monolith", 
  "microservices"
] as const;

export const DATABASE_OPTIONS = [
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Supabase Postgres",
  "Firebase Firestore",
  "SQLite",
  "PlanetScale",
  "Neon"
] as const;

export const API_STYLES = [
  "REST",
  "GraphQL",
  "tRPC",
  "Hybrid REST + webhooks"
] as const;

export const PRESETS: Preset[] = [
  {
    name: "SaaS Dashboard",
    description: "B2B SaaS platform with user management, analytics, and subscription features",
    values: {
      productName: "AnalyticsFlow",
      appSummary: "B2B analytics dashboard for tracking business metrics and team performance",
      problemStatement: "Teams struggle to visualize and understand their business metrics in one centralized location",
      targetUsers: "Business analysts, team leads, executives, and data scientists",
      businessGoals: "Increase user engagement by 40%, reduce reporting time by 60%, achieve 1000 paying customers",
      successCriteria: "Daily active users > 500, customer retention > 85%, NPS score > 50",
      frontendFramework: "Next.js + TypeScript",
      stylingPreference: "TailwindCSS with professional design system",
      componentLibrary: "shadcn/ui",
      backendStack: "Node.js + NestJS",
      apiStyle: "REST",
      authenticationStrategy: "Email/password + OAuth (Google, Microsoft)",
      authorizationStrategy: "Role-based access control (admin, manager, viewer)",
      architecturePattern: "modular-monolith",
      databaseEngine: "PostgreSQL",
      ormPreference: "Prisma",
      hostingTarget: "Vercel + Railway",
      unitTests: "comprehensive",
      integrationTests: "basic",
      e2eTests: "basic",
      lintTypecheckFormat: "strict"
    }
  },
  {
    name: "Marketplace",
    description: "Multi-vendor marketplace with listings, payments, and reviews",
    values: {
      productName: "CraftHub",
      appSummary: "Online marketplace for handmade goods and artisan products",
      problemStatement: "Artisans need a dedicated platform to sell their handmade products without high commission fees",
      targetUsers: "Artisans, crafters, small business owners, and handmade product enthusiasts",
      businessGoals: "Onboard 500 sellers, achieve 10,000 active buyers, process $1M in transactions",
      successCriteria: "Gross merchandise volume > $1M, seller retention > 80%, buyer satisfaction > 90%",
      frontendFramework: "Next.js + TypeScript",
      stylingPreference: "Modern, clean design with product-focused layouts",
      componentLibrary: "Headless UI",
      backendStack: "Node.js + Express",
      apiStyle: "REST + webhooks",
      authenticationStrategy: "Email/password + social login",
      authorizationStrategy: "Multi-role system (buyer, seller, admin)",
      architecturePattern: "modular-monolith",
      databaseEngine: "PostgreSQL",
      ormPreference: "Prisma",
      hostingTarget: "AWS",
      backgroundJobs: "Bull queue for processing payments and notifications",
      unitTests: "comprehensive",
      integrationTests: "comprehensive",
      e2eTests: "basic"
    }
  },
  {
    name: "AI Workflow App",
    description: "AI-powered workflow automation platform",
    values: {
      productName: "FlowAI",
      appSummary: "AI-driven workflow automation platform for business processes",
      problemStatement: "Businesses spend too much time on repetitive manual tasks that could be automated",
      targetUsers: "Operations managers, business analysts, and process owners",
      businessGoals: "Reduce manual processing time by 70%, support 1000 workflows, achieve enterprise adoption",
      successCriteria: "Workflow completion rate > 95%, user satisfaction > 4.5/5, processing time reduction > 70%",
      frontendFramework: "Next.js + TypeScript",
      stylingPreference: "Modern, tech-forward design with dark mode support",
      backendStack: "Node.js + NestJS",
      apiStyle: "GraphQL",
      authenticationStrategy: "SSO/SAML ready",
      authorizationStrategy: "Enterprise-grade RBAC",
      architecturePattern: "microservices",
      databaseEngine: "PostgreSQL",
      ormPreference: "Prisma",
      hostingTarget: "AWS",
      backgroundJobs: "Redis + Bull for AI processing queues",
      unitTests: "comprehensive",
      integrationTests: "comprehensive",
      e2eTests: "comprehensive"
    }
  },
  {
    name: "Admin Portal",
    description: "Internal admin dashboard for managing business operations",
    values: {
      productName: "OpsCenter",
      appSummary: "Internal admin portal for managing users, content, and business operations",
      problemStatement: "Admin teams need a centralized dashboard to manage all aspects of business operations",
      targetUsers: "Administrators, operations staff, support teams, and managers",
      businessGoals: "Improve admin efficiency by 50%, reduce training time, centralize all admin functions",
      successCriteria: "Task completion time < 2 minutes, user satisfaction > 4.0/5, zero downtime",
      frontendFramework: "Next.js + TypeScript",
      stylingPreference: "Professional, utilitarian design focused on efficiency",
      backendStack: "Next.js API routes / server actions",
      apiStyle: "REST",
      authenticationStrategy: "SSO/SAML ready",
      authorizationStrategy: "Role-based with granular permissions",
      architecturePattern: "monolith",
      databaseEngine: "PostgreSQL",
      ormPreference: "Prisma",
      hostingTarget: "Vercel",
      unitTests: "basic",
      integrationTests: "basic",
      e2eTests: "none",
      lintTypecheckFormat: "strict"
    }
  },
  {
    name: "Internal Business Platform",
    description: "Comprehensive internal platform for team collaboration and productivity",
    values: {
      productName: "TeamHub",
      appSummary: "All-in-one internal platform for team collaboration, project management, and productivity",
      problemStatement: "Teams use too many disconnected tools for communication, project management, and documentation",
      targetUsers: "Employees, team leads, project managers, and department heads",
      businessGoals: "Reduce tool fragmentation by 80%, improve team collaboration, increase productivity",
      successCriteria: "Daily active users > 90%, feature adoption > 75%, user satisfaction > 4.2/5",
      frontendFramework: "Next.js + TypeScript",
      stylingPreference: "Clean, professional design with excellent UX",
      backendStack: "Node.js + NestJS",
      apiStyle: "REST",
      authenticationStrategy: "SSO/SAML ready",
      authorizationStrategy: "Department-based access control",
      architecturePattern: "modular-monolith",
      databaseEngine: "PostgreSQL",
      ormPreference: "Prisma",
      hostingTarget: "Vercel + Railway",
      backgroundJobs: "Email notifications and data processing",
      unitTests: "comprehensive",
      integrationTests: "basic",
      e2eTests: "basic"
    }
  }
];

export const DEFAULT_VALUES = {
  // Product — intentionally blank so user fills these in
  productName: "",
  appSummary: "",
  problemStatement: "",
  targetUsers: "",
  businessGoals: "",
  successCriteria: "",

  // Frontend
  frontendFramework: "Next.js + TypeScript",
  stylingPreference: "TailwindCSS",
  responsiveExpectations: "Mobile-first, fully responsive across all screen sizes",
  accessibilityExpectations: "WCAG 2.1 AA compliance, keyboard navigation, screen reader support",
  uxStyle: "Modern, clean, professional",

  // Backend
  backendStack: "Next.js API routes / server actions",
  apiStyle: "REST",
  authenticationStrategy: "Email/password + OAuth (Google)",
  authorizationStrategy: "Role-based access control (RBAC)",

  // Architecture
  architecturePattern: "modular-monolith" as const,
  loggingObservability: "Structured logging + Sentry error tracking",
  multiTenancyRequirement: "none" as const,

  // Database
  databaseEngine: "PostgreSQL",
  ormPreference: "Prisma",
  migrationStrategy: "Prisma Migrate",

  // Deployment
  dockerRequirement: "basic" as const,
  cicdExpectation: "GitHub Actions",
  hostingTarget: "Vercel",
  environmentStrategy: "dev / staging / production",
  secretsConfigStrategy: "Environment variables via .env files",

  // Testing
  unitTests: "basic" as const,
  integrationTests: "basic" as const,
  e2eTests: "basic" as const,
  lintTypecheckFormat: "strict" as const,
  performanceSecurityExpectations: "Standard security best practices, p99 < 500ms",

  // Delivery
  creativityWeight: 0.30,
  outputMode: "single" as const,
  promptCount: 1,
  outputVerbosity: "standard" as const,
  strictnessLevel: "standard" as const,
};
