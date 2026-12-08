import { calculateIncomeTax, type IncomeTaxInput } from "./rule-driven-calculators";
import { incomeTaxRuleSet } from "../financial-rules/rule-sets";

/** Income-tax Act 2025, section 19(1), table item 2.
 * https://www.incometaxindia.gov.in/documents/20117/43006/Income-tax-Act-2025_2026_2026-08-25_10-41-45_a1d3cd_en.pdf/b6240d88-c54c-d2b6-04ee-5703d0bcde4f#page=32
 */
export const salaryStandardDeduction2026 = { old: 50_000, new: 75_000 } as const;

export type SalaryTaxComparisonInput = {
  annualSalary: number;
  ageCategory: IncomeTaxInput["ageCategory"];
  /** Independently verified salary exemptions, before standard deduction. */
  oldRegimeSalaryExemptions?: number;
  newRegimeSalaryExemptions?: number;
  /** Already verified eligible post-standard deductions, excluding exemptions. */
  oldRegimeEligibleReductions: number;
  newRegimeEligibleReductions: number;
};

/** Resident individuals, salary-only ordinary income. Not a deduction eligibility
 * engine, payroll simulation or statutory filing computation. */
export function compareSalaryTaxRegimes(input: SalaryTaxComparisonInput) {
  const { annualSalary, ageCategory } = input;
  if (!Number.isFinite(annualSalary) || annualSalary < 0 || annualSalary > incomeTaxRuleSet.rules.maximumSupportedIncome) {
    throw new Error("Annual salary is outside the supported range.");
  }
  function compute(regime: "old" | "new", reductions: number, salaryExemptions: number) {
    if (!Number.isFinite(salaryExemptions) || salaryExemptions < 0 || salaryExemptions > annualSalary) throw new Error("Salary exemptions must be within gross salary.");
    const salaryAfterExemptions = annualSalary - salaryExemptions;
    const standardDeduction = Math.min(salaryAfterExemptions, salaryStandardDeduction2026[regime]);
    if (!Number.isFinite(reductions) || reductions < 0 || reductions > salaryAfterExemptions - standardDeduction) {
      throw new Error("Eligible reductions must be within remaining salary.");
    }
    const tax = calculateIncomeTax({ regime, ageCategory, taxableOrdinaryIncome: salaryAfterExemptions - standardDeduction - reductions }, incomeTaxRuleSet);
    return { salaryExemptions, salaryAfterExemptions, standardDeduction, eligibleReductions: reductions, ...tax };
  }
  const oldRegime = compute("old", input.oldRegimeEligibleReductions, input.oldRegimeSalaryExemptions ?? 0);
  const newRegime = compute("new", input.newRegimeEligibleReductions, input.newRegimeSalaryExemptions ?? 0);
  return { oldRegime, newRegime, annualTaxDifference: Math.abs(oldRegime.totalTax - newRegime.totalTax) };
}

export type MonthlySalaryBreakdown = {
  monthlyBasic: number;
  monthlyHra: number;
  monthlyAllowances: number;
  annualBonus: number;
};

/** Full-year cash salary, before exemptions and employee deductions. */
export function calculateAnnualSalary(input: MonthlySalaryBreakdown) {
  const { monthlyBasic, monthlyHra, monthlyAllowances, annualBonus } = input;
  if (![monthlyBasic, monthlyHra, monthlyAllowances, annualBonus].every(value => Number.isFinite(value) && value >= 0)) {
    throw new Error("Salary components must be finite non-negative amounts.");
  }
  const monthlyGross = monthlyBasic + monthlyHra + monthlyAllowances;
  const annualGross = monthlyGross * 12 + annualBonus;
  if (!Number.isFinite(annualGross) || annualGross > incomeTaxRuleSet.rules.maximumSupportedIncome) {
    throw new Error("Annual salary is outside the supported range.");
  }
  return { monthlyGross, annualGross };
}

export type CompensationReconciliationInput = {
  annualGrossCashSalary: number;
  annualEmployerOnlyCosts: number;
  annualEmployeePayrollDeductions: number;
};

/** Cash-only compensation model. Employer-only costs must exclude cash salary
 * already counted in gross. Taxable employer benefits are outside this model.
 * Employee deductions exclude income tax and do not imply tax eligibility. */
export function reconcileCompensation(input: CompensationReconciliationInput) {
  const { annualGrossCashSalary, annualEmployerOnlyCosts, annualEmployeePayrollDeductions } = input;
  if (![annualGrossCashSalary, annualEmployerOnlyCosts, annualEmployeePayrollDeductions].every(value => Number.isFinite(value) && value >= 0)) {
    throw new Error("Compensation amounts must be finite and non-negative.");
  }
  if (annualGrossCashSalary > incomeTaxRuleSet.rules.maximumSupportedIncome || annualEmployeePayrollDeductions > annualGrossCashSalary) {
    throw new Error("Gross salary or employee deductions are outside the supported range.");
  }
  const annualModeledCtc = annualGrossCashSalary + annualEmployerOnlyCosts;
  if (!Number.isFinite(annualModeledCtc)) throw new Error("Modeled CTC is outside the supported range.");
  const annualCashBeforeIncomeTax = annualGrossCashSalary - annualEmployeePayrollDeductions;
  return { annualModeledCtc, annualGrossCashSalary, annualEmployerOnlyCosts, annualEmployeePayrollDeductions, annualCashBeforeIncomeTax };
}
