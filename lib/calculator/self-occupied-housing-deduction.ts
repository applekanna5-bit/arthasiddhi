/** Review-only self-occupied residential property model.
 * Caller must verify statutory eligibility, acquisition/construction dates,
 * ownership share, loan purpose, completion and interest certificate.
 * Limits are provisional until primary statutory review is complete.
 * Principal output is an input to the shared savings engine, not an extra deduction.
 * Interest output is a house-property adjustment, not a Chapter VIII deduction.
 * Excludes let-out properties, carry-forward losses and additional housing incentives.
 */
export type SelfOccupiedHousingInput = {
  eligiblePrincipalPaid: number;
  eligibleCurrentYearInterest: number;
  eligiblePreConstructionInterestTotal: number;
  preConstructionInstallmentEligible: boolean;
  verifiedInterestLimit: 30000 | 200000;
};
export function calculateSelfOccupiedHousingDeduction(regime: "old" | "new", input: SelfOccupiedHousingInput) {
  const { eligiblePrincipalPaid, eligibleCurrentYearInterest, eligiblePreConstructionInterestTotal, preConstructionInstallmentEligible, verifiedInterestLimit } = input;
  if (regime !== "old" && regime !== "new") throw new Error("Invalid tax regime.");
  if (![eligiblePrincipalPaid, eligibleCurrentYearInterest, eligiblePreConstructionInterestTotal].every(v => Number.isFinite(v) && v >= 0)) throw new Error("Invalid housing amounts.");
  if (typeof preConstructionInstallmentEligible !== "boolean" || ![30000, 200000].includes(verifiedInterestLimit)) throw new Error("Confirm housing interest eligibility and limit.");
  const preConstructionInstallment = preConstructionInstallmentEligible ? eligiblePreConstructionInterestTotal / 5 : 0;
  const totalEligibleInterest = eligibleCurrentYearInterest + preConstructionInstallment;
  if (!Number.isFinite(totalEligibleInterest)) throw new Error("Interest total exceeds numeric range.");
  return {
    principalForSharedLimit: regime === "old" ? eligiblePrincipalPaid : 0,
    preConstructionInstallment,
    totalEligibleInterest,
    housePropertyInterestAdjustment: regime === "old" ? Math.min(totalEligibleInterest, verifiedInterestLimit) : 0,
  };
}
