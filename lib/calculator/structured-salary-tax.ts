import { calculateStructuredDeductions, type StructuredDeductionInput } from "./structured-tax-deductions";
import { calculateSelfOccupiedHousingDeduction, type SelfOccupiedHousingInput } from "./self-occupied-housing-deduction";
import { salaryStandardDeduction2026 } from "./salary-tax-comparison";
import { calculateIncomeTax, type IncomeTaxInput } from "./rule-driven-calculators";
import { incomeTaxRuleSet } from "../financial-rules/rule-sets";

/** Provisional review model only. Caller verifies all eligibility.
 * Employer NPS is excluded from cash salary and included here exactly once.
 * Excludes other taxable benefits, rental properties and carry-forward losses.
 * Savings otherEligiblePayments must exclude housing principal and NPS.
 */
export type StructuredSalaryInput = {
  annualGrossCashSalary: number;
  ageCategory: IncomeTaxInput["ageCategory"];
  oldSalaryExemptions: number;
  annualProfessionalTaxPaid?: number;
  newSalaryExemptions: number;
  housing: SelfOccupiedHousingInput;
  deductions: Omit<StructuredDeductionInput, "grossTotalIncome">;
};
export function calculateStructuredSalaryTax(input: StructuredSalaryInput) {
  const { annualGrossCashSalary, ageCategory, housing, deductions } = input;
  const professionalTaxPaid = input.annualProfessionalTaxPaid ?? 0;
  if (!Number.isFinite(professionalTaxPaid) || professionalTaxPaid < 0 || professionalTaxPaid > annualGrossCashSalary) throw new Error("Invalid professional tax paid.");
  const employerContribution = deductions.nps.employerEligibleContribution;
  if (![annualGrossCashSalary, employerContribution, input.oldSalaryExemptions, input.newSalaryExemptions].every(v => Number.isFinite(v) && v >= 0)) throw new Error("Invalid salary amounts.");
  if (input.oldSalaryExemptions > annualGrossCashSalary || input.newSalaryExemptions > annualGrossCashSalary || deductions.nps.eligibleAnnualSalary > annualGrossCashSalary) throw new Error("Salary components exceed cash salary.");
  const grossTaxableCompensation = annualGrossCashSalary + employerContribution;
  if (grossTaxableCompensation > incomeTaxRuleSet.rules.maximumSupportedIncome) throw new Error("Compensation exceeds supported range.");
  function compute(regime: "old" | "new", exemptions: number) {
    const salaryAfterExemptions = grossTaxableCompensation - exemptions;
    const standardDeduction = Math.min(salaryAfterExemptions, salaryStandardDeduction2026[regime]);
    const housingResult = calculateSelfOccupiedHousingDeduction(regime, housing);
    const professionalTaxDeduction = regime === "old" ? Math.min(professionalTaxPaid, salaryAfterExemptions - standardDeduction) : 0;
    const salaryIncome = salaryAfterExemptions - standardDeduction - professionalTaxDeduction;
    const housingAdjustmentUsed = Math.min(salaryIncome, housingResult.housePropertyInterestAdjustment);
    const grossTotalIncome = salaryIncome - housingAdjustmentUsed;
    const structured = calculateStructuredDeductions(regime, { ...deductions, grossTotalIncome, savings: { ...deductions.savings, otherEligiblePayments: deductions.savings.otherEligiblePayments + housingResult.principalForSharedLimit } });
    const tax = calculateIncomeTax({ regime, ageCategory, taxableOrdinaryIncome: structured.taxableIncome }, incomeTaxRuleSet);
    return { grossTaxableCompensation, exemptions, standardDeduction, professionalTaxDeduction, housingResult, housingAdjustmentUsed, grossTotalIncome, structured, tax };
  }
  const oldRegime = compute("old", input.oldSalaryExemptions);
  const newRegime = compute("new", input.newSalaryExemptions);
  return { oldRegime, newRegime, annualTaxDifference: Math.abs(oldRegime.tax.totalTax - newRegime.tax.totalTax) };
}
