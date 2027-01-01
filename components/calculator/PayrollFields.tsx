import * as React from "react";

const fields=[["salary","Expected monthly gross cash salary (₹)"],["deductions","Monthly employee PF and other non-tax payroll deductions (₹)"],["withheld","Income tax already deducted this tax year (₹)"],["months","Remaining payroll months (0–12)"]] as const;

type Key = (typeof fields)[number][0];
type Inputs = Record<Key, string>;
type Errors = Partial<Record<Key, string>>;

export function payrollErrors(inputs: Inputs): Errors {
  const errors: Errors = {};
  for (const [key, label] of fields) {
    const value = Number(inputs[key]);
    if (key === "months") {
      if (!inputs.months.trim() || !Number.isInteger(value) || value < 0 || value > 12) {
        errors.months = "Enter remaining payroll months as a whole number from 0 to 12.";
      }
    } else if (!inputs[key].trim() || !Number.isFinite(value) || value < 0) {
      errors[key] = `${label} must be zero or more. Enter 0 if none.`;
    }
  }
  if (!errors.salary && !errors.deductions && Number(inputs.deductions) > Number(inputs.salary)) {
    errors.deductions = "Monthly non-tax deductions cannot exceed monthly gross cash salary. Check both amounts.";
  }
  return errors;
}

export function PayrollFields({ inputs, errors, onChange }: {
  inputs: Inputs;
  errors: Errors;
  onChange: (key: Key, value: string) => void;
}) {
  const prefix = React.useId();
  return <div className="grid gap-3 sm:grid-cols-2">
    {fields.map(([key, label]) => {
      const id = `${prefix}-${key}`;
      const message = errors[key];
      return <div key={key} className="text-sm">
        <label htmlFor={id} className="block">{label}</label>
        <input id={id} type="number" min="0" max={key === "months" ? 12 : undefined}
          step={key === "months" ? 1 : "any"} className="mt-1 block w-full rounded border bg-transparent p-2"
          value={inputs[key]} onChange={event => onChange(key, event.target.value)}
          aria-invalid={message ? true : undefined}
          aria-describedby={message ? `${id}-error` : undefined} />
        <p id={`${id}-error`} role="alert" className="text-red-700">{message}</p>
      </div>;
    })}
  </div>;
}
