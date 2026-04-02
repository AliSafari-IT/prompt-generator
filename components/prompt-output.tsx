"use client";

import type { ReactNode } from "react";
import { useState } from "react";

interface PromptOutputProps {
  type: "single" | "multi";
  prompts: string[] | string;
  generatorType: "AI" | "Built-in";
  metadata: {
    creativityWeight: number;
    promptCount?: number;
    outputVerbosity: string;
    strictnessLevel: string;
  };
}

export function PromptOutput({ type, prompts, generatorType, metadata }: PromptOutputProps) {
  const [activePromptIndex, setActivePromptIndex] = useState(0);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // Could add toast notification here
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  const downloadMarkdown = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadSinglePrompt = () => {
    const content = type === "single" ? prompts : (prompts as string[])[activePromptIndex];
    const filename = type === "single" ? "prompt.md" : `prompt-${activePromptIndex + 1}.md`;
    downloadMarkdown(content as string, filename);
  };

  const downloadAllPrompts = () => {
    if (type === "single") {
      downloadSinglePrompt();
      return;
    }

    const combinedContent = (prompts as string[])
      .map((prompt, index) => `# Prompt ${index + 1}\n\n${prompt}\n\n---\n`)
      .join("\n");
    downloadMarkdown(combinedContent, "all-prompts.md");
  };

  const copySinglePrompt = () => {
    const content = type === "single" ? prompts : (prompts as string[])[activePromptIndex];
    copyToClipboard(content as string);
  };

  const copyAllPrompts = () => {
    if (type === "single") {
      copySinglePrompt();
      return;
    }

    const combinedContent = (prompts as string[]).join("\n\n---\n\n");
    copyToClipboard(combinedContent);
  };

  const currentPrompt = type === "single" ? prompts : (prompts as string[])[activePromptIndex];

  return (
    <div className="prompt-output">
      {/* Header */}
      <div className="output-header">
        <div className="output-title">
          <h2>Generated Prompt{type === "multi" && `s`}</h2>
          <div className="output-badges">
            <span className={`generator-badge ${generatorType.toLowerCase()}`}>
              {generatorType}
            </span>
            <span className="mode-badge">
              {type === "single" ? "Single" : `${metadata.promptCount} Prompts`}
            </span>
          </div>
        </div>
        
        <div className="output-actions">
          <button className="action-button" onClick={copySinglePrompt}>
            Copy {type === "single" ? "" : "Current"}
          </button>
          {type === "multi" && (
            <button className="action-button" onClick={copyAllPrompts}>
              Copy All
            </button>
          )}
          <button className="action-button" onClick={downloadSinglePrompt}>
            Download {type === "single" ? "" : "Current"}
          </button>
          {type === "multi" && (
            <button className="action-button" onClick={downloadAllPrompts}>
              Download All
            </button>
          )}
        </div>
      </div>

      {/* Metadata */}
      <div className="output-metadata">
        <div className="metadata-grid">
          <div className="metadata-item">
            <span className="metadata-label">Creativity Weight:</span>
            <span className="metadata-value">{metadata.creativityWeight.toFixed(2)}</span>
          </div>
          <div className="metadata-item">
            <span className="metadata-label">Verbosity:</span>
            <span className="metadata-value">{metadata.outputVerbosity}</span>
          </div>
          <div className="metadata-item">
            <span className="metadata-label">Strictness:</span>
            <span className="metadata-value">{metadata.strictnessLevel}</span>
          </div>
          {type === "multi" && (
            <div className="metadata-item">
              <span className="metadata-label">Count:</span>
              <span className="metadata-value">{metadata.promptCount} prompts</span>
            </div>
          )}
        </div>
      </div>

      {/* Multi-prompt navigation */}
      {type === "multi" && (
        <div className="prompt-navigation">
          <div className="prompt-tabs">
            {(prompts as string[]).map((_, index) => (
              <button
                key={index}
                className={`prompt-tab ${activePromptIndex === index ? "active" : ""}`}
                onClick={() => setActivePromptIndex(index)}
              >
                Prompt {index + 1}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Prompt content */}
      <div className="prompt-content">
        <div className="prompt-header">
          <h3>
            {type === "single" ? "Implementation Prompt" : `Prompt ${activePromptIndex + 1}`}
          </h3>
          <span className="generator-badge small">
            {generatorType} Generated
          </span>
        </div>
        <pre className="prompt-text">{currentPrompt as string}</pre>
      </div>

      {/* Footer */}
      <div className="output-footer">
        <p className="output-note">
          {generatorType === "Built-in" 
            ? "Generated using the built-in deterministic composer"
            : "Enhanced with AI while preserving structure and requirements"
          }
        </p>
      </div>
    </div>
  );
}
