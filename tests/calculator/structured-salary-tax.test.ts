import { describe, expect, it } from "vitest";
import { calculateStructuredSalaryTax, type StructuredSalaryInput } from "../../lib/calculator/structured-salary-tax";
const health = { eligibleAnnualPremiums: 0, eligiblePreventiveChecks: 0, eligibleUninsuredSeniorMedicalExpenses: 0, qualifyingSeniorInsurance: false };
const base: StructuredSalaryInput = {
  annualGrossCashSalary: 1500000, ageCategory: "below-60", oldSalaryExemptions: 0, newSalaryExemptions: 0,
  housing: { eligiblePrincipalPaid: 80000, eligibleCurrentYearInterest: 200000, eligiblePreConstructionInterestTotal: 0, preConstructionInstallmentEligible: false, verifiedInterestLimit: 200000 },
  deductions: { savings: { employeeProvidentFund: 100000, publicProvidentFund: 0, eligibleEquitySavings: 0, eligibleLifeInsurance: 0, otherEligiblePayments: 0 }, nps: { eligibleAnnualSalary: 1000000, ownEligibleContribution: 0, eligibleMinorContribution: 0, employerEligibleContribution: 140000, governmentEmployer: false }, familyHealth: health, parentHealth: health, education: { eligibleInterestPaid: 0, repaymentYear: 1, eligibilityConfirmed: false } }
};
describe("provisional salary deduction bridge", () => {
  it("includes employer NPS exactly once before deductions", () => { const r = calculateStructuredSalaryTax(base); expect(r.newRegime.grossTaxableCompensation).toBe(1640000); expect(r.newRegime.structured.taxableIncome).toBe(1425000); });
  it("applies housing interest before shared deductions", () => { const r = calculateStructuredSalaryTax(base).oldRegime; expect(r.grossTotalIncome).toBe(1390000); expect(r.structured.savings.deduction).toBe(150000); expect(r.structured.taxableIncome).toBe(1140000); });
  it("excludes self occupied housing reductions in new regime", () => { const r = calculateStructuredSalaryTax(base).newRegime; expect(r.housingAdjustmentUsed).toBe(0); expect(r.structured.savings.deduction).toBe(0); });
  it("rejects exemptions exceeding cash salary", () => expect(() => calculateStructuredSalaryTax({...base, oldSalaryExemptions: 1500001})).toThrow());
});
