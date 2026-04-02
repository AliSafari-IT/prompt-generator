import { generateDeterministicPrompt } from "@/lib/deterministic-composer";
import type { FormValues } from "@/lib/schemas";

describe("Deterministic Composer", () => {
  const createMockForm = (overrides: Partial<FormValues> = {}): FormValues => ({
    productName: "Test App",
    appSummary: "A test application",
    problemStatement: "Testing problem",
    targetUsers: "Test users",
    businessGoals: "Test goals",
    successCriteria: "Test success",
    frontendFramework: "Next.js + TypeScript",
    stylingPreference: "TailwindCSS",
    responsiveExpectations: "Mobile-first",
    accessibilityExpectations: "WCAG compliance",
    uxStyle: "Modern",
    backendStack: "Node.js + Express",
    apiStyle: "REST",
    authenticationStrategy: "Email/password",
    authorizationStrategy: "Role-based",
    architecturePattern: "monolith",
    multiTenancyRequirement: "none",
    databaseEngine: "PostgreSQL",
    ormPreference: "Prisma",
    migrationStrategy: "Prisma migrate",
    loggingObservability: "Basic logging",
    dockerRequirement: "basic",
    cicdExpectation: "GitHub Actions",
    hostingTarget: "Vercel",
    environmentStrategy: "Dev/staging/prod",
    secretsConfigStrategy: "Environment variables",
    unitTests: "basic",
    integrationTests: "basic",
    e2eTests: "basic",
    lintTypecheckFormat: "strict",
    performanceSecurityExpectations: "Standard security",
    outputMode: "single",
    promptCount: 1,
    outputVerbosity: "standard",
    strictnessLevel: "standard",
    creativityWeight: 0.30,
    ...overrides,
  });

  describe("Single Prompt Generation", () => {
    it("should generate a single prompt", () => {
      const form = createMockForm();
      const result = generateDeterministicPrompt(form);

      expect(result.type).toBe("single");
      expect(result.generatorType).toBe("Built-in");
      expect(typeof result.prompts).toBe("string");
      expect(result.metadata.creativityWeight).toBe(0.30);
    });

    it("should include all required sections", () => {
      const form = createMockForm();
      const result = generateDeterministicPrompt(form);
      const prompt = result.prompts as string;

      expect(prompt).toContain("# Test App - Implementation Brief");
      expect(prompt).toContain("## Project Overview");
      expect(prompt).toContain("## Frontend Requirements");
      expect(prompt).toContain("## Backend Requirements");
      expect(prompt).toContain("## Architecture");
      expect(prompt).toContain("## Database & Data");
      expect(prompt).toContain("## Implementation Instructions");
    });

    it("should reflect creativity weight in output", () => {
      const conservativeForm = createMockForm({ creativityWeight: 0.10 });
      const creativeForm = createMockForm({ creativityWeight: 0.80 });

      const conservativeResult = generateDeterministicPrompt(conservativeForm);
      const creativeResult = generateDeterministicPrompt(creativeForm);

      const conservativePrompt = conservativeResult.prompts as string;
      const creativePrompt = creativeResult.prompts as string;

      expect(conservativePrompt).toContain("conservative, pragmatic, implementation-focused");
      expect(creativePrompt).toContain("exploratory, inventive, boundary-pushing");
    });
  });

  describe("Multi-Prompt Generation", () => {
    it("should generate multiple prompts when mode is multi", () => {
      const form = createMockForm({ 
        outputMode: "multi", 
        promptCount: 3 
      });
      const result = generateDeterministicPrompt(form);

      expect(result.type).toBe("multi");
      expect(result.generatorType).toBe("Built-in");
      expect(Array.isArray(result.prompts)).toBe(true);
      expect(result.prompts).toHaveLength(3);
      expect(result.metadata.promptCount).toBe(3);
    });

    it("should create sequential prompts with dependencies", () => {
      const form = createMockForm({ 
        outputMode: "multi", 
        promptCount: 2 
      });
      const result = generateDeterministicPrompt(form);
      const prompts = result.prompts as string[];

      // First prompt should have no dependencies
      expect(prompts[0]).toContain("**Dependencies:** None");

      // Second prompt should depend on first
      expect(prompts[1]).toContain("**Dependencies:** Prompt 1");
    });

    it("should limit prompts to requested count", () => {
      const form = createMockForm({ 
        outputMode: "multi", 
        promptCount: 5 
      });
      const result = generateDeterministicPrompt(form);

      expect(result.prompts).toHaveLength(5);
    });

    it("should handle minimum prompt count", () => {
      const form = createMockForm({ 
        outputMode: "multi", 
        promptCount: 1 
      });
      const result = generateDeterministicPrompt(form);

      expect(result.prompts).toHaveLength(1);
      const prompt = result.prompts as string[];
      expect(prompt[0]).toContain("## Prompt 1: Foundation & Setup");
    });
  });

  describe("Creativity Weight Variations", () => {
    it("should adjust tone based on creativity weight", () => {
      const testCases = [
        { weight: 0.05, expectedTone: "conservative, pragmatic, implementation-focused" },
        { weight: 0.15, expectedTone: "conservative, pragmatic, implementation-focused" },
        { weight: 0.30, expectedTone: "balanced, practical, production-ready" },
        { weight: 0.45, expectedTone: "creative, innovative, forward-thinking" },
        { weight: 0.60, expectedTone: "creative, innovative, forward-thinking" },
        { weight: 0.80, expectedTone: "exploratory, inventive, boundary-pushing" },
        { weight: 1.00, expectedTone: "exploratory, inventive, boundary-pushing" },
      ];

      testCases.forEach(({ weight, expectedTone }) => {
        const form = createMockForm({ creativityWeight: weight });
        const result = generateDeterministicPrompt(form);
        const prompt = result.prompts as string;

        expect(prompt).toContain(expectedTone);
      });
    });
  });

  describe("Metadata", () => {
    it("should include correct metadata", () => {
      const form = createMockForm({ 
        outputMode: "multi",
        promptCount: 4,
        outputVerbosity: "detailed",
        strictnessLevel: "strict",
        creativityWeight: 0.75
      });
      const result = generateDeterministicPrompt(form);

      expect(result.metadata).toEqual({
        creativityWeight: 0.75,
        promptCount: 4,
        outputVerbosity: "detailed",
        strictnessLevel: "strict"
      });
    });

    it("should not include promptCount for single mode", () => {
      const form = createMockForm({ outputMode: "single" });
      const result = generateDeterministicPrompt(form);

      expect(result.metadata.promptCount).toBeUndefined();
    });
  });

  describe("Edge Cases", () => {
    it("should handle maximum creativity weight", () => {
      const form = createMockForm({ creativityWeight: 1.00 });
      const result = generateDeterministicPrompt(form);

      expect(result.metadata.creativityWeight).toBe(1.00);
      expect(result.prompts as string).toContain("exploratory, inventive, boundary-pushing");
    });

    it("should handle minimum creativity weight", () => {
      const form = createMockForm({ creativityWeight: 0.05 });
      const result = generateDeterministicPrompt(form);

      expect(result.metadata.creativityWeight).toBe(0.05);
      expect(result.prompts as string).toContain("conservative, pragmatic, implementation-focused");
    });

    it("should handle large prompt counts", () => {
      const form = createMockForm({ 
        outputMode: "multi", 
        promptCount: 10 
      });
      const result = generateDeterministicPrompt(form);

      expect(result.prompts).toHaveLength(10);
      expect(result.metadata.promptCount).toBe(10);
    });
  });
});
