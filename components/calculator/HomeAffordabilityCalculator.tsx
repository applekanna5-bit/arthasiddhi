"use client";
import { useState } from "react";
import { calculateHomeAffordability, type HomeAffordabilityInputs } from "@/lib/calculator/home-affordability";
import { formatIndianCurrency } from "@/lib/calculator/formatting";
import { CalculatorInput } from "./CalculatorInput";
import { CalculatorResult } from "./CalculatorResult";

const fields = [
  { key: "monthlyIncome", label: "Monthly take-home income", initial: "100000", max: 1000000000, step: 1000, prefix: "₹", hint: "Combined stable household income after tax." },
  { key: "existingEmis", label: "Existing monthly EMIs", initial: "15000", max: 1000000000, step: 1000, prefix: "₹", hint: "Include repayments that will continue after purchase." },
  { key: "livingExpenses", label: "Monthly expenses and savings reserve", initial: "35000", max: 1000000000, step: 1000, prefix: "₹", hint: "Include essential expenses, planned savings and a buffer." },
  { key: "downPayment", label: "Available down payment", initial: "1000000", max: 10000000000, step: 1000, prefix: "₹", hint: "Exclude emergency savings, registration fees and other purchase costs." },
  { key: "annualInterestRate", label: "Annual interest rate (%)", initial: "8.5", max: 100, step: 0.01, hint: "Assumed reducing-balance rate, not a lender quote." },
  { key: "tenureYears", label: "Loan tenure (years)", initial: "20", max: 50, step: 0.5, hint: "Positive tenure in whole months, expressed in years." },
  { key: "maxDebtRatio", label: "Maximum total EMI-to-income ratio (%)", initial: "40", max: 100, step: 1, hint: "Editable planning assumption, not a bank eligibility rule." },
] as const;
export function HomeAffordabilityCalculator() {
  const [values, setValues] = useState(() => Object.fromEntries(fields.map(field => [field.key, field.initial])) as Record<keyof HomeAffordabilityInputs, string>);
  let result: ReturnType<typeof calculateHomeAffordability> | undefined;
  let error: string | undefined;
  let invalidField: keyof HomeAffordabilityInputs | undefined;
  try {
    const input = Object.fromEntries(fields.map(field => {
      const value = Number(values[field.key]);
      if (!values[field.key].trim() || !Number.isFinite(value) || value < 0 || value > field.max) {
        invalidField = field.key;
        throw new Error("Check " + field.label + ".");
      }
      if (field.key === "monthlyIncome" && value === 0) {
        invalidField = field.key;
        throw new Error("Enter monthly take-home income above zero.");
      }
      if (field.key === "tenureYears" && (value === 0 || !Number.isInteger(value * 12))) {
        invalidField = field.key;
        throw new Error("Enter a positive loan tenure in years that equals a whole number of months.");
      }
      return [field.key, value];
    })) as unknown as HomeAffordabilityInputs;
    result = calculateHomeAffordability(input);
  } catch (cause) { error = cause instanceof Error ? cause.message : "Check your inputs."; }
  return <div className="grid gap-6 lg:grid-cols-2">
    <section aria-labelledby="affordability-inputs" className="rounded-2xl border border-[var(--as-border-subtle)] bg-[var(--as-surface-card)] p-5 sm:p-6">
      <h2 id="affordability-inputs" className="text-lg font-semibold">Your household budget</h2>
      <div className="mt-5 space-y-5">{fields.map(field => <CalculatorInput key={field.key} id={field.key} label={field.label} value={values[field.key]} onChange={value => setValues(current => ({...current, [field.key]: value}))} min={0} max={field.max} step={field.step} prefix={"prefix" in field ? field.prefix : undefined} hint={field.hint} error={invalidField === field.key} errorId="affordability-input-error" />)}</div>
      {error && <p role="alert" id="affordability-input-error" className="mt-4 text-sm text-red-700">{error}</p>}
    </section>
    <section aria-labelledby="affordability-results" className="h-fit rounded-2xl border border-[var(--as-border-subtle)] bg-[var(--as-surface-card)] p-5 sm:p-6">
      <h2 id="affordability-results" className="text-lg font-semibold">Estimated home purchase budget</h2>
      {result ? <div aria-live="polite" className="mt-5 space-y-4">
        <CalculatorResult label="Property budget before purchase costs" value={formatIndianCurrency(result.propertyBudget)} emphasis />
        <div className="grid gap-3 sm:grid-cols-2">
          <CalculatorResult label="Maximum estimated loan" value={formatIndianCurrency(result.loanAmount)} />
          <CalculatorResult label="Estimated affordable monthly EMI" value={formatIndianCurrency(result.affordableEmi)} />
          <CalculatorResult label="Monthly income remaining after entered commitments" value={formatIndianCurrency(result.remainingIncome)} />
        </div>
        {result.affordableEmi === 0 && <p role="status" className="text-sm">No additional EMI fits the entered budget and debt limit. The property budget reflects your down payment only.</p>}
        {result.remainingIncome <= 0 && <p role="status" className="text-sm">Your entered commitments leave no monthly surplus. Review expenses and maintain a savings buffer before borrowing.</p>}
      </div> : <p className="mt-5 text-sm">Enter valid values to see an estimate.</p>}
      <p className="mt-5 text-sm leading-6">The estimate uses the lower of your remaining monthly budget and the additional EMI permitted by your chosen debt ratio, then converts that EMI into a loan amount using monthly reducing-balance interest. This is not loan eligibility or approval. Actual borrowing may be lower due to lender loan-to-value limits, credit assessment, age, fees and rate changes. Keep emergency savings and purchase costs separate.</p>
    </section>
  </div>;
}
