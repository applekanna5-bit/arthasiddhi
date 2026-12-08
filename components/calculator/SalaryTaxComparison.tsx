"use client";

import { useState } from "react";
import { compareSalaryTaxRegimes } from "@/lib/calculator/salary-tax-comparison";
import { formatIndianCurrency } from "@/lib/calculator/formatting";
import type { TaxAgeCategory } from "@/lib/calculator/rule-driven-calculators";
import { CalculatorInput } from "./CalculatorInput";

export function SalaryTaxComparison() {
  const [salary, setSalary] = useState("1500000");
  const [mode, setMode] = useState<"annual" | "monthly">("annual");
  const [basic, setBasic] = useState("75000");
  const [hra, setHra] = useState("25000");
  const [allowances, setAllowances] = useState("25000");
  const [bonus, setBonus] = useState("0");
  const salaryParts = [basic, hra, allowances, bonus];
  const validParts = salaryParts.every(value => value.trim() !== "" && Number.isFinite(Number(value)) && Number(value) >= 0);
  const gross = mode === "annual" ? Number(salary) : validParts ? 12 * (Number(basic) + Number(hra) + Number(allowances)) + Number(bonus) : NaN;
  const [old, setOld] = useState("0");
  const [current, setCurrent] = useState("0");
  const [age, setAge] = useState<TaxAgeCategory>("below-60");
  let result: ReturnType<typeof compareSalaryTaxRegimes> | undefined;
  let error = "";
  try {
    if ([...(mode === "annual" ? [salary] : salaryParts), old, current].some(value => !value.trim())) throw new Error("Enter all amounts, using zero where applicable.");
    result = compareSalaryTaxRegimes({ annualSalary: gross, ageCategory: age, oldRegimeEligibleReductions: Number(old), newRegimeEligibleReductions: Number(current) });
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Unable to calculate.";
  }
  return <section aria-labelledby="salary-tax-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
    <h2 id="salary-tax-heading" className="text-xl font-semibold text-slate-950">Compare tax on annual salary</h2>
    <p className="mt-2 text-sm leading-6 text-slate-700">Review preview — Tax Year 2026–27. For resident individuals with salary-only ordinary income. Enter salary before eligible exemptions and deductions, not CTC or take-home pay.</p>
    <div className="mt-5"><label htmlFor="salary-tax-mode" className="block text-sm font-medium">How would you like to enter salary?</label><select id="salary-tax-mode" value={mode} onChange={event => setMode(event.target.value === "monthly" ? "monthly" : "annual")} className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"><option value="annual">Annual gross salary</option><option value="monthly">Monthly salary breakdown</option></select></div>
    <div className="mt-5 grid gap-5 sm:grid-cols-2">
      {mode === "annual" ? <CalculatorInput id="salary-tax-gross" label="Annual gross salary (INR)" value={salary} onChange={setSalary} min={0} max={5000000} step={1000} prefix="₹" /> : <>
        <CalculatorInput id="salary-tax-basic" label="Monthly basic salary (INR)" value={basic} onChange={setBasic} min={0} max={5000000} step={1000} prefix="₹" />
        <CalculatorInput id="salary-tax-hra" label="Monthly HRA received (INR)" value={hra} onChange={setHra} min={0} max={5000000} step={1000} prefix="₹" />
        <CalculatorInput id="salary-tax-allowances" label="Other monthly cash allowances (INR)" value={allowances} onChange={setAllowances} min={0} max={5000000} step={1000} prefix="₹" />
        <CalculatorInput id="salary-tax-bonus" label="Annual bonus and other one-time cash salary (INR)" value={bonus} onChange={setBonus} min={0} max={5000000} step={1000} prefix="₹" />
        <div className="sm:col-span-2 rounded-xl bg-slate-50 p-4"><p className="font-semibold">Annual gross salary: {validParts && Number.isFinite(gross) ? formatIndianCurrency(gross) : "Enter valid salary amounts"}</p><p className="mt-1 text-sm text-slate-600">Assumes 12 equal monthly payments plus annual bonus. Enter cash salary before deductions; exclude employer CTC-only costs. HRA received is not automatically exempt.</p></div>
      </>}
      <div><label htmlFor="salary-tax-age" className="block text-sm font-medium">Age category</label><select id="salary-tax-age" value={age} onChange={event => setAge(event.target.value as TaxAgeCategory)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"><option value="below-60">Below 60</option><option value="60-to-below-80">60 to below 80</option><option value="80-or-above">80 or above</option></select></div>
      <CalculatorInput id="salary-tax-old" label="Other eligible old-regime deductions and exemptions (INR)" value={old} onChange={setOld} min={0} max={5000000} step={1000} prefix="₹" />
      <CalculatorInput id="salary-tax-new" label="Other eligible new-regime deductions and exemptions (INR)" value={current} onChange={setCurrent} min={0} max={5000000} step={1000} prefix="₹" />
    </div>
    <p className="mt-3 text-sm text-slate-600">Enter only independently established eligible amounts. Do not include the standard deduction again; it is applied automatically. This tool does not determine eligibility.</p>
    {error && <p role="alert" className="mt-4 text-sm text-red-800">{error}</p>}
    {result && <div aria-live="polite" className="mt-6 overflow-x-auto"><div className="mb-5 grid gap-3 sm:grid-cols-2">{(["oldRegime", "newRegime"] as const).map(regime => <div key={regime} className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="font-medium">{regime === "oldRegime" ? "Old regime" : "New regime"}</h3><p className="mt-2 text-2xl font-semibold text-slate-950">{formatIndianCurrency(result[regime].totalTax)}</p><p className="text-sm text-slate-600">Estimated annual income tax</p><p className="mt-3 font-medium">{formatIndianCurrency(result[regime].totalTax / 12)} / month</p><p className="text-sm text-slate-600">Average monthly tax, not payroll TDS</p></div>)}</div><p className="mb-4 font-semibold">{result.annualTaxDifference === 0 ? "Both regimes have the same estimated tax." : `${result.oldRegime.totalTax < result.newRegime.totalTax ? "Old" : "New"} regime has ${formatIndianCurrency(result.annualTaxDifference)} lower estimated annual tax for these inputs.`}</p><table className="w-full text-sm text-right"><thead className="bg-slate-50"><tr><th scope="col" className="p-3 text-left">Annual amounts</th><th scope="col" className="p-3">Old regime</th><th scope="col" className="p-3">New regime</th></tr></thead><tbody className="divide-y divide-slate-100">{([["Standard deduction","standardDeduction"],["Other eligible reductions","eligibleReductions"],["Taxable income","taxableIncome"],["Slab tax","taxBeforeRebate"],["Rebate","rebate"],["Marginal relief","marginalRelief"],["Cess","cess"],["Estimated total tax","totalTax"]] as const).map(([label,key]) => <tr key={key}><th scope="row" className="p-3 text-left font-medium">{label}</th><td className="p-3">{formatIndianCurrency(result.oldRegime[key])}</td><td className="p-3">{formatIndianCurrency(result.newRegime[key])}</td></tr>)}</tbody></table></div>}
    <p className="mt-4 text-sm leading-6 text-slate-600">Educational estimate only. Salary above ₹50 lakh, special-rate income, surcharge, payroll TDS and statutory filing rounding are outside scope. Review preview; not a filing computation.</p>
  </section>;
}
