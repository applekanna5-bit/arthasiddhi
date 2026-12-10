import {describe,it,expect} from "vitest";
import {estimatePayrollTax as calc} from "../../lib/calculator/payroll-tax-estimate";
const base={annualTax:120000,taxAlreadyWithheld:60000,remainingPayrollMonths:4,monthlyCashSalary:120000,monthlyNonTaxDeductions:10000};
describe("educational payroll estimate",()=>{
 it("spreads outstanding tax over remaining payroll",()=>expect(calc(base)).toEqual({remainingTax:60000,excessWithholding:0,estimatedMonthlyTds:15000,monthlyCashBeforeTax:110000,estimatedMonthlyTakeHome:95000,withholdingExceedsAvailableCash:false}));
 it("reports excess withholding without assuming a refund",()=>{const r=calc({...base,taxAlreadyWithheld:130000});expect(r.excessWithholding).toBe(10000);expect(r.estimatedMonthlyTds).toBe(0);});
 it("reports outstanding tax without inventing payroll when no months remain",()=>{const r=calc({...base,remainingPayrollMonths:0});expect(r.remainingTax).toBe(60000);expect(r.estimatedMonthlyTakeHome).toBeNull();});
 it("flags insufficient cash rather than hiding a shortfall",()=>expect(calc({...base,monthlyCashSalary:20000}).withholdingExceedsAvailableCash).toBe(true));
 it("handles zero tax",()=>expect(calc({...base,annualTax:0,taxAlreadyWithheld:0}).estimatedMonthlyTakeHome).toBe(110000));
 it.each([-1,13,1.5])("rejects invalid months %s",months=>expect(()=>calc({...base,remainingPayrollMonths:months})).toThrow());
 it.each([-1,NaN,Infinity])("rejects invalid tax %s",annualTax=>expect(()=>calc({...base,annualTax})).toThrow());
 it("rejects non-tax deductions above salary",()=>expect(()=>calc({...base,monthlyNonTaxDeductions:120001})).toThrow());
});
