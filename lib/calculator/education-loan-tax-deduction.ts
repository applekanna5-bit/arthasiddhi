/** Provisional model; statutory verification required before integration.
 * Caller confirms qualifying borrower, lender, higher education, payment and eligibility period.
 * Repayment year is one-based, beginning with the first eligible interest repayment tax year.
 */
export function calculateEducationLoanDeduction(regime: "old" | "new", eligibleInterestPaid: number, repaymentYear: number, eligibilityConfirmed: boolean, remainingGrossTotalIncome: number) {
  if (regime !== "old" && regime !== "new") throw new Error("Invalid tax regime.");
  if (![eligibleInterestPaid, remainingGrossTotalIncome].every(v => Number.isFinite(v) && v >= 0)) throw new Error("Invalid education loan amounts.");
  if (!Number.isSafeInteger(repaymentYear) || repaymentYear < 1 || typeof eligibilityConfirmed !== "boolean") throw new Error("Invalid eligibility information.");
  return { deduction: regime === "old" && eligibilityConfirmed && repaymentYear <= 8 ? Math.min(eligibleInterestPaid, remainingGrossTotalIncome) : 0 };
}
