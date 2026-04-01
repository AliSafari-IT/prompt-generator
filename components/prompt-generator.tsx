"use client";

import type { FormEvent, ReactNode } from "react";
import { useState } from "react";
import { buildPrompt, defaultPromptFormState, optionGroups } from "@/lib/prompt-builder";
import type { PromptFormState } from "@/lib/types";

function toggleValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function FieldSection({
  title,
  description,
  children
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="panel">
      <div className="section-copy">
        <p className="eyebrow">{title}</p>
        <h2>{description}</h2>
      </div>
      {children}
    </section>
  );
}

export function PromptGenerator() {
  const [form, setForm] = useState<PromptFormState>(defaultPromptFormState);
  const [result, setResult] = useState<string>(buildPrompt(defaultPromptFormState));
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [mode, setMode] = useState<"template" | "ai">("template");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ form })
      });

      if (!response.ok) {
        throw new Error("Generation request failed.");
      }

      const data = (await response.json()) as { prompt: string; mode: "template" | "ai" };
      setResult(data.prompt);
      setMode(data.mode);
      setStatus("idle");
    } catch (error) {
      console.error(error);
      setResult(buildPrompt(form));
      setMode("template");
      setStatus("error");
    }
  }

  async function copyResult() {
    await navigator.clipboard.writeText(result);
  }

  return (
    <main className="page-shell">
      <div className="hero">
        <div>
          <p className="eyebrow">Prompt Generator</p>
          <h1>Design full-stack web app prompts from product inputs, architecture choices, and delivery constraints.</h1>
          <p className="hero-copy">
            Capture the shape of a product once, then generate a structured prompt ready for an AI coding assistant or
            product-definition workflow.
          </p>
        </div>
        <div className="hero-card">
          <p>Output focus</p>
          <strong>Comprehensive build brief</strong>
          <span>Frontend, backend, data, infra, security, testing, and delivery expectations in one prompt.</span>
        </div>
      </div>

      <form className="workspace" onSubmit={handleSubmit}>
        <div className="form-column">
          <FieldSection title="Product Scope" description="Define the product vision and core delivery context.">
            <label>
              Product name
              <input
                value={form.productName}
                onChange={(event) => setForm({ ...form, productName: event.target.value })}
                placeholder="PromptForge"
              />
            </label>
            <label>
              App category
              <input
                value={form.appCategory}
                onChange={(event) => setForm({ ...form, appCategory: event.target.value })}
                placeholder="B2B SaaS platform"
              />
            </label>
            <label>
              Target users
              <input
                value={form.targetUsers}
                onChange={(event) => setForm({ ...form, targetUsers: event.target.value })}
                placeholder="Operations teams, founders, internal admins"
              />
            </label>
            <label>
              Problem statement
              <textarea
                value={form.problemStatement}
                onChange={(event) => setForm({ ...form, problemStatement: event.target.value })}
                rows={4}
              />
            </label>
            <label>
              Core features
              <textarea
                value={form.coreFeatures}
                onChange={(event) => setForm({ ...form, coreFeatures: event.target.value })}
                rows={5}
              />
            </label>
          </FieldSection>

          <FieldSection title="Experience" description="Shape the frontend, user journeys, and product quality bar.">
            <label>
              Frontend stack
              <select
                value={form.frontendStack}
                onChange={(event) => setForm({ ...form, frontendStack: event.target.value })}
              >
                {optionGroups.frontendStack.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Design direction
              <textarea
                value={form.designDirection}
                onChange={(event) => setForm({ ...form, designDirection: event.target.value })}
                rows={4}
              />
            </label>
            <label>
              Key user flows
              <textarea
                value={form.userFlows}
                onChange={(event) => setForm({ ...form, userFlows: event.target.value })}
                rows={4}
              />
            </label>
            <label>
              Accessibility and responsiveness
              <textarea
                value={form.accessibilityNeeds}
                onChange={(event) => setForm({ ...form, accessibilityNeeds: event.target.value })}
                rows={3}
              />
            </label>
          </FieldSection>

          <FieldSection title="System Design" description="Choose how the backend and broader architecture should behave.">
            <label>
              Backend option
              <select
                value={form.backendType}
                onChange={(event) => setForm({ ...form, backendType: event.target.value })}
              >
                {optionGroups.backendType.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Architecture pattern
              <select
                value={form.architecturePattern}
                onChange={(event) => setForm({ ...form, architecturePattern: event.target.value })}
              >
                {optionGroups.architecturePattern.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              API style
              <select value={form.apiStyle} onChange={(event) => setForm({ ...form, apiStyle: event.target.value })}>
                {optionGroups.apiStyle.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Authentication
              <select value={form.authModel} onChange={(event) => setForm({ ...form, authModel: event.target.value })}>
                {optionGroups.authModel.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Business rules and security notes
              <textarea
                value={form.securityRequirements}
                onChange={(event) => setForm({ ...form, securityRequirements: event.target.value })}
                rows={4}
              />
            </label>
          </FieldSection>

          <FieldSection title="Data And Delivery" description="Capture persistence, integrations, and runtime expectations.">
            <label>
              Primary database
              <select value={form.database} onChange={(event) => setForm({ ...form, database: event.target.value })}>
                {optionGroups.database.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              ORM or data access
              <select value={form.orm} onChange={(event) => setForm({ ...form, orm: event.target.value })}>
                {optionGroups.orm.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Deployment target
              <select value={form.deployment} onChange={(event) => setForm({ ...form, deployment: event.target.value })}>
                {optionGroups.deployment.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label>
              External integrations
              <textarea
                value={form.integrations}
                onChange={(event) => setForm({ ...form, integrations: event.target.value })}
                rows={4}
              />
            </label>
            <label>
              Constraints, non-functional requirements, and must-haves
              <textarea
                value={form.constraints}
                onChange={(event) => setForm({ ...form, constraints: event.target.value })}
                rows={4}
              />
            </label>
          </FieldSection>

          <FieldSection title="Add-Ons" description="Choose optional capabilities to make the prompt more explicit.">
            <div className="chip-grid">
              {optionGroups.optionalModules.map((option) => (
                <button
                  className={form.optionalModules.includes(option) ? "chip chip-active" : "chip"}
                  key={option}
                  onClick={(event) => {
                    event.preventDefault();
                    setForm({ ...form, optionalModules: toggleValue(form.optionalModules, option) });
                  }}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
            <div className="chip-grid">
              {optionGroups.deliveryArtifacts.map((option) => (
                <button
                  className={form.deliveryArtifacts.includes(option) ? "chip chip-active" : "chip"}
                  key={option}
                  onClick={(event) => {
                    event.preventDefault();
                    setForm({ ...form, deliveryArtifacts: toggleValue(form.deliveryArtifacts, option) });
                  }}
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
          </FieldSection>

          <div className="actions">
            <button className="primary" type="submit">
              {status === "loading" ? "Generating..." : "Generate prompt"}
            </button>
            <button
              className="secondary"
              onClick={(event) => {
                event.preventDefault();
                setForm(defaultPromptFormState);
                setResult(buildPrompt(defaultPromptFormState));
                setMode("template");
                setStatus("idle");
              }}
              type="button"
            >
              Reset defaults
            </button>
          </div>
        </div>

        <aside className="result-column">
          <div className="result-header">
            <div>
              <p className="eyebrow">Generated Prompt</p>
              <h2>{mode === "ai" ? "AI-enhanced output" : "Structured template output"}</h2>
            </div>
            <button className="secondary" onClick={copyResult} type="button">
              Copy
            </button>
          </div>
          <pre>{result}</pre>
          {status === "error" ? (
            <p className="status-text">AI generation failed, so the app fell back to the built-in prompt composer.</p>
          ) : null}
          <p className="footnote">
            Set <code>OPENAI_API_KEY</code> and <code>OPENAI_MODEL</code> to refine prompts through the API route.
          </p>
        </aside>
      </form>
    </main>
  );
}
