import { describe, expect, it } from "vitest";
import { compareSalaryTaxRegimes } from "../../lib/calculator/salary-tax-comparison";

const base = { annualSalary: 1_500_000, ageCategory: "below-60" as const, oldRegimeEligibleReductions: 0, newRegimeEligibleReductions: 0 };

describe("salary tax comparison", () => {
  it("applies different standard deductions and taxable incomes", () => {
    const result = compareSalaryTaxRegimes(base);
    expect(result.oldRegime.taxableIncome).toBe(1_450_000);
    expect(result.newRegime.taxableIncome).toBe(1_425_000);
    expect(result.oldRegime.totalTax).toBeCloseTo(257400);
    expect(result.newRegime.totalTax).toBeCloseTo(97500);
    expect(result.annualTaxDifference).toBeCloseTo(159900);
  });
  it("applies independent eligible reductions", () => {
    const result = compareSalaryTaxRegimes({ ...base, oldRegimeEligibleReductions: 150_000, newRegimeEligibleReductions: 50_000 });
    expect(result.oldRegime.taxableIncome).toBe(1_300_000);
    expect(result.newRegime.taxableIncome).toBe(1_375_000);
  });
  it("preserves the new regime rebate threshold", () => {
    expect(compareSalaryTaxRegimes({ ...base, annualSalary: 1_275_000 }).newRegime.totalTax).toBe(0);
  });
  it("caps standard deduction at available salary", () => {
    const result = compareSalaryTaxRegimes({ ...base, annualSalary: 20_000 });
    expect(result.oldRegime.standardDeduction).toBe(20_000);
    expect(result.newRegime.taxableIncome).toBe(0);
  });
  it.each([-1, NaN, Infinity, 5_000_001])("rejects invalid salary %s", annualSalary => {
    expect(() => compareSalaryTaxRegimes({ ...base, annualSalary })).toThrow();
  });
  it.each([-1, NaN, Infinity, 1_500_000])("rejects invalid reductions %s", oldRegimeEligibleReductions => {
    expect(() => compareSalaryTaxRegimes({ ...base, oldRegimeEligibleReductions })).toThrow();
  });
});
