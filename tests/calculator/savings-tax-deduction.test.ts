import { describe, expect, it } from "vitest";
import { calculateSavingsTaxDeduction } from "../../lib/calculator/savings-tax-deduction";

const payments = { employeeProvidentFund: 72_000, publicProvidentFund: 50_000, eligibleEquitySavings: 36_000, eligibleLifeInsurance: 24_000, otherEligiblePayments: 0 };
const zero = { employeeProvidentFund: 0, publicProvidentFund: 0, eligibleEquitySavings: 0, eligibleLifeInsurance: 0, otherEligiblePayments: 0 };

describe("shared savings deduction review engine", () => {
  it("aggregates payments before applying the shared ceiling", () => {
    expect(calculateSavingsTaxDeduction("old", payments, 1_000_000)).toEqual({ totalEligiblePayments: 182_000, deduction: 150_000, unclaimedPayments: 32_000 });
  });
  it.each([0, 75_000, 150_000, 150_001])("handles eligible payments of %s", amount => {
    expect(calculateSavingsTaxDeduction("old", { ...zero, otherEligiblePayments: amount }, 1_000_000).deduction).toBe(Math.min(amount, 150_000));
  });
  it.each([0, 50_000, 150_000])("caps deduction at remaining income of %s", income => {
    expect(calculateSavingsTaxDeduction("old", payments, income).deduction).toBe(income);
  });
  it("allows no deduction in the new regime", () => {
    expect(calculateSavingsTaxDeduction("new", payments, 1_000_000)).toEqual({ totalEligiblePayments: 182_000, deduction: 0, unclaimedPayments: 182_000 });
  });
  it.each([-1, NaN, Infinity])("rejects invalid payment or income %s", amount => {
    expect(() => calculateSavingsTaxDeduction("old", { ...payments, employeeProvidentFund: amount }, 1_000_000)).toThrow();
    expect(() => calculateSavingsTaxDeduction("old", payments, amount)).toThrow();
  });
  it("rejects numeric overflow", () => {
    expect(() => calculateSavingsTaxDeduction("old", { ...zero, employeeProvidentFund: Number.MAX_VALUE, publicProvidentFund: Number.MAX_VALUE }, 1_000_000)).toThrow();
  });
  it("rejects invalid regime", () => {
    expect(() => calculateSavingsTaxDeduction("invalid" as "old", payments, 1_000_000)).toThrow();
  });
});
