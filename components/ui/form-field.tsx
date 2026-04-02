"use client";

import type { ReactNode } from "react";
import type { UseFormRegister, Path } from "react-hook-form";
import type { FormValues } from "@/lib/schemas";

interface FormFieldProps {
  label: string;
  name: Path<FormValues>;
  required?: boolean;
  children: ReactNode;
  error?: string;
  hint?: string;
}

export function FormField({ label, name, required, children, error, hint }: FormFieldProps) {
  return (
    <div className="form-field">
      <label className="form-label" htmlFor={name}>
        {label}
        {required && <span className="required">*</span>}
      </label>
      {children}
      {hint && <p className="form-hint">{hint}</p>}
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

interface InputFieldProps {
  name: Path<FormValues>;
  register: UseFormRegister<FormValues>;
  error?: string;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "email" | "number";
}

export function InputField({ name, register, error, placeholder, type = "text" }: InputFieldProps) {
  const registerOptions = type === "number" ? { valueAsNumber: true } : {};
  return (
    <input
      {...register(name, registerOptions)}
      id={name}
      type={type}
      placeholder={placeholder}
      className={`form-input ${error ? "error" : ""}`}
      aria-invalid={!!error}
    />
  );
}

interface TextareaFieldProps {
  name: Path<FormValues>;
  register: UseFormRegister<FormValues>;
  error?: string;
  placeholder?: string;
  required?: boolean;
  rows?: number;
}

export function TextareaField({ name, register, error, placeholder, rows = 4 }: TextareaFieldProps) {
  return (
    <textarea
      {...register(name)}
      id={name}
      placeholder={placeholder}
      rows={rows}
      className={`form-textarea ${error ? "error" : ""}`}
      aria-invalid={!!error}
    />
  );
}

interface SelectFieldProps {
  name: Path<FormValues>;
  register: UseFormRegister<FormValues>;
  error?: string;
  options: { value: string; label: string }[];
  required?: boolean;
}

export function SelectField({ name, register, error, options, required }: SelectFieldProps) {
  return (
    <select
      {...register(name)}
      id={name}
      className={`form-select ${error ? "error" : ""}`}
      aria-invalid={!!error}
    >
      {required && <option value="">Select...</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

interface SliderFieldProps {
  name: Path<FormValues>;
  register: UseFormRegister<FormValues>;
  error?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  label: string;
  description?: string;
}

export function SliderField({
  name,
  register,
  error,
  min,
  max,
  step,
  value,
  onChange,
  label,
  description
}: SliderFieldProps) {
  return (
    <div className="slider-field">
      <div className="slider-header">
        <span className="slider-label">{label}</span>
        <span className="slider-value">{value.toFixed(2)}</span>
      </div>
      {description && <p className="slider-description">{description}</p>}
      <input
        {...register(name, {
          valueAsNumber: true,
          onChange: (e) => onChange(parseFloat(e.target.value))
        })}
        id={name}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        className={`slider ${error ? "error" : ""}`}
        aria-invalid={!!error}
      />
      <div className="slider-marks">
        <span>{min}</span>
        <span>{max}</span>
      </div>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}
