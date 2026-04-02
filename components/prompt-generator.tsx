"use client";

import { useState } from "react";
import type { FormValues } from "@/lib/schemas";
import { generateDeterministicPrompt } from "@/lib/deterministic-composer";
import { PromptForm } from "./prompt-form";
import { PromptOutput } from "./prompt-output";

export function PromptGenerator() {
  const [result, setResult] = useState<ReturnType<typeof generateDeterministicPrompt> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (form: FormValues) => {
    setLoading(true);
    setError(null);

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

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Generation failed:", error);
      // Fallback to deterministic generation
      const fallbackResult = generateDeterministicPrompt(form);
      setResult(fallbackResult);
      setError("AI generation failed, using built-in composer");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <div className="hero">
        <div>
          <p className="eyebrow">Prompt Generator</p>
          <h1>Build implementation-ready prompts for full-stack web applications</h1>
          <p className="hero-copy">
            Transform product requirements into structured prompts that capture architecture, testing, and delivery expectations.
          </p>
        </div>
        <div className="hero-card">
          <p>Output focus</p>
          <strong>Implementation-ready prompts</strong>
          <span>Frontend, backend, data, infra, security, testing, and delivery expectations in structured prompts.</span>
        </div>
      </div>

      <div className="workspace">
        <div className="form-column">
          <div className="panel">
            <PromptForm onSubmit={handleGenerate} loading={loading} />
          </div>
        </div>

        <div className="result-column panel">
          {result ? (
            <PromptOutput
              type={result.type}
              prompts={result.prompts}
              generatorType={result.generatorType}
              metadata={result.metadata}
            />
          ) : (
            <div className="result-placeholder">
              <div className="result-header">
                <div>
                  <p className="eyebrow">Generated Prompt</p>
                  <h2>Ready to generate</h2>
                </div>
              </div>
              <div className="prompt-content">
                <p className="text-muted text-center py-12">
                  Fill out the form to generate implementation-ready prompts for your full-stack web application.
                </p>
              </div>
            </div>
          )}
          {error && (
            <p className="status-text">{error}</p>
          )}
          <p className="footnote">
            Set <code>OPENAI_API_KEY</code> and <code>OPENAI_MODEL</code> to enable AI enhancement.
          </p>
        </div>
      </div>
    </main>
  );
}
