import { z } from "zod";

export const formSchema = z.object({
  // Product
  productName: z.string().min(1, "Product name is required"),
  appSummary: z.string().min(1, "App summary is required"),
  problemStatement: z.string().min(1, "Problem statement is required"),
  targetUsers: z.string().min(1, "Target users are required"),
  businessGoals: z.string().min(1, "Business goals are required"),
  successCriteria: z.string().min(1, "Success criteria are required"),

  // Frontend
  frontendFramework: z.string().min(1, "Frontend framework is required"),
  stylingPreference: z.string().min(1, "Styling preference is required"),
  componentLibrary: z.string().optional(),
  responsiveExpectations: z.string().min(1, "Responsive expectations are required"),
  accessibilityExpectations: z.string().min(1, "Accessibility expectations are required"),
  i18nExpectations: z.string().optional(),
  uxStyle: z.string().min(1, "UX style preference is required"),

  // Backend
  backendStack: z.string().min(1, "Backend stack is required"),
  apiStyle: z.string().min(1, "API style is required"),
  authenticationStrategy: z.string().min(1, "Authentication strategy is required"),
  authorizationStrategy: z.string().min(1, "Authorization strategy is required"),
  backgroundJobs: z.string().optional(),
  fileUploadNeeds: z.string().optional(),
  notificationNeeds: z.string().optional(),

  // Architecture
  architecturePattern: z.enum(["monolith", "modular-monolith", "microservices"]),
  bffPreference: z.string().optional(),
  workerServiceSeparation: z.string().optional(),
  sharedContracts: z.string().optional(),
  loggingObservability: z.string().min(1, "Logging/observability expectations are required"),
  multiTenancyRequirement: z.enum(["none", "basic", "advanced"]),

  // Database
  databaseEngine: z.string().min(1, "Database engine is required"),
  ormPreference: z.string().min(1, "ORM preference is required"),
  migrationStrategy: z.string().min(1, "Migration strategy is required"),
  seedDataRequirement: z.string().optional(),
  domainModelNotes: z.string().optional(),

  // Deployment/DevOps
  dockerRequirement: z.enum(["none", "basic", "advanced"]),
  cicdExpectation: z.string().min(1, "CI/CD expectations are required"),
  hostingTarget: z.string().min(1, "Hosting target is required"),
  environmentStrategy: z.string().min(1, "Environment strategy is required"),
  secretsConfigStrategy: z.string().min(1, "Secrets/config strategy is required"),

  // Testing/Quality
  unitTests: z.enum(["none", "basic", "comprehensive"]),
  integrationTests: z.enum(["none", "basic", "comprehensive"]),
  e2eTests: z.enum(["none", "basic", "comprehensive"]),
  lintTypecheckFormat: z.enum(["none", "basic", "strict"]),
  performanceSecurityExpectations: z.string().min(1, "Performance/security expectations are required"),

  // Delivery Style
  outputMode: z.enum(["single", "multi"]),
  promptCount: z.number().min(1).max(20).default(1),
  outputVerbosity: z.enum(["concise", "standard", "detailed"]),
  strictnessLevel: z.enum(["flexible", "standard", "strict"]),
  creativityWeight: z.number().min(0.05).max(1.00).default(0.30),

  // Constraints
  thingsToAvoid: z.string().optional(),
  nonGoals: z.string().optional(),
  mandatoryTechnologies: z.string().optional(),
  prohibitedTechnologies: z.string().optional(),
});

export type FormValues = z.infer<typeof formSchema>;

export const presetSchema = z.object({
  name: z.string(),
  description: z.string(),
  values: formSchema.partial(),
});

export type Preset = z.infer<typeof presetSchema>;
