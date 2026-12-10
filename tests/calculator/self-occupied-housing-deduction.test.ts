import { describe, expect, it } from "vitest";
import { calculateSelfOccupiedHousingDeduction, type SelfOccupiedHousingInput } from "../../lib/calculator/self-occupied-housing-deduction";
const base: SelfOccupiedHousingInput = { eligiblePrincipalPaid: 120000, eligibleCurrentYearInterest: 240000, eligiblePreConstructionInterestTotal: 150000, preConstructionInstallmentEligible: true, verifiedInterestLimit: 200000 };
describe("provisional housing model", () => {
  it("keeps principal separate from capped interest", () => {
    expect(calculateSelfOccupiedHousingDeduction("old", base)).toEqual({ principalForSharedLimit: 120000, preConstructionInstallment: 30000, totalEligibleInterest: 270000, housePropertyInterestAdjustment: 200000 });
  });
  it("supports restricted ceiling", () => expect(calculateSelfOccupiedHousingDeduction("old", {...base, verifiedInterestLimit: 30000}).housePropertyInterestAdjustment).toBe(30000));
  it("excludes ineligible installments", () => expect(calculateSelfOccupiedHousingDeduction("old", {...base, preConstructionInstallmentEligible: false}).preConstructionInstallment).toBe(0));
  it("excludes both reductions in new regime", () => {
    const result = calculateSelfOccupiedHousingDeduction("new", base);
    expect(result.principalForSharedLimit).toBe(0);
    expect(result.housePropertyInterestAdjustment).toBe(0);
  });
  it("preserves interest below ceiling", () => expect(calculateSelfOccupiedHousingDeduction("old", {...base, eligibleCurrentYearInterest: 10000}).housePropertyInterestAdjustment).toBe(40000));
  it.each([-1, NaN, Infinity])("rejects invalid amounts %s", amount => expect(() => calculateSelfOccupiedHousingDeduction("old", {...base, eligiblePrincipalPaid: amount})).toThrow());
});
