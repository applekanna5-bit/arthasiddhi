"use client";

import { useState } from "react";
import { compareSalaryTaxRegimes } from "@/lib/calculator/salary-tax-comparison";
import { formatIndianCurrency } from "@/lib/calculator/formatting";
import type { TaxAgeCategory } from "@/lib/calculator/rule-driven-calculators";
import { CalculatorInput } from "./CalculatorInput";

export function SalaryTaxComparison() {
  const [salary, setSalary] = useState("1500000");
  const [old, setOld] = useState("0");
  const [current, setCurrent] = useState("0");
  const [age, setAge] = useState<TaxAgeCategory>("below-60");
  let result: ReturnType<typeof compareSalaryTaxRegimes> | undefined;
  let error = "";
  try {
    if ([salary, old, current].some(value => !value.trim())) throw new Error("Enter all amounts, using zero where applicable.");
    result = compareSalaryTaxRegimes({ annualSalary: Number(salary), ageCategory: age, oldRegimeEligibleReductions: Number(old), newRegimeEligibleReductions: Number(current) });
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Unable to calculate.";
  }
  return <section aria-labelledby="salary-tax-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
    <h2 id="salary-tax-heading" className="text-xl font-semibold text-slate-950">Compare tax on annual salary</h2>
    <p className="mt-2 text-sm leading-6 text-slate-700">Review preview — Tax Year 2026–27. For resident individuals with salary-only ordinary income. Enter salary before eligible exemptions and deductions, not CTC or take-home pay.</p>
    <div className="mt-5 grid gap-5 sm:grid-cols-2">
      <CalculatorInput id="salary-tax-gross" label="Annual salary (INR)" value={salary} onChange={setSalary} min={0} max={5000000} step={1000} prefix="₹" />
      <div><label htmlFor="salary-tax-age" className="block text-sm font-medium">Age category</label><select id="salary-tax-age" value={age} onChange={event => setAge(event.target.value as TaxAgeCategory)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"><option value="below-60">Below 60</option><option value="60-to-below-80">60 to below 80</option><option value="80-or-above">80 or above</option></select></div>
      <CalculatorInput id="salary-tax-old" label="Eligible old-regime reductions (INR)" value={old} onChange={setOld} min={0} max={5000000} step={1000} prefix="₹" />
      <CalculatorInput id="salary-tax-new" label="Eligible new-regime reductions (INR)" value={current} onChange={setCurrent} min={0} max={5000000} step={1000} prefix="₹" />
    </div>
    <p className="mt-3 text-sm text-slate-600">Enter only independently established eligible amounts. Do not include the standard deduction again; it is applied automatically. This tool does not determine eligibility.</p>
    {error && <p role="alert" className="mt-4 text-sm text-red-800">{error}</p>}
    {result && <div aria-live="polite" className="mt-6 overflow-x-auto"><table className="w-full text-sm text-right"><thead className="bg-slate-50"><tr><th scope="col" className="p-3 text-left">Annual amounts</th><th scope="col" className="p-3">Old regime</th><th scope="col" className="p-3">New regime</th></tr></thead><tbody className="divide-y divide-slate-100">{([["Standard deduction","standardDeduction"],["Other eligible reductions","eligibleReductions"],["Taxable income","taxableIncome"],["Slab tax","taxBeforeRebate"],["Rebate","rebate"],["Marginal relief","marginalRelief"],["Cess","cess"],["Estimated total tax","totalTax"]] as const).map(([label,key]) => <tr key={key}><th scope="row" className="p-3 text-left font-medium">{label}</th><td className="p-3">{formatIndianCurrency(result.oldRegime[key])}</td><td className="p-3">{formatIndianCurrency(result.newRegime[key])}</td></tr>)}</tbody></table><p className="mt-4 font-semibold">Estimated annual tax difference: {formatIndianCurrency(result.annualTaxDifference)}</p></div>}
    <p className="mt-4 text-sm leading-6 text-slate-600">Educational estimate only. Salary above ₹50 lakh, special-rate income, surcharge, payroll TDS and statutory filing rounding are outside scope. Regulatory verification is pending.</p>
  </section>;
}
