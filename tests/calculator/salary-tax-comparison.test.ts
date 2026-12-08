import { describe, expect, it } from "vitest";
import { calculateAnnualSalary, compareSalaryTaxRegimes, reconcileCompensation } from "../../lib/calculator/salary-tax-comparison";

import { calculateHraExemption } from "../../lib/calculator/hra-exemption";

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

describe("annual salary breakdown", () => {
  const parts = { monthlyBasic: 60_000, monthlyHra: 30_000, monthlyAllowances: 20_000, annualBonus: 120_000 };
  it("annualizes monthly cash salary and adds bonus once", () => {
    expect(calculateAnnualSalary(parts)).toEqual({ monthlyGross: 110_000, annualGross: 1_440_000 });
  });
  it("supports zero salary", () => {
    expect(calculateAnnualSalary({ monthlyBasic: 0, monthlyHra: 0, monthlyAllowances: 0, annualBonus: 0 })).toEqual({ monthlyGross: 0, annualGross: 0 });
  });
  it("accepts the supported annual ceiling", () => {
    expect(calculateAnnualSalary({ monthlyBasic: 400_000, monthlyHra: 0, monthlyAllowances: 0, annualBonus: 200_000 }).annualGross).toBe(5_000_000);
  });
  it.each([-1, NaN, Infinity])("rejects invalid monthly component %s", monthlyHra => {
    expect(() => calculateAnnualSalary({ ...parts, monthlyHra })).toThrow();
  });
  it("rejects negative bonus", () => {
    expect(() => calculateAnnualSalary({ ...parts, annualBonus: -1 })).toThrow();
  });
  it("rejects annual salary above the supported ceiling", () => {
    expect(() => calculateAnnualSalary({ ...parts, annualBonus: 5_000_000 })).toThrow();
  });
  it("feeds the same comparison as direct annual salary entry", () => {
    expect(compareSalaryTaxRegimes({ ...base, annualSalary: calculateAnnualSalary(parts).annualGross })).toEqual(compareSalaryTaxRegimes({ ...base, annualSalary: 1_440_000 }));
  });
});

describe("cash compensation reconciliation", () => {
  const input = { annualGrossCashSalary: 1_440_000, annualEmployerOnlyCosts: 120_000, annualEmployeePayrollDeductions: 72_000 };
  it("separates employer costs from employee cash deductions", () => {
    expect(reconcileCompensation(input)).toEqual({ ...input, annualModeledCtc: 1_560_000, annualCashBeforeIncomeTax: 1_368_000 });
  });
  it("supports zero employer costs and deductions", () => {
    expect(reconcileCompensation({ ...input, annualEmployerOnlyCosts: 0, annualEmployeePayrollDeductions: 0 }).annualCashBeforeIncomeTax).toBe(1_440_000);
  });
  it("allows deductions equal to cash salary", () => {
    expect(reconcileCompensation({ ...input, annualEmployeePayrollDeductions: 1_440_000 }).annualCashBeforeIncomeTax).toBe(0);
  });
  it.each([-1, NaN, Infinity])("rejects invalid employer costs %s", annualEmployerOnlyCosts => {
    expect(() => reconcileCompensation({ ...input, annualEmployerOnlyCosts })).toThrow();
  });
  it("rejects deductions exceeding gross salary", () => {
    expect(() => reconcileCompensation({ ...input, annualEmployeePayrollDeductions: 1_440_001 })).toThrow();
  });
  it("rejects unsupported gross salary", () => {
    expect(() => reconcileCompensation({ ...input, annualGrossCashSalary: 5_000_001 })).toThrow();
  });
});

describe("salary exemption ordering", () => {
  it("applies independent exemptions before standard and other deductions", () => {
    const result = compareSalaryTaxRegimes({ ...base, oldRegimeSalaryExemptions: 240_000, newRegimeSalaryExemptions: 20_000, oldRegimeEligibleReductions: 150_000 });
    expect(result.oldRegime).toMatchObject({ salaryAfterExemptions: 1_260_000, standardDeduction: 50_000, taxableIncome: 1_060_000 });
    expect(result.oldRegime.totalTax).toBeCloseTo(135720);
    expect(result.newRegime.taxableIncome).toBe(1_405_000);
  });
  it("caps standard deduction after exemptions in both regimes", () => {
    const result = compareSalaryTaxRegimes({ ...base, annualSalary: 100_000, oldRegimeSalaryExemptions: 80_000, newRegimeSalaryExemptions: 90_000 });
    expect(result.oldRegime.standardDeduction).toBe(20_000);
    expect(result.newRegime.standardDeduction).toBe(10_000);
    expect(result.oldRegime.taxableIncome).toBe(0);
    expect(result.newRegime.taxableIncome).toBe(0);
  });
  it("handles fully exempt salary", () => {
    const result = compareSalaryTaxRegimes({ ...base, oldRegimeSalaryExemptions: base.annualSalary });
    expect(result.oldRegime).toMatchObject({ standardDeduction: 0, taxableIncome: 0, totalTax: 0 });
  });
  it.each([-1, NaN, Infinity, 1_500_001])("rejects invalid exemptions %s in either regime", amount => {
    expect(() => compareSalaryTaxRegimes({ ...base, oldRegimeSalaryExemptions: amount })).toThrow();
    expect(() => compareSalaryTaxRegimes({ ...base, newRegimeSalaryExemptions: amount })).toThrow();
  });
  it("rejects deductions exceeding salary remaining after exemption and standard deduction", () => {
    expect(() => compareSalaryTaxRegimes({ ...base, oldRegimeSalaryExemptions: 1_400_000, oldRegimeEligibleReductions: 50_001 })).toThrow();
  });
  it("accepts deductions exactly equal to remaining salary", () => {
    expect(compareSalaryTaxRegimes({ ...base, oldRegimeSalaryExemptions: 1_400_000, oldRegimeEligibleReductions: 50_000 }).oldRegime.taxableIncome).toBe(0);
  });
  it("preserves compatibility when exemptions are omitted", () => {
    expect(compareSalaryTaxRegimes(base)).toEqual(compareSalaryTaxRegimes({ ...base, oldRegimeSalaryExemptions: 0, newRegimeSalaryExemptions: 0 }));
  });
  it("passes calculated HRA into the old regime only", () => {
    const periods = [{ eligibleSalary: 720_000, hraReceived: 360_000, rentPaid: 420_000, location: "Hyderabad" as const, eligibleRentedOccupation: true }];
    const result = compareSalaryTaxRegimes({ ...base, oldRegimeSalaryExemptions: calculateHraExemption("old", periods).exemptHra, newRegimeSalaryExemptions: calculateHraExemption("new", periods).exemptHra });
    expect(result.oldRegime.taxableIncome).toBe(1_102_000);
    expect(result.newRegime.taxableIncome).toBe(1_425_000);
  });
});
