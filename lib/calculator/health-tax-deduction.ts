/** Review-only individual deduction model, Tax Year 2026–27.
 * Section 126(2)–(10), Income-tax Act 2025 as amended in 2026:
 * https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf#page=188
 * Caller verifies eligible persons, approved insurance, payment modes,
 * annual allocation of multi-year premiums and uninsured senior expenses.
 * Higher insurance limit requires qualifying senior citizen insurance.
 */
export type EligibleHealthGroup = {
  eligibleAnnualPremiums: number;
  eligiblePreventiveChecks: number;
  eligibleUninsuredSeniorMedicalExpenses: number;
  qualifyingSeniorInsurance: boolean;
};
export function calculateHealthTaxDeduction(regime: "old" | "new", family: EligibleHealthGroup, parents: EligibleHealthGroup, remainingGrossTotalIncome: number) {
  if (regime !== "old" && regime !== "new") throw new Error("Invalid tax regime.");
  if (!Number.isFinite(remainingGrossTotalIncome) || remainingGrossTotalIncome < 0) throw new Error("Invalid remaining income.");
  function groupAmounts(group: EligibleHealthGroup) {
    const { eligibleAnnualPremiums, eligiblePreventiveChecks, eligibleUninsuredSeniorMedicalExpenses, qualifyingSeniorInsurance } = group;
    if (![eligibleAnnualPremiums, eligiblePreventiveChecks, eligibleUninsuredSeniorMedicalExpenses].every(value => Number.isFinite(value) && value >= 0)) throw new Error("Health expenses must be finite and non-negative.");
    if (typeof qualifyingSeniorInsurance !== "boolean") throw new Error("Confirm senior insurance eligibility.");
    if (qualifyingSeniorInsurance && eligibleAnnualPremiums === 0) throw new Error("Higher insurance limit requires eligible senior insurance premiums.");
    const insuranceLimit = qualifyingSeniorInsurance ? 50_000 : 25_000;
    const premiums = Math.min(eligibleAnnualPremiums, insuranceLimit);
    const medical = Math.min(eligibleUninsuredSeniorMedicalExpenses, 50_000 - premiums);
    const checkCapacity = Math.min(eligiblePreventiveChecks, insuranceLimit - premiums, 50_000 - premiums - medical);
    return { premiums, medical, checkCapacity };
  }
  const f = groupAmounts(family);
  const p = groupAmounts(parents);
  const familyChecks = Math.min(5_000, f.checkCapacity);
  const parentChecks = Math.min(5_000 - familyChecks, p.checkCapacity);
  const familyEligible = f.premiums + f.medical + familyChecks;
  const parentsEligible = p.premiums + p.medical + parentChecks;
  const totalEligible = familyEligible + parentsEligible;
  return { familyEligible, parentsEligible, preventiveChecksEligible: familyChecks + parentChecks, totalEligible, deduction: regime === "old" ? Math.min(totalEligible, remainingGrossTotalIncome) : 0 };
}
