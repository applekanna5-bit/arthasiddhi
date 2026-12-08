"use client";

import { useState } from "react";
import { calculateAnnualSalary, compareSalaryTaxRegimes, reconcileCompensation } from "@/lib/calculator/salary-tax-comparison";
import { calculateHraExemption, hraHigherLimitCities, type HraPeriod } from "@/lib/calculator/hra-exemption";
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
  let gross = mode === "annual" ? Number(salary) : NaN;
  const [employerCosts, setEmployerCosts] = useState("0");
  const [payrollDeductions, setPayrollDeductions] = useState("0");
  let compensation: ReturnType<typeof reconcileCompensation> | undefined;
  let compensationError = "";
  const [autoHra, setAutoHra] = useState(false);
  const [rent, setRent] = useState("0");
  const [eligibleDa, setEligibleDa] = useState("0");
  const [location, setLocation] = useState<HraPeriod["location"]>("Other");
  const [eligibleOccupation, setEligibleOccupation] = useState(false);
  const useAutoHra = mode === "monthly" && autoHra;
  let hraResult: ReturnType<typeof calculateHraExemption> | undefined;
  const [oldExemptions, setOldExemptions] = useState("0");
  const [newExemptions, setNewExemptions] = useState("0");
  const [old, setOld] = useState("0");
  const [current, setCurrent] = useState("0");
  const [age, setAge] = useState<TaxAgeCategory>("below-60");
  let result: ReturnType<typeof compareSalaryTaxRegimes> | undefined;
  let error = "";
  try {
    if ([...(mode === "annual" ? [salary] : salaryParts), old, current, ...(useAutoHra ? [rent, eligibleDa] : [oldExemptions]), newExemptions].some(value => !value.trim())) throw new Error("Enter all amounts, using zero where applicable.");
    if (mode === "monthly") gross = calculateAnnualSalary({ monthlyBasic: Number(basic), monthlyHra: Number(hra), monthlyAllowances: Number(allowances), annualBonus: Number(bonus) }).annualGross;
    if (useAutoHra) {
      if (!Number.isFinite(Number(eligibleDa)) || Number(eligibleDa) < 0 || Number(eligibleDa) > Number(allowances)) throw new Error("Qualifying DA must be included in other monthly allowances.");
      hraResult = calculateHraExemption("old", [{ eligibleSalary: 12 * (Number(basic) + Number(eligibleDa)), hraReceived: 12 * Number(hra), rentPaid: 12 * Number(rent), location, eligibleRentedOccupation: eligibleOccupation }]);
    }
    result = compareSalaryTaxRegimes({ annualSalary: gross, ageCategory: age, oldRegimeSalaryExemptions: useAutoHra ? (hraResult?.exemptHra ?? 0) : Number(oldExemptions), newRegimeSalaryExemptions: Number(newExemptions), oldRegimeEligibleReductions: Number(old), newRegimeEligibleReductions: Number(current) });
  } catch (cause) {
    error = cause instanceof Error ? cause.message : "Unable to calculate.";
  }
  try {
    if ((mode === "annual" ? [salary] : salaryParts).some(value => !value.trim()) || !employerCosts.trim() || !payrollDeductions.trim()) throw new Error("Enter all compensation amounts, using zero where applicable.");
    compensation = reconcileCompensation({ annualGrossCashSalary: gross, annualEmployerOnlyCosts: Number(employerCosts), annualEmployeePayrollDeductions: Number(payrollDeductions) });
  } catch (cause) {
    compensationError = cause instanceof Error ? cause.message : "Unable to reconcile compensation.";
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
        <div className="sm:col-span-2 rounded-xl bg-slate-50 p-4"><p className="font-semibold">Annual gross salary: {Number.isFinite(gross) ? formatIndianCurrency(gross) : "Enter valid salary amounts"}</p><p className="mt-1 text-sm text-slate-600">Assumes 12 equal monthly payments plus annual bonus. Enter cash salary before deductions; exclude employer CTC-only costs. HRA received is not automatically exempt.</p></div>
      </>}
      <div><label htmlFor="salary-tax-age" className="block text-sm font-medium">Age category</label><select id="salary-tax-age" value={age} onChange={event => setAge(event.target.value as TaxAgeCategory)} className="mt-2 w-full rounded-lg border border-slate-300 bg-white p-3"><option value="below-60">Below 60</option><option value="60-to-below-80">60 to below 80</option><option value="80-or-above">80 or above</option></select></div>
      {mode === "monthly" && <div className="sm:col-span-2 rounded-xl border border-slate-200 p-4">
        <label className="flex items-center gap-2"><input type="checkbox" checked={autoHra} onChange={event => setAutoHra(event.target.checked)} /> Calculate old-regime HRA exemption automatically</label>
        {useAutoHra && <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <CalculatorInput id="salary-tax-rent" label="Monthly rent actually paid (INR)" value={rent} onChange={setRent} min={0} max={5000000} step={1000} prefix="₹" />
          <CalculatorInput id="salary-tax-da" label="Monthly qualifying DA already included in allowances (INR)" value={eligibleDa} onChange={setEligibleDa} min={0} max={5000000} step={1000} prefix="₹" />
          <div><label htmlFor="salary-tax-hra-city" className="block text-sm font-medium">Applicable HRA location</label><select id="salary-tax-hra-city" value={location} onChange={event => setLocation(event.target.value as HraPeriod["location"])} className="mt-2 w-full rounded-lg border border-slate-300 p-3">{[...hraHigherLimitCities, "Other"].map(city => <option key={city} value={city}>{city}</option>)}</select></div>
          <label className="flex items-center gap-2"><input type="checkbox" checked={eligibleOccupation} onChange={event => setEligibleOccupation(event.target.checked)} /> I confirm eligible rented occupation and applicable employment-location conditions for the full year.</label>
          <p className="sm:col-span-2 text-sm text-slate-600">Assumes unchanged salary, rent and location for 12 months. Automatic mode replaces all manual old-regime salary exemptions; use manual mode for other exemptions or changing periods. Do not include HRA in other deductions.</p>
          {hraResult && <dl className="sm:col-span-2 text-sm"><dt>Annual exempt HRA</dt><dd className="font-semibold">{formatIndianCurrency(hraResult.exemptHra)}</dd><dt>Annual taxable HRA</dt><dd>{formatIndianCurrency(hraResult.taxableHra)}</dd></dl>}
        </div>}
      </div>}
      {!useAutoHra && <CalculatorInput id="salary-tax-old-exemptions" label="Annual eligible old-regime salary exemptions (INR)" value={oldExemptions} onChange={setOldExemptions} min={0} max={5000000} step={1000} prefix="₹" />}
      <CalculatorInput id="salary-tax-new-exemptions" label="Annual eligible new-regime salary exemptions (INR)" value={newExemptions} onChange={setNewExemptions} min={0} max={5000000} step={1000} prefix="₹" />
      <CalculatorInput id="salary-tax-old" label="Other eligible old-regime deductions (INR)" value={old} onChange={setOld} min={0} max={5000000} step={1000} prefix="₹" />
      <CalculatorInput id="salary-tax-new" label="Other eligible new-regime deductions (INR)" value={current} onChange={setCurrent} min={0} max={5000000} step={1000} prefix="₹" />
    </div>
    <p className="mt-3 text-sm text-slate-600">Enter only independently established eligible annual amounts. HRA exemption belongs in old-regime salary exemptions only. Do not repeat exemptions in deductions or include the standard deduction; it is applied automatically. This tool does not determine eligibility.</p>
    {error && <p role="alert" className="mt-4 text-sm text-red-800">{error}</p>}
    {result && <div aria-live="polite" className="mt-6 overflow-x-auto"><div className="mb-5 grid gap-3 sm:grid-cols-2">{(["oldRegime", "newRegime"] as const).map(regime => <div key={regime} className="rounded-xl border border-slate-200 bg-slate-50 p-4"><h3 className="font-medium">{regime === "oldRegime" ? "Old regime" : "New regime"}</h3><p className="mt-2 text-2xl font-semibold text-slate-950">{formatIndianCurrency(result[regime].totalTax)}</p><p className="text-sm text-slate-600">Estimated annual income tax</p><p className="mt-3 font-medium">{formatIndianCurrency(result[regime].totalTax / 12)} / month</p><p className="text-sm text-slate-600">Average monthly tax, not payroll TDS</p></div>)}</div><p className="mb-4 font-semibold">{result.annualTaxDifference === 0 ? "Both regimes have the same estimated tax." : `${result.oldRegime.totalTax < result.newRegime.totalTax ? "Old" : "New"} regime has ${formatIndianCurrency(result.annualTaxDifference)} lower estimated annual tax for these inputs.`}</p><table className="w-full text-sm text-right"><thead className="bg-slate-50"><tr><th scope="col" className="p-3 text-left">Annual amounts</th><th scope="col" className="p-3">Old regime</th><th scope="col" className="p-3">New regime</th></tr></thead><tbody className="divide-y divide-slate-100">{([["Salary exemptions","salaryExemptions"],["Salary after exemptions","salaryAfterExemptions"],["Standard deduction","standardDeduction"],["Other eligible deductions","eligibleReductions"],["Taxable income","taxableIncome"],["Slab tax","taxBeforeRebate"],["Rebate","rebate"],["Marginal relief","marginalRelief"],["Cess","cess"],["Estimated total tax","totalTax"]] as const).map(([label,key]) => <tr key={key}><th scope="row" className="p-3 text-left font-medium">{label}</th><td className="p-3">{formatIndianCurrency(result.oldRegime[key])}</td><td className="p-3">{formatIndianCurrency(result.newRegime[key])}</td></tr>)}</tbody></table></div>}
    <details className="mt-6 rounded-xl border border-slate-200 p-4">
      <summary className="cursor-pointer font-semibold">Optional: understand your CTC and cash salary</summary>
      <p className="mt-2 text-sm text-slate-600">These amounts do not change the tax comparison above. Enter annual employer-only costs (such as employer PF or gratuity provision) not already included in gross cash salary, and employee payroll deductions excluding income tax. Taxable employer benefits are outside this model.</p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <CalculatorInput id="salary-tax-employer-costs" label="Annual employer-only costs (INR)" value={employerCosts} onChange={setEmployerCosts} min={0} max={5000000} step={1000} prefix="₹" />
        <CalculatorInput id="salary-tax-payroll-deductions" label="Annual employee payroll deductions, excluding tax (INR)" value={payrollDeductions} onChange={setPayrollDeductions} min={0} max={5000000} step={1000} prefix="₹" />
      </div>
      {compensationError && <p role="alert" className="mt-3 text-sm text-red-800">{compensationError}</p>}
      {compensation && <dl aria-live="polite" className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg bg-slate-50 p-3"><dt className="text-sm">Estimated annual CTC</dt><dd className="font-semibold">{formatIndianCurrency(compensation.annualModeledCtc)}</dd></div>
        <div className="rounded-lg bg-slate-50 p-3"><dt className="text-sm">Annual gross cash salary</dt><dd className="font-semibold">{formatIndianCurrency(compensation.annualGrossCashSalary)}</dd></div>
        <div className="rounded-lg bg-slate-50 p-3"><dt className="text-sm">Annual cash before income tax</dt><dd className="font-semibold">{formatIndianCurrency(compensation.annualCashBeforeIncomeTax)}</dd></div>
        <div className="rounded-lg bg-slate-50 p-3"><dt className="text-sm">Average monthly cash before income tax</dt><dd className="font-semibold">{formatIndianCurrency(compensation.annualCashBeforeIncomeTax / 12)}</dd></div>
      </dl>}
      <p className="mt-3 text-sm text-slate-600">Payroll deductions are not automatically eligible tax deductions. Cash before income tax is not final take-home pay.</p>
    </details>
    <p className="mt-4 text-sm leading-6 text-slate-600">Educational estimate only. Salary above ₹50 lakh, special-rate income, surcharge, payroll TDS and statutory filing rounding are outside scope. Review preview; not a filing computation.</p>
  </section>;
}
