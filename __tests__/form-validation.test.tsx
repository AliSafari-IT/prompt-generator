import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PromptForm } from "@/components/prompt-form";
import type { FormValues } from "@/lib/schemas";

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value;
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, "localStorage", {
  value: localStorageMock,
});

describe("Form Validation", () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
    localStorageMock.clear();
  });

  it("should render all form sections", () => {
    render(<PromptForm onSubmit={mockOnSubmit} />);

    expect(screen.getByText("Quick Start Templates")).toBeInTheDocument();
    expect(screen.getByText("Product Definition")).toBeInTheDocument();
    expect(screen.getByText("Frontend Requirements")).toBeInTheDocument();
    expect(screen.getByText("Backend Requirements")).toBeInTheDocument();
    expect(screen.getByText("Architecture & Database")).toBeInTheDocument();
    expect(screen.getByText("Output Configuration")).toBeInTheDocument();
    expect(screen.getByText("Constraints & Scope")).toBeInTheDocument();
  });

  it("should validate required fields", async () => {
    const user = userEvent.setup();
    render(<PromptForm onSubmit={mockOnSubmit} />);

    // Try to submit without filling required fields
    const generateButton = screen.getByRole("button", { name: /generate prompt/i });
    await user.click(generateButton);

    // Should show validation errors for required fields
    await waitFor(() => {
      expect(screen.getByText(/product name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/app summary is required/i)).toBeInTheDocument();
      expect(screen.getByText(/problem statement is required/i)).toBeInTheDocument();
    });

    // Should not call onSubmit
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it("should submit with valid data", async () => {
    const user = userEvent.setup();
    render(<PromptForm onSubmit={mockOnSubmit} />);

    // Fill required fields
    await user.type(screen.getByLabelText(/product name/i), "Test App");
    await user.type(screen.getByLabelText(/app summary/i), "A test application");
    await user.type(screen.getByLabelText(/problem statement/i), "Test problem");
    await user.type(screen.getByLabelText(/target users/i), "Test users");
    await user.type(screen.getByLabelText(/business goals/i), "Test goals");
    await user.type(screen.getByLabelText(/success criteria/i), "Test success");

    // Submit form
    const generateButton = screen.getByRole("button", { name: /generate prompt/i });
    await user.click(generateButton);

    // Should call onSubmit with form data
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          productName: "Test App",
          appSummary: "A test application",
          problemStatement: "Test problem",
          targetUsers: "Test users",
          businessGoals: "Test goals",
          successCriteria: "Test success",
        })
      );
    });
  });

  it("should validate creativity weight range", async () => {
    const user = userEvent.setup();
    render(<PromptForm onSubmit={mockOnSubmit} />);

    // Fill required fields first
    await user.type(screen.getByLabelText(/product name/i), "Test App");
    await user.type(screen.getByLabelText(/app summary/i), "A test application");
    await user.type(screen.getByLabelText(/problem statement/i), "Test problem");
    await user.type(screen.getByLabelText(/target users/i), "Test users");
    await user.type(screen.getByLabelText(/business goals/i), "Test goals");
    await user.type(screen.getByLabelText(/success criteria/i), "Test success");

    // Try to submit with invalid creativity weight
    const creativitySlider = screen.getByRole("slider", { name: /creativity level/i });
    
    // Simulate setting an invalid value (this would need to be done via direct form manipulation)
    // For now, just test the slider exists and has correct attributes
    expect(creativitySlider).toHaveAttribute("min", "0.05");
    expect(creativitySlider).toHaveAttribute("max", "1");
    expect(creativitySlider).toHaveAttribute("step", "0.05");
  });

  it("should handle preset selection", async () => {
    const user = userEvent.setup();
    render(<PromptForm onSubmit={mockOnSubmit} />);

    // Select a preset
    const saasPreset = screen.getByRole("button", { name: /saas dashboard/i });
    await user.click(saasPreset);

    // Should populate form with preset data
    await waitFor(() => {
      expect(screen.getByDisplayValue(/analyticsflow/i)).toBeInTheDocument();
      expect(screen.getByDisplayValue(/b2b analytics dashboard/i)).toBeInTheDocument();
    });
  });

  it("should handle multi-prompt mode", async () => {
    const user = userEvent.setup();
    render(<PromptForm onSubmit={mockOnSubmit} />);

    // Fill required fields
    await user.type(screen.getByLabelText(/product name/i), "Test App");
    await user.type(screen.getByLabelText(/app summary/i), "A test application");
    await user.type(screen.getByLabelText(/problem statement/i), "Test problem");
    await user.type(screen.getByLabelText(/target users/i), "Test users");
    await user.type(screen.getByLabelText(/business goals/i), "Test goals");
    await user.type(screen.getByLabelText(/success criteria/i), "Test success");

    // Switch to multi-prompt mode
    const outputModeSelect = screen.getByLabelText(/output mode/i);
    await user.selectOptions(outputModeSelect, "multi");

    // Should show prompt count field
    const promptCountInput = screen.getByLabelText(/number of prompts/i);
    expect(promptCountInput).toBeInTheDocument();

    // Set prompt count
    await user.clear(promptCountInput);
    await user.type(promptCountInput, "3");

    // Submit form
    const generateButton = screen.getByRole("button", { name: /generate prompt/i });
    await user.click(generateButton);

    // Should call onSubmit with multi-prompt configuration
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          outputMode: "multi",
          promptCount: 3,
        })
      );
    });
  });

  it("should save draft to localStorage", async () => {
    const user = userEvent.setup();
    render(<PromptForm onSubmit={mockOnSubmit} />);

    // Fill some fields
    await user.type(screen.getByLabelText(/product name/i), "Draft App");
    await user.type(screen.getByLabelText(/app summary/i), "Draft summary");

    // Should save to localStorage
    await waitFor(() => {
      const savedDraft = localStorage.getItem("prompt-generator-draft");
      expect(savedDraft).toBeTruthy();
      
      const draftData = JSON.parse(savedDraft!);
      expect(draftData.productName).toBe("Draft App");
      expect(draftData.appSummary).toBe("Draft summary");
    });
  });

  it("should load draft from localStorage on mount", () => {
    // Set up localStorage with existing draft
    const existingDraft = {
      productName: "Existing App",
      appSummary: "Existing summary",
      problemStatement: "Existing problem",
    };
    localStorage.setItem("prompt-generator-draft", JSON.stringify(existingDraft));

    render(<PromptForm onSubmit={mockOnSubmit} />);

    // Should populate form with existing draft
    expect(screen.getByDisplayValue("Existing App")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Existing summary")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Existing problem")).toBeInTheDocument();
  });

  it("should reset form to defaults", async () => {
    const user = userEvent.setup();
    render(<PromptForm onSubmit={mockOnSubmit} />);

    // Fill some fields
    await user.type(screen.getByLabelText(/product name/i), "Test App");
    await user.type(screen.getByLabelText(/app summary/i), "Test summary");

    // Click reset
    const resetButton = screen.getByRole("button", { name: /reset to default/i });
    await user.click(resetButton);

    // Should clear form
    await waitFor(() => {
      expect(screen.queryByDisplayValue("Test App")).not.toBeInTheDocument();
      expect(screen.queryByDisplayValue("Test summary")).not.toBeInTheDocument();
    });

    // Should clear localStorage
    expect(localStorage.getItem("prompt-generator-draft")).toBeNull();
  });

  it("should disable submit button while loading", () => {
    render(<PromptForm onSubmit={mockOnSubmit} loading={true} />);

    const generateButton = screen.getByRole("button", { name: /generating/i });
    expect(generateButton).toBeDisabled();
  });
});
