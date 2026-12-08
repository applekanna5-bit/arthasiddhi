/** Tax year 2026–27, Rule 279, Income-tax Rules 2026.
 * Gazette page 1776: https://a2ztaxcorp.net/wp-content/uploads/2026/03/Income-tax-Rules-2026.pdf#page=245
 * Inputs are totals for non-overlapping periods within one tax year.
 * Location classification and eligibility must be established by the caller.
 */
export const hraHigherLimitCities = ["Mumbai", "Kolkata", "Delhi", "Chennai", "Hyderabad", "Pune", "Ahmedabad", "Bengaluru"] as const;
export type HraPeriod = {
  eligibleSalary: number;
  hraReceived: number;
  rentPaid: number;
  location: typeof hraHigherLimitCities[number] | "Other";
  eligibleRentedOccupation: boolean;
};
export function calculateHraExemption(regime: "old" | "new", periods: readonly HraPeriod[]) {
  if (regime !== "old" && regime !== "new") throw new Error("Invalid tax regime.");
  const breakdown = periods.map(period => {
    const { eligibleSalary, hraReceived, rentPaid, location, eligibleRentedOccupation } = period;
    if (![eligibleSalary, hraReceived, rentPaid].every(value => Number.isFinite(value) && value >= 0)) throw new Error("HRA amounts must be finite and non-negative.");
    if (location !== "Other" && !hraHigherLimitCities.some(city => city === location)) throw new Error("Invalid HRA location.");
    if (typeof eligibleRentedOccupation !== "boolean") throw new Error("Confirm rental eligibility.");
    const salaryLimit = eligibleSalary * (location === "Other" ? 0.4 : 0.5);
    const rentLimit = Math.max(0, rentPaid - eligibleSalary * 0.1);
    const exemptHra = regime === "old" && eligibleRentedOccupation ? Math.min(hraReceived, salaryLimit, rentLimit) : 0;
    return { salaryLimit, rentLimit, exemptHra, taxableHra: hraReceived - exemptHra };
  });
  const exemptHra = breakdown.reduce((sum, item) => sum + item.exemptHra, 0);
  const taxableHra = breakdown.reduce((sum, item) => sum + item.taxableHra, 0);
  if (!Number.isFinite(exemptHra + taxableHra)) throw new Error("HRA totals exceed supported numeric range.");
  return { exemptHra, taxableHra, breakdown };
}
