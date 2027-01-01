import { describe, expect, it } from "vitest";
import { calculateHealthTaxDeduction, type EligibleHealthGroup } from "../../lib/calculator/health-tax-deduction";

const zero: EligibleHealthGroup = { eligibleAnnualPremiums: 0, eligiblePreventiveChecks: 0, eligibleUninsuredSeniorMedicalExpenses: 0, qualifyingSeniorInsurance: false };
const ordinary = { ...zero, eligibleAnnualPremiums: 30_000 };
const senior = { ...zero, eligibleAnnualPremiums: 60_000, qualifyingSeniorInsurance: true };

describe("health deduction review model", () => {
  it("uses a qualifying senior family premium independently of the parents", () => {
    const family = { ...senior, eligibleAnnualPremiums: 40_000 };
    expect(calculateHealthTaxDeduction("old", family, ordinary, 200_000).deduction).toBe(65_000);
    expect(calculateHealthTaxDeduction("new", family, ordinary, 200_000).deduction).toBe(0);
  });
  it("caps ordinary groups independently", () => {
    expect(calculateHealthTaxDeduction("old", ordinary, ordinary, 200_000).deduction).toBe(50_000);
  });
  it("caps qualifying senior groups independently", () => {
    expect(calculateHealthTaxDeduction("old", senior, senior, 200_000).deduction).toBe(100_000);
  });
  it("supports mixed ordinary and senior insurance", () => {
    expect(calculateHealthTaxDeduction("old", ordinary, senior, 200_000).deduction).toBe(75_000);
  });
  it("shares the preventive check limit across groups", () => {
    const result = calculateHealthTaxDeduction("old", { ...zero, eligiblePreventiveChecks: 4_000 }, { ...zero, eligiblePreventiveChecks: 4_000 }, 200_000);
    expect(result.preventiveChecksEligible).toBe(5_000);
    expect(result.deduction).toBe(5_000);
  });
  it("does not add preventive checks above exhausted insurance limits", () => {
    expect(calculateHealthTaxDeduction("old", { ...ordinary, eligiblePreventiveChecks: 5_000 }, senior, 200_000).preventiveChecksEligible).toBe(0);
  });
  it("uses remaining parent capacity when family limit is exhausted", () => {
    expect(calculateHealthTaxDeduction("old", { ...ordinary, eligiblePreventiveChecks: 5_000 }, { ...zero, eligiblePreventiveChecks: 5_000 }, 200_000).parentsEligible).toBe(5_000);
  });
  it("caps independently eligible uninsured senior medical expenses", () => {
    expect(calculateHealthTaxDeduction("old", { ...zero, eligibleUninsuredSeniorMedicalExpenses: 60_000 }, zero, 200_000).deduction).toBe(50_000);
  });
  it("caps combined eligible premiums and medical expenses per group", () => {
    expect(calculateHealthTaxDeduction("old", { ...ordinary, eligibleUninsuredSeniorMedicalExpenses: 40_000 }, zero, 200_000).deduction).toBe(50_000);
  });
  it("excludes deductions in the new regime", () => {
    expect(calculateHealthTaxDeduction("new", ordinary, senior, 200_000).deduction).toBe(0);
  });
  it.each([0, 20_000])("caps deduction at remaining income %s", income => {
    expect(calculateHealthTaxDeduction("old", ordinary, senior, income).deduction).toBe(income);
  });
  it("handles zero expenses", () => {
    expect(calculateHealthTaxDeduction("old", zero, zero, 200_000).deduction).toBe(0);
  });
  it.each([-1, NaN, Infinity])("rejects invalid amounts %s", amount => {
    expect(() => calculateHealthTaxDeduction("old", { ...zero, eligibleAnnualPremiums: amount }, zero, 200_000)).toThrow();
    expect(() => calculateHealthTaxDeduction("old", zero, { ...zero, eligiblePreventiveChecks: amount }, 200_000)).toThrow();
    expect(() => calculateHealthTaxDeduction("old", zero, { ...zero, eligibleUninsuredSeniorMedicalExpenses: amount }, 200_000)).toThrow();
    expect(() => calculateHealthTaxDeduction("old", zero, zero, amount)).toThrow();
  });
  it("rejects higher insurance classification without premiums in the current model", () => {
    expect(() => calculateHealthTaxDeduction("old", { ...zero, qualifyingSeniorInsurance: true }, zero, 200_000)).toThrow();
  });
  it("rejects invalid regime", () => {
    expect(() => calculateHealthTaxDeduction("invalid" as "old", zero, zero, 200_000)).toThrow();
  });
});

 describe("mixed parent eligibility regression", () => {
  it("allows separately eligible uninsured senior expenses alongside another parent's insurance", () => {
    const parents = {...zero, eligibleAnnualPremiums: 20_000, eligibleUninsuredSeniorMedicalExpenses: 35_000};
    expect(calculateHealthTaxDeduction("old", zero, parents, 200_000).parentsEligible).toBe(50_000);
    expect(calculateHealthTaxDeduction("new", zero, parents, 200_000).deduction).toBe(0);
  });
});
