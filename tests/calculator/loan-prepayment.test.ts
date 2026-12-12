import { describe, expect, it } from "vitest";
import { calculateLoanPrepayment } from "../../lib/calculator/loan-prepayment";
import { calculateLoanDetails } from "../../lib/engine/loan";

const loan = { principal: 5000000, annualInterestRate: 8.5, tenureMonths: 240 };
const none = { oneTimeAmount: 0, oneTimeMonth: 1, monthlyExtra: 0 };

describe("loan prepayment analysis", () => {
  it("reproduces the baseline with no extra payments", () => {
    const original = calculateLoanDetails(loan);
    const result = calculateLoanPrepayment(loan, none);
    expect(result.revisedMonths).toBe(240);
    expect(result.revisedInterest).toBeCloseTo(original.totalInterest, 5);
    expect(result.revisedTotalPayment).toBeCloseTo(original.totalPayment, 5);
    expect(result.totalExtra).toBe(0);
  });
  it("reduces interest and duration with recurring extra payments", () => {
    const result = calculateLoanPrepayment(loan, {...none, monthlyExtra: 5000});
    expect(result.monthsSaved).toBeGreaterThan(0);
    expect(result.interestSaved).toBeGreaterThan(0);
    expect(result.schedule.at(-1)?.remainingBalance).toBe(0);
    expect(result.schedule.reduce((sum,row) => sum + row.regularPayment + row.extraPayment,0)).toBeCloseTo(result.revisedTotalPayment,5);
  });
  it("applies one-time extra principal in the selected month", () => {
    const result = calculateLoanPrepayment(loan, {...none, oneTimeAmount: 100000, oneTimeMonth: 12});
    expect(result.schedule[10].extraPayment).toBe(0);
    expect(result.schedule[11].extraPayment).toBe(100000);
    expect(result.schedule[12].extraPayment).toBe(0);
    expect(result.interestSaved).toBeGreaterThan(0);
  });
  it("caps an oversized prepayment at outstanding principal", () => {
    const result = calculateLoanPrepayment(loan, {...none, oneTimeAmount: 10000000});
    expect(result.revisedMonths).toBe(1);
    expect(result.totalExtra).toBeLessThan(loan.principal);
    expect(result.schedule[0].remainingBalance).toBe(0);
  });
  it("handles zero interest and a partial final payment", () => {
    const result = calculateLoanPrepayment({principal: 12000, annualInterestRate: 0, tenureMonths: 12}, {...none, monthlyExtra: 800});
    expect(result.revisedMonths).toBe(7);
    expect(result.revisedInterest).toBe(0);
    expect(result.revisedTotalPayment).toBe(12000);
    expect(result.schedule.at(-1)?.extraPayment).toBe(200);
  });
  it("does not count a late lump sum after early payoff", () => {
    const result = calculateLoanPrepayment(loan, {oneTimeAmount: 100000, oneTimeMonth: 240, monthlyExtra: 10000000});
    expect(result.revisedMonths).toBe(1);
    expect(result.totalExtra).toBe(result.schedule[0].extraPayment);
  });
  it("recasts the EMI after a one-time payment without extending the term", () => {
    const result = calculateLoanPrepayment(loan, {...none, oneTimeAmount: 100000, oneTimeMonth: 12, mode: "reduce-emi"});
    expect(result.revisedMonths).toBe(240);
    expect(result.revisedEmi).toBeLessThan(result.originalEmi);
    expect(result.schedule[11].regularPayment).toBeCloseTo(result.originalEmi, 5);
    expect(result.schedule[12].regularPayment).toBeCloseTo(result.revisedEmi, 5);
    expect(result.interestSaved).toBeGreaterThan(0);
    expect(result.schedule.reduce((sum,row) => sum + row.regularPayment + row.extraPayment,0)).toBeCloseTo(result.revisedTotalPayment,5);
  });
  it("recasts zero-interest loans exactly", () => {
    const result = calculateLoanPrepayment({principal: 12000, annualInterestRate: 0, tenureMonths: 12}, {...none, oneTimeAmount: 3000, oneTimeMonth: 2, mode: "reduce-emi"});
    expect(result.revisedEmi).toBe(700);
    expect(result.revisedMonths).toBe(12);
    expect(result.revisedTotalPayment).toBe(12000);
  });
  it("reports no remaining EMI when the loan is fully prepaid", () => {
    const result = calculateLoanPrepayment(loan, {...none, oneTimeAmount: 10000000, mode: "reduce-emi"});
    expect(result.revisedEmi).toBe(0);
    expect(result.revisedMonths).toBe(1);
  });
  it("rejects recurring prepayments in the one-time recast model", () => {
    expect(() => calculateLoanPrepayment(loan, {...none, monthlyExtra: 5000, mode: "reduce-emi"})).toThrow();
  });
  it.each([{monthlyExtra: -1},{monthlyExtra: Infinity},{oneTimeMonth: 0},{oneTimeMonth: 241},{oneTimeMonth: 1.5},{oneTimeAmount: -1}])("rejects invalid prepayment %o", patch => {
    expect(() => calculateLoanPrepayment(loan,{...none,...patch})).toThrow();
  });
});
