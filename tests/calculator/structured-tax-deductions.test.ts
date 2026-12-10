import { describe, expect, it } from "vitest";
import { calculateStructuredDeductions, type StructuredDeductionInput } from "../../lib/calculator/structured-tax-deductions";
const health = { eligibleAnnualPremiums: 25000, eligiblePreventiveChecks: 0, eligibleUninsuredSeniorMedicalExpenses: 0, qualifyingSeniorInsurance: false };
const base: StructuredDeductionInput = { grossTotalIncome: 1000000, savings: { employeeProvidentFund: 100000, publicProvidentFund: 0, eligibleEquitySavings: 0, eligibleLifeInsurance: 0, otherEligiblePayments: 0 }, nps: { eligibleAnnualSalary: 1000000, ownEligibleContribution: 100000, eligibleMinorContribution: 0, employerEligibleContribution: 140000, governmentEmployer: false }, familyHealth: health, parentHealth: health, education: { eligibleInterestPaid: 20000, repaymentYear: 1, eligibilityConfirmed: true } };
describe("provisional structured deduction ledger", () => {
  it("shares savings ceiling with own NPS", () => { const r = calculateStructuredDeductions("old", base); expect(r.savings.deduction + r.nps.sharedOwnDeduction).toBe(150000); expect(r.totalDeduction).toBe(370000); expect(r.taxableIncome).toBe(630000); });
  it("allows only modeled employer NPS in new regime", () => expect(calculateStructuredDeductions("new", base).totalDeduction).toBe(140000));
  it.each([0, 50000, 120000, 320000])("never exceeds income %s", grossTotalIncome => { const r = calculateStructuredDeductions("old", {...base, grossTotalIncome}); expect(r.totalDeduction).toBe(grossTotalIncome); expect(r.taxableIncome).toBe(0); });
  it("rejects negative income", () => expect(() => calculateStructuredDeductions("old", {...base, grossTotalIncome: -1})).toThrow());
});
