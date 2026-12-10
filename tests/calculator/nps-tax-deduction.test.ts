import { describe, expect, it } from "vitest";
import { calculateNpsTaxDeduction, type NpsDeductionInput } from "../../lib/calculator/nps-tax-deduction";

const base: NpsDeductionInput = {
  eligibleAnnualSalary: 1_000_000,
  ownEligibleContribution: 100_000,
  eligibleMinorContribution: 0,
  employerEligibleContribution: 140_000,
  governmentEmployer: false,
  otherSharedLimitDeductions: 100_000,
  remainingGrossTotalIncome: 1_000_000,
};

describe("provisional NPS allocation model (not statutory certification)", () => {
  it("allocates old regime contributions without duplication", () => {
    expect(calculateNpsTaxDeduction("old", base)).toEqual({ employerRate: 0.1, employerDeduction: 100_000, minorDeduction: 0, additionalOwnDeduction: 50_000, sharedOwnDeduction: 50_000, totalDeduction: 200_000 });
  });
  it("excludes personal contributions in the new regime", () => {
    expect(calculateNpsTaxDeduction("new", base)).toEqual({ employerRate: 0.14, employerDeduction: 140_000, minorDeduction: 0, additionalOwnDeduction: 0, sharedOwnDeduction: 0, totalDeduction: 140_000 });
  });
  it("models higher government employer limit", () => {
    expect(calculateNpsTaxDeduction("old", { ...base, governmentEmployer: true }).employerDeduction).toBe(140_000);
  });
  it("does not reuse exhausted shared ceiling", () => {
    expect(calculateNpsTaxDeduction("old", { ...base, otherSharedLimitDeductions: 150_000 }).sharedOwnDeduction).toBe(0);
  });
  it("caps shared own contribution by eligible salary", () => {
    expect(calculateNpsTaxDeduction("old", { ...base, eligibleAnnualSalary: 200_000, otherSharedLimitDeductions: 0 }).sharedOwnDeduction).toBe(20_000);
  });
  it("shares additional allowance between minor and own contributions", () => {
    const result = calculateNpsTaxDeduction("old", { ...base, eligibleMinorContribution: 30_000 });
    expect(result.minorDeduction).toBe(30_000);
    expect(result.additionalOwnDeduction).toBe(20_000);
  });
  it("caps minor allocation at modeled additional allowance", () => {
    const result = calculateNpsTaxDeduction("old", { ...base, eligibleMinorContribution: 60_000 });
    expect(result.minorDeduction).toBe(50_000);
    expect(result.additionalOwnDeduction).toBe(0);
  });
  it("never deducts more own contributions than paid", () => {
    const result = calculateNpsTaxDeduction("old", { ...base, ownEligibleContribution: 12_000 });
    expect(result.additionalOwnDeduction + result.sharedOwnDeduction).toBe(12_000);
  });
  it("caps total deductions by remaining income after other deductions", () => {
    expect(calculateNpsTaxDeduction("old", { ...base, remainingGrossTotalIncome: 120_000 }).totalDeduction).toBe(20_000);
  });
  it("caps new regime deduction by income", () => {
    expect(calculateNpsTaxDeduction("new", { ...base, otherSharedLimitDeductions: 0, remainingGrossTotalIncome: 20_000 }).totalDeduction).toBe(20_000);
  });
  it("handles zero contributions", () => {
    expect(calculateNpsTaxDeduction("old", { ...base, ownEligibleContribution: 0, employerEligibleContribution: 0 }).totalDeduction).toBe(0);
  });
  it.each([-1, NaN, Infinity])("rejects invalid contribution %s", amount => {
    expect(() => calculateNpsTaxDeduction("old", { ...base, ownEligibleContribution: amount })).toThrow();
  });
  it("rejects excessive shared allocation", () => {
    expect(() => calculateNpsTaxDeduction("old", { ...base, otherSharedLimitDeductions: 150_001 })).toThrow();
  });
  it("rejects invalid regime", () => {
    expect(() => calculateNpsTaxDeduction("invalid" as "old", base)).toThrow();
  });
});
