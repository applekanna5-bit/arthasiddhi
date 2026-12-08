/** Tax Year 2026–27: Income-tax Act 2025, section 123 and Schedule XV.
 * https://www.incometaxindia.gov.in/w/section-123-92
 * Regime restriction: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/set-offcarry-forward-losses?mobile-app=1
 * All inputs must already satisfy instrument-specific statutory eligibility.
 * Include eligible shared-limit pension contributions in otherEligiblePayments
 * only after separately verifying their applicable limits. No duplicate amounts.
 */
export const section123AnnualLimit = 150_000;
export type EligibleSavingsPayments = {
  employeeProvidentFund: number;
  publicProvidentFund: number;
  eligibleEquitySavings: number;
  eligibleLifeInsurance: number;
  otherEligiblePayments: number;
};
export function calculateSavingsTaxDeduction(regime: "old" | "new", payments: EligibleSavingsPayments, remainingGrossTotalIncome: number) {
  if (regime !== "old" && regime !== "new") throw new Error("Invalid tax regime.");
  const amounts = [payments.employeeProvidentFund, payments.publicProvidentFund, payments.eligibleEquitySavings, payments.eligibleLifeInsurance, payments.otherEligiblePayments];
  if (![...amounts, remainingGrossTotalIncome].every(value => Number.isFinite(value) && value >= 0)) throw new Error("Eligible payments and remaining income must be finite and non-negative.");
  const totalEligiblePayments = amounts.reduce((sum, amount) => sum + amount, 0);
  if (!Number.isFinite(totalEligiblePayments)) throw new Error("Eligible payment total exceeds numeric range.");
  const deduction = regime === "old" ? Math.min(totalEligiblePayments, section123AnnualLimit, remainingGrossTotalIncome) : 0;
  return { totalEligiblePayments, deduction, unclaimedPayments: totalEligiblePayments - deduction };
}
