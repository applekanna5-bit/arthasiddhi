"use client";

import { useState } from "react";
import { calculateLoanPrepayment } from "@/lib/calculator/loan-prepayment";
import { formatIndianCurrency } from "@/lib/calculator/formatting";
import type { CalculatorFormValues } from "@/lib/calculator/loan-calculator";
import { CalculatorInput } from "./CalculatorInput";
import { CalculatorResult } from "./CalculatorResult";

export function HomeLoanPrepayment({ values }: { values: CalculatorFormValues }) {
  const [oneTime, setOneTime] = useState("0");
  const [month, setMonth] = useState("1");
  const [monthly, setMonthly] = useState("5000");
  const [page, setPage] = useState(1);
  const update = (setter: (value: string) => void) => (value: string) => { setter(value); setPage(1); };
  let result: ReturnType<typeof calculateLoanPrepayment> | undefined;
  let error: string | undefined;
  try {
    if ([values.principal, values.annualInterestRate, values.tenureYears, oneTime, month, monthly].some(value => !value.trim())) throw new Error("Complete all loan and prepayment fields.");
    result = calculateLoanPrepayment(
      { principal: Number(values.principal), annualInterestRate: Number(values.annualInterestRate), tenureMonths: Number(values.tenureYears) * 12 },
      { oneTimeAmount: Number(oneTime), oneTimeMonth: Number(month), monthlyExtra: Number(monthly) }
    );
  } catch (cause) { error = cause instanceof Error ? cause.message : "Check your inputs."; }
  const pageCount = Math.max(1, Math.ceil((result?.schedule.length ?? 0) / 24));
  const currentPage = Math.min(page, pageCount);
  return <details className="mt-6 rounded-2xl border border-[var(--as-border-subtle)] bg-[var(--as-surface-card)] p-5 sm:p-6">
    <summary className="cursor-pointer text-lg font-semibold">Explore home loan prepayments</summary>
    <p className="mt-3 text-sm leading-6">Use the current loan amount, rate and tenure above. See what happens when you pay extra principal after your regular EMI each month. This model keeps the scheduled EMI unchanged and reduces the repayment period.</p>
    <div className="mt-5 grid gap-5 sm:grid-cols-3">
      <CalculatorInput id="prepayment-once" label="One-time prepayment" value={oneTime} onChange={update(setOneTime)} min={0} max={10000000000} step={1000} prefix="₹" />
      <CalculatorInput id="prepayment-month" label="One-time payment month" value={month} onChange={update(setMonth)} min={1} max={Math.max(1, Number(values.tenureYears) * 12 || 1)} step={1} hint="Month counted from the start of the original loan." />
      <CalculatorInput id="prepayment-monthly" label="Extra payment each month" value={monthly} onChange={update(setMonthly)} min={0} max={10000000000} step={500} prefix="₹" />
    </div>
    {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    {result && <div className="mt-5 space-y-4" aria-live="polite">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <CalculatorResult label="Estimated interest saved" value={formatIndianCurrency(result.interestSaved)} emphasis />
        <CalculatorResult label="Months saved" value={String(result.monthsSaved)} />
        <CalculatorResult label="Revised tenure" value={String(result.revisedMonths) + " months"} />
        <CalculatorResult label="Original interest" value={formatIndianCurrency(result.originalInterest)} />
        <CalculatorResult label="Revised interest" value={formatIndianCurrency(result.revisedInterest)} />
        <CalculatorResult label="Extra principal actually paid" value={formatIndianCurrency(result.totalExtra)} />
        <CalculatorResult label="Revised total repayment" value={formatIndianCurrency(result.revisedTotalPayment)} />
      </div>
      <h3 className="font-semibold">Estimated prepayment schedule</h3>
      <div className="overflow-x-auto"><table className="w-full min-w-[600px] text-right text-sm">
        <caption className="sr-only">Monthly repayment schedule with additional principal payments</caption>
        <thead><tr className="border-b border-[var(--as-border-subtle)]">{["Month", "Regular payment", "Interest", "Extra principal", "Balance"].map(label => <th key={label} scope="col" className="p-3">{label}</th>)}</tr></thead>
        <tbody>{result.schedule.slice((currentPage - 1) * 24, currentPage * 24).map(row => <tr key={row.month} className="border-b border-[var(--as-border-subtle)]"><th scope="row" className="p-3">{row.month}</th>{[row.regularPayment, row.interest, row.extraPayment, row.remainingBalance].map((amount, i) => <td key={i} className="p-3">{formatIndianCurrency(amount)}</td>)}</tr>)}</tbody>
      </table></div>
      {pageCount > 1 && <nav aria-label="Prepayment schedule pages" className="flex items-center justify-between gap-3 text-sm"><button type="button" className="rounded border px-3 py-2 disabled:opacity-50" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Previous</button><span>Page {currentPage} of {pageCount}</span><button type="button" className="rounded border px-3 py-2 disabled:opacity-50" disabled={currentPage === pageCount} onClick={() => setPage(currentPage + 1)}>Next</button></nav>}
    </div>}
    <p className="mt-4 text-sm leading-6">Illustration only. Assumes a constant rate and extra payments applied directly to principal, after the regular monthly payment. Extra payments stop when the balance is cleared. Fees, penalties, taxes, daily interest and lender-specific minimum payment or recasting rules are excluded. Confirm actual terms with your lender and preserve your emergency reserves.</p>
  </details>;
}
