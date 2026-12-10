/** Review-only salaried individual model.
 * Sections 123, 124 and 202, Income-tax Act 2025.
 * https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf#page=185
 * Caller verifies eligible salary, notified scheme, and actual contributions.
 * Employer contributions must already be accounted for in taxable salary.
 * Other shared-limit deductions must exclude NPS.
 */
export type NpsDeductionInput = {
  eligibleAnnualSalary: number;
  ownEligibleContribution: number;
  eligibleMinorContribution: number;
  employerEligibleContribution: number;
  governmentEmployer: boolean;
  otherSharedLimitDeductions: number;
  remainingGrossTotalIncome: number;
};
export function calculateNpsTaxDeduction(regime: "old" | "new", input: NpsDeductionInput) {
  const { eligibleAnnualSalary, ownEligibleContribution, eligibleMinorContribution, employerEligibleContribution, governmentEmployer, otherSharedLimitDeductions, remainingGrossTotalIncome } = input;
  if (regime !== "old" && regime !== "new") throw new Error("Invalid tax regime.");
  if (![eligibleAnnualSalary, ownEligibleContribution, eligibleMinorContribution, employerEligibleContribution, otherSharedLimitDeductions, remainingGrossTotalIncome].every(v => Number.isFinite(v) && v >= 0)) throw new Error("Invalid NPS amounts.");
  if (typeof governmentEmployer !== "boolean" || otherSharedLimitDeductions > 150_000 || otherSharedLimitDeductions > remainingGrossTotalIncome) throw new Error("Invalid employer or shared deduction allocation.");
  const employerRate = governmentEmployer || regime === "new" ? 0.14 : 0.10;
  let remaining = remainingGrossTotalIncome - (regime === "old" ? otherSharedLimitDeductions : 0);
  const employerDeduction = Math.min(employerEligibleContribution, eligibleAnnualSalary * employerRate, remaining);
  remaining -= employerDeduction;
  // Allocate additional allowance to minor contributions first, then own contributions.
  const minorDeduction = regime === "old" ? Math.min(eligibleMinorContribution, 50_000, remaining) : 0;
  remaining -= minorDeduction;
  const additionalOwnDeduction = regime === "old" ? Math.min(ownEligibleContribution, 50_000 - minorDeduction, remaining) : 0;
  remaining -= additionalOwnDeduction;
  const sharedOwnDeduction = regime === "old" ? Math.min(ownEligibleContribution - additionalOwnDeduction, eligibleAnnualSalary * 0.10, 150_000 - otherSharedLimitDeductions, remaining) : 0;
  return { employerRate, employerDeduction, minorDeduction, additionalOwnDeduction, sharedOwnDeduction, totalDeduction: employerDeduction + minorDeduction + additionalOwnDeduction + sharedOwnDeduction };
}
