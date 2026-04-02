"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formSchema, type FormValues } from "@/lib/schemas";
import {
  PRESETS,
  DEFAULT_VALUES,
  FRONTEND_OPTIONS,
  BACKEND_OPTIONS,
  DATABASE_OPTIONS,
  API_STYLES
} from "@/lib/constants";
import { FormField, InputField, TextareaField, SelectField, SliderField } from "./ui/form-field";

interface PromptFormProps {
  onSubmit: (data: FormValues) => void;
  loading?: boolean;
}

export function PromptForm({ onSubmit, loading = false }: PromptFormProps) {
  const [selectedPreset, setSelectedPreset] = useState<string>("");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isDirty }
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: DEFAULT_VALUES
  });

  const outputMode = watch("outputMode");
  const creativityWeight = watch("creativityWeight");

  // Load draft from localStorage on mount
  useEffect(() => {
    const savedDraft = localStorage.getItem("prompt-generator-draft");
    if (savedDraft) {
      try {
        const draft = JSON.parse(savedDraft);
        Object.keys(draft).forEach((key) => {
          setValue(key as keyof FormValues, draft[key]);
        });
      } catch {
        // ignore malformed draft
      }
    }
  }, [setValue]);

  // Save draft to localStorage on changes
  useEffect(() => {
    if (isDirty) {
      const subscription = watch((value) => {
        localStorage.setItem("prompt-generator-draft", JSON.stringify(value));
      });
      return () => subscription.unsubscribe();
    }
  }, [watch, isDirty]);

  const handlePresetSelect = (presetName: string) => {
    const preset = PRESETS.find((p) => p.name === presetName);
    if (preset) {
      setSelectedPreset(presetName);
      Object.keys(preset.values).forEach((key) => {
        setValue(key as keyof FormValues, preset.values[key as keyof FormValues]);
      });
    }
  };

  const handleReset = () => {
    reset(DEFAULT_VALUES);
    setSelectedPreset("");
    localStorage.removeItem("prompt-generator-draft");
  };

  const handleFormSubmit = (data: FormValues) => onSubmit(data);

  return (
    <form className="prompt-form" onSubmit={handleSubmit(handleFormSubmit)}>
      {/* Presets Section */}
      <section className="form-section">
        <h2>Quick Start Templates</h2>
        <div className="preset-grid">
          <button
            type="button"
            className={`preset-button ${!selectedPreset ? "active" : ""}`}
            onClick={handleReset}
          >
            <strong>Custom</strong>
            <span>Start from scratch</span>
          </button>
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              className={`preset-button ${selectedPreset === preset.name ? "active" : ""}`}
              onClick={() => handlePresetSelect(preset.name)}
            >
              <strong>{preset.name}</strong>
              <span>{preset.description}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Product Section */}
      <section className="form-section">
        <h2>Product Definition</h2>
        <div className="form-grid">
          <FormField label="Product Name" name="productName" error={errors.productName?.message} required>
            <InputField
              name="productName"
              register={register}
              error={errors.productName?.message}
              placeholder="My Awesome App"
              required
            />
          </FormField>

          <FormField label="App Summary" name="appSummary" error={errors.appSummary?.message} required>
            <TextareaField
              name="appSummary"
              register={register}
              error={errors.appSummary?.message}
              placeholder="Brief description of what your app does"
              required
            />
          </FormField>

          <FormField label="Problem Statement" name="problemStatement" error={errors.problemStatement?.message} required>
            <TextareaField
              name="problemStatement"
              register={register}
              error={errors.problemStatement?.message}
              placeholder="What problem does this solve?"
              required
            />
          </FormField>

          <FormField label="Target Users" name="targetUsers" error={errors.targetUsers?.message} required>
            <TextareaField
              name="targetUsers"
              register={register}
              error={errors.targetUsers?.message}
              placeholder="Who are you building this for?"
              required
            />
          </FormField>

          <FormField label="Business Goals" name="businessGoals" error={errors.businessGoals?.message} required>
            <TextareaField
              name="businessGoals"
              register={register}
              error={errors.businessGoals?.message}
              placeholder="What are the key business objectives?"
              required
            />
          </FormField>

          <FormField label="Success Criteria" name="successCriteria" error={errors.successCriteria?.message} required>
            <TextareaField
              name="successCriteria"
              register={register}
              error={errors.successCriteria?.message}
              placeholder="How will you measure success?"
              required
            />
          </FormField>
        </div>
      </section>

      {/* Frontend Section */}
      <section className="form-section">
        <h2>Frontend Requirements</h2>
        <div className="form-grid">
          <FormField
            label="Frontend Framework"
            name="frontendFramework"
            error={errors.frontendFramework?.message}
            required
          >
            <SelectField
              name="frontendFramework"
              register={register}
              error={errors.frontendFramework?.message}
              options={FRONTEND_OPTIONS.map((opt) => ({ value: opt, label: opt }))}
              required
            />
          </FormField>

          <FormField
            label="Styling Preference"
            name="stylingPreference"
            error={errors.stylingPreference?.message}
            required
          >
            <InputField
              name="stylingPreference"
              register={register}
              error={errors.stylingPreference?.message}
              placeholder="TailwindCSS, CSS Modules, Styled Components, etc."
              required
            />
          </FormField>

          <FormField label="Component Library" name="componentLibrary" hint="Optional">
            <InputField
              name="componentLibrary"
              register={register}
              placeholder="shadcn/ui, Material-UI, Ant Design, etc."
            />
          </FormField>

          <FormField
            label="Responsive Expectations"
            name="responsiveExpectations"
            error={errors.responsiveExpectations?.message}
            required
          >
            <TextareaField
              name="responsiveExpectations"
              register={register}
              error={errors.responsiveExpectations?.message}
              placeholder="Mobile-first, tablet support, desktop layouts, etc."
              required
            />
          </FormField>

          <FormField
            label="Accessibility Expectations"
            name="accessibilityExpectations"
            error={errors.accessibilityExpectations?.message}
            required
          >
            <TextareaField
              name="accessibilityExpectations"
              register={register}
              error={errors.accessibilityExpectations?.message}
              placeholder="WCAG compliance, keyboard navigation, screen readers, etc."
              required
            />
          </FormField>

          <FormField label="i18n Expectations" name="i18nExpectations" hint="Optional">
            <InputField
              name="i18nExpectations"
              register={register}
              placeholder="English only, multi-locale, RTL support, etc."
            />
          </FormField>

          <FormField label="UX Style" name="uxStyle" error={errors.uxStyle?.message} required>
            <InputField
              name="uxStyle"
              register={register}
              error={errors.uxStyle?.message}
              placeholder="Modern, minimalist, enterprise, playful, etc."
              required
            />
          </FormField>
        </div>
      </section>

      {/* Backend Section */}
      <section className="form-section">
        <h2>Backend Requirements</h2>
        <div className="form-grid">
          <FormField label="Backend Stack" name="backendStack" error={errors.backendStack?.message} required>
            <SelectField
              name="backendStack"
              register={register}
              error={errors.backendStack?.message}
              options={BACKEND_OPTIONS.map((opt) => ({ value: opt, label: opt }))}
              required
            />
          </FormField>

          <FormField label="API Style" name="apiStyle" error={errors.apiStyle?.message} required>
            <SelectField
              name="apiStyle"
              register={register}
              error={errors.apiStyle?.message}
              options={API_STYLES.map((opt) => ({ value: opt, label: opt }))}
              required
            />
          </FormField>

          <FormField
            label="Authentication Strategy"
            name="authenticationStrategy"
            error={errors.authenticationStrategy?.message}
            required
          >
            <InputField
              name="authenticationStrategy"
              register={register}
              error={errors.authenticationStrategy?.message}
              placeholder="Email/password, OAuth, magic link, SSO, etc."
              required
            />
          </FormField>

          <FormField
            label="Authorization Strategy"
            name="authorizationStrategy"
            error={errors.authorizationStrategy?.message}
            required
          >
            <InputField
              name="authorizationStrategy"
              register={register}
              error={errors.authorizationStrategy?.message}
              placeholder="Role-based, attribute-based, permissions, etc."
              required
            />
          </FormField>

          <FormField label="Background Jobs" name="backgroundJobs" hint="Optional">
            <InputField
              name="backgroundJobs"
              register={register}
              placeholder="Bull queue, cron jobs, Inngest, etc."
            />
          </FormField>

          <FormField label="File Upload Needs" name="fileUploadNeeds" hint="Optional">
            <InputField
              name="fileUploadNeeds"
              register={register}
              placeholder="Images, documents, S3, local storage, etc."
            />
          </FormField>

          <FormField label="Notification Needs" name="notificationNeeds" hint="Optional">
            <InputField
              name="notificationNeeds"
              register={register}
              placeholder="Email, in-app, push, SMS, etc."
            />
          </FormField>
        </div>
      </section>

      {/* Architecture & Database Section */}
      <section className="form-section">
        <h2>Architecture &amp; Database</h2>
        <div className="form-grid">
          <FormField
            label="Architecture Pattern"
            name="architecturePattern"
            error={errors.architecturePattern?.message}
            required
          >
            <SelectField
              name="architecturePattern"
              register={register}
              error={errors.architecturePattern?.message}
              options={[
                { value: "monolith", label: "Monolith" },
                { value: "modular-monolith", label: "Modular Monolith" },
                { value: "microservices", label: "Microservices" }
              ]}
              required
            />
          </FormField>

          <FormField label="Multi-tenancy Requirement" name="multiTenancyRequirement" required>
            <SelectField
              name="multiTenancyRequirement"
              register={register}
              options={[
                { value: "none", label: "None — single-tenant" },
                { value: "basic", label: "Basic — shared DB, tenant column" },
                { value: "advanced", label: "Advanced — schema or DB per tenant" }
              ]}
              required
            />
          </FormField>

          <FormField label="BFF Preference" name="bffPreference" hint="Optional">
            <InputField
              name="bffPreference"
              register={register}
              placeholder="Backend-for-frontend, API gateway, direct API, etc."
            />
          </FormField>

          <FormField label="Worker / Service Separation" name="workerServiceSeparation" hint="Optional">
            <InputField
              name="workerServiceSeparation"
              register={register}
              placeholder="Separate worker process, shared monolith, etc."
            />
          </FormField>

          <FormField label="Shared Contracts" name="sharedContracts" hint="Optional">
            <InputField
              name="sharedContracts"
              register={register}
              placeholder="OpenAPI, tRPC, shared types package, etc."
            />
          </FormField>

          <FormField
            label="Logging &amp; Observability"
            name="loggingObservability"
            error={errors.loggingObservability?.message}
            required
          >
            <InputField
              name="loggingObservability"
              register={register}
              error={errors.loggingObservability?.message}
              placeholder="Structured logs, OpenTelemetry, Datadog, Sentry, etc."
              required
            />
          </FormField>

          <FormField label="Database Engine" name="databaseEngine" error={errors.databaseEngine?.message} required>
            <SelectField
              name="databaseEngine"
              register={register}
              error={errors.databaseEngine?.message}
              options={DATABASE_OPTIONS.map((opt) => ({ value: opt, label: opt }))}
              required
            />
          </FormField>

          <FormField label="ORM Preference" name="ormPreference" error={errors.ormPreference?.message} required>
            <InputField
              name="ormPreference"
              register={register}
              error={errors.ormPreference?.message}
              placeholder="Prisma, Drizzle, TypeORM, Mongoose, etc."
              required
            />
          </FormField>

          <FormField label="Migration Strategy" name="migrationStrategy" error={errors.migrationStrategy?.message} required>
            <InputField
              name="migrationStrategy"
              register={register}
              error={errors.migrationStrategy?.message}
              placeholder="Prisma migrate, Flyway, custom scripts, etc."
              required
            />
          </FormField>

          <FormField label="Seed / Demo Data" name="seedDataRequirement" hint="Optional">
            <InputField
              name="seedDataRequirement"
              register={register}
              placeholder="Describe seed data needs for dev and staging"
            />
          </FormField>

          <FormField label="Domain Model Notes" name="domainModelNotes" hint="Optional">
            <TextareaField
              name="domainModelNotes"
              register={register}
              placeholder="Key entities, relationships, and domain concepts"
              rows={3}
            />
          </FormField>
        </div>
      </section>

      {/* Deployment / DevOps Section */}
      <section className="form-section">
        <h2>Deployment &amp; DevOps</h2>
        <div className="form-grid">
          <FormField label="Docker Requirement" name="dockerRequirement" required>
            <SelectField
              name="dockerRequirement"
              register={register}
              options={[
                { value: "none", label: "None — no Docker" },
                { value: "basic", label: "Basic — Dockerfile for prod" },
                { value: "advanced", label: "Advanced — Docker Compose + multi-stage" }
              ]}
              required
            />
          </FormField>

          <FormField label="CI/CD Expectation" name="cicdExpectation" error={errors.cicdExpectation?.message} required>
            <InputField
              name="cicdExpectation"
              register={register}
              error={errors.cicdExpectation?.message}
              placeholder="GitHub Actions, GitLab CI, CircleCI, etc."
              required
            />
          </FormField>

          <FormField label="Hosting Target" name="hostingTarget" error={errors.hostingTarget?.message} required>
            <InputField
              name="hostingTarget"
              register={register}
              error={errors.hostingTarget?.message}
              placeholder="Vercel, AWS, Railway, Fly.io, etc."
              required
            />
          </FormField>

          <FormField
            label="Environment Strategy"
            name="environmentStrategy"
            error={errors.environmentStrategy?.message}
            required
          >
            <InputField
              name="environmentStrategy"
              register={register}
              error={errors.environmentStrategy?.message}
              placeholder="dev / staging / production, feature branches, etc."
              required
            />
          </FormField>

          <FormField
            label="Secrets / Config Strategy"
            name="secretsConfigStrategy"
            error={errors.secretsConfigStrategy?.message}
            required
          >
            <InputField
              name="secretsConfigStrategy"
              register={register}
              error={errors.secretsConfigStrategy?.message}
              placeholder=".env files, Doppler, AWS Secrets Manager, Vault, etc."
              required
            />
          </FormField>
        </div>
      </section>

      {/* Testing / Quality Section */}
      <section className="form-section">
        <h2>Testing &amp; Quality</h2>
        <div className="form-grid">
          <FormField label="Unit Tests" name="unitTests" required>
            <SelectField
              name="unitTests"
              register={register}
              options={[
                { value: "none", label: "None" },
                { value: "basic", label: "Basic — critical paths only" },
                { value: "comprehensive", label: "Comprehensive — full coverage" }
              ]}
              required
            />
          </FormField>

          <FormField label="Integration Tests" name="integrationTests" required>
            <SelectField
              name="integrationTests"
              register={register}
              options={[
                { value: "none", label: "None" },
                { value: "basic", label: "Basic — key API flows" },
                { value: "comprehensive", label: "Comprehensive — all endpoints" }
              ]}
              required
            />
          </FormField>

          <FormField label="E2E Tests" name="e2eTests" required>
            <SelectField
              name="e2eTests"
              register={register}
              options={[
                { value: "none", label: "None" },
                { value: "basic", label: "Basic — happy paths" },
                { value: "comprehensive", label: "Comprehensive — all user flows" }
              ]}
              required
            />
          </FormField>

          <FormField label="Lint / Typecheck / Format" name="lintTypecheckFormat" required>
            <SelectField
              name="lintTypecheckFormat"
              register={register}
              options={[
                { value: "none", label: "None" },
                { value: "basic", label: "Basic — ESLint + TypeScript" },
                { value: "strict", label: "Strict — ESLint strict + Prettier + pre-commit" }
              ]}
              required
            />
          </FormField>

          <FormField
            label="Performance &amp; Security Expectations"
            name="performanceSecurityExpectations"
            error={errors.performanceSecurityExpectations?.message}
            required
          >
            <TextareaField
              name="performanceSecurityExpectations"
              register={register}
              error={errors.performanceSecurityExpectations?.message}
              placeholder="p99 latency targets, security scan requirements, load expectations, etc."
              required
            />
          </FormField>
        </div>
      </section>

      {/* Delivery Style Section */}
      <section className="form-section">
        <h2>Output Configuration</h2>
        <div className="form-grid">
          <FormField label="Output Mode" name="outputMode" error={errors.outputMode?.message} required>
            <SelectField
              name="outputMode"
              register={register}
              error={errors.outputMode?.message}
              options={[
                { value: "single", label: "Single Comprehensive Prompt" },
                { value: "multi", label: "Multiple Ordered Prompts" }
              ]}
              required
            />
          </FormField>

          {outputMode === "multi" && (
            <FormField label="Number of Prompts" name="promptCount" error={errors.promptCount?.message} required>
              <InputField
                name="promptCount"
                register={register}
                error={errors.promptCount?.message}
                type="number"
                placeholder="3"
                required
              />
            </FormField>
          )}

          <FormField label="Creativity Weight" name="creativityWeight" error={errors.creativityWeight?.message}>
            <SliderField
              name="creativityWeight"
              register={register}
              error={errors.creativityWeight?.message}
              min={0.05}
              max={1.0}
              step={0.05}
              value={creativityWeight}
              onChange={(value) => setValue("creativityWeight", value)}
              label="Creativity Level"
              description={
                creativityWeight <= 0.15
                  ? "Conservative — implementation-focused, deterministic"
                  : creativityWeight <= 0.3
                    ? "Balanced — practical and production-ready"
                    : creativityWeight <= 0.6
                      ? "Creative — innovative and forward-thinking"
                      : "Exploratory — inventive and boundary-pushing"
              }
            />
          </FormField>

          <FormField label="Output Verbosity" name="outputVerbosity" error={errors.outputVerbosity?.message} required>
            <SelectField
              name="outputVerbosity"
              register={register}
              error={errors.outputVerbosity?.message}
              options={[
                { value: "concise", label: "Concise" },
                { value: "standard", label: "Standard" },
                { value: "detailed", label: "Detailed" }
              ]}
              required
            />
          </FormField>

          <FormField label="Strictness Level" name="strictnessLevel" error={errors.strictnessLevel?.message} required>
            <SelectField
              name="strictnessLevel"
              register={register}
              error={errors.strictnessLevel?.message}
              options={[
                { value: "flexible", label: "Flexible — adapt requirements as needed" },
                { value: "standard", label: "Standard — balance requirements with practicality" },
                { value: "strict", label: "Strict — follow specifications exactly" }
              ]}
              required
            />
          </FormField>
        </div>
      </section>

      {/* Constraints Section */}
      <section className="form-section">
        <h2>Constraints &amp; Scope</h2>
        <div className="form-grid">
          <FormField label="Things to Avoid" name="thingsToAvoid" hint="Optional">
            <TextareaField
              name="thingsToAvoid"
              register={register}
              placeholder="Technologies, patterns, or approaches to avoid"
            />
          </FormField>

          <FormField label="Non-Goals" name="nonGoals" hint="Optional">
            <TextareaField
              name="nonGoals"
              register={register}
              placeholder="Features or functionality explicitly out of scope"
            />
          </FormField>

          <FormField label="Mandatory Technologies" name="mandatoryTechnologies" hint="Optional">
            <TextareaField
              name="mandatoryTechnologies"
              register={register}
              placeholder="Technologies that must be used"
            />
          </FormField>

          <FormField label="Prohibited Technologies" name="prohibitedTechnologies" hint="Optional">
            <TextareaField
              name="prohibitedTechnologies"
              register={register}
              placeholder="Technologies that cannot be used"
            />
          </FormField>
        </div>
      </section>

      {/* Form Actions */}
      <div className="form-actions">
        <button type="submit" className="primary-button" disabled={loading}>
          {loading ? "Generating..." : "Generate Prompt"}
        </button>
        <button type="button" className="secondary-button" onClick={handleReset}>
          Reset to Default
        </button>
      </div>
    </form>
  );
}
