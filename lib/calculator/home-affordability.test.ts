import { describe, expect, it } from "vitest";
import { calculateHomeAffordability } from "./home-affordability";
import { calculateLoanDetails } from "../engine/loan";

const input = { monthlyIncome: 100000, existingEmis: 15000, livingExpenses: 35000, downPayment: 1000000, annualInterestRate: 8.5, tenureYears: 20, maxDebtRatio: 40 };

describe("home affordability", () => {
  it("uses the debt limit and reconciles with the forward loan calculation", () => {
    const result = calculateHomeAffordability(input);
    expect(result.affordableEmi).toBe(25000);
    expect(result.remainingIncome).toBe(25000);
    expect(result.propertyBudget).toBe(result.loanAmount + input.downPayment);
    expect(calculateLoanDetails({principal: result.loanAmount, annualInterestRate: input.annualInterestRate, tenureMonths: 240}).monthlyEmi).toBeCloseTo(25000, 5);
  });
  it("uses the tighter household cash flow limit", () => {
    expect(calculateHomeAffordability({...input, livingExpenses: 75000}).affordableEmi).toBe(10000);
  });
  it("handles zero interest", () => {
    expect(calculateHomeAffordability({...input, annualInterestRate: 0}).loanAmount).toBe(6000000);
  });
  it("reports existing shortfalls without a negative new loan", () => {
    const result = calculateHomeAffordability({...input, existingEmis: 110000});
    expect(result.loanAmount).toBe(0);
    expect(result.remainingIncome).toBe(-45000);
  });
  it.each([{monthlyIncome: 0}, {annualInterestRate: -1}, {annualInterestRate: Infinity}, {tenureYears: 0}, {tenureYears: 50.5}, {maxDebtRatio: 101}, {downPayment: -1}])("rejects invalid input %o", patch => {
    expect(() => calculateHomeAffordability({...input, ...patch})).toThrow();
  });
});
