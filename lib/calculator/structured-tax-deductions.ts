import { calculateSavingsTaxDeduction, type EligibleSavingsPayments } from "./savings-tax-deduction";
import { calculateHealthTaxDeduction, type EligibleHealthGroup } from "./health-tax-deduction";
import { calculateNpsTaxDeduction, type NpsDeductionInput } from "./nps-tax-deduction";
import { calculateEducationLoanDeduction } from "./education-loan-tax-deduction";
/** Review only. GTI must already include taxable employer NPS and eligible house-property adjustments.
 * Savings otherEligiblePayments may include eligible housing principal but must exclude NPS.
 * All inputs independently eligibility-checked; no manual duplicate claims.
 * Section 122: https://www.incometaxindia.gov.in/w/section-122-96
 */
export type StructuredDeductionInput = {
  grossTotalIncome: number;
  savings: EligibleSavingsPayments;
  nps: Omit<NpsDeductionInput, "otherSharedLimitDeductions" | "remainingGrossTotalIncome">;
  familyHealth: EligibleHealthGroup;
  parentHealth: EligibleHealthGroup;
  education: { eligibleInterestPaid: number; repaymentYear: number; eligibilityConfirmed: boolean };
};
export function calculateStructuredDeductions(regime: "old" | "new", input: StructuredDeductionInput) {
  const { grossTotalIncome, savings, nps, familyHealth, parentHealth, education } = input;
  const savingsResult = calculateSavingsTaxDeduction(regime, savings, grossTotalIncome);
  const npsResult = calculateNpsTaxDeduction(regime, { ...nps, otherSharedLimitDeductions: savingsResult.deduction, remainingGrossTotalIncome: grossTotalIncome });
  let remaining = Math.max(0, grossTotalIncome - savingsResult.deduction - npsResult.totalDeduction);
  const healthResult = calculateHealthTaxDeduction(regime, familyHealth, parentHealth, remaining);
  remaining -= healthResult.deduction;
  const educationResult = calculateEducationLoanDeduction(regime, education.eligibleInterestPaid, education.repaymentYear, education.eligibilityConfirmed, remaining);
  remaining -= educationResult.deduction;
  return { savings: savingsResult, nps: npsResult, health: healthResult, education: educationResult, totalDeduction: grossTotalIncome - remaining, taxableIncome: remaining };
}
