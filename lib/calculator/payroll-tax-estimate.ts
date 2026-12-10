/** Educational estimate, not statutory payroll withholding.
 * Monthly cash salary excludes employer-only costs. Payroll deductions exclude TDS.
 * Annual tax and tax already withheld must relate to the same tax year.
 */
export type PayrollTaxInput = {
 annualTax: number;
 taxAlreadyWithheld: number;
 remainingPayrollMonths: number;
 monthlyCashSalary: number;
 monthlyNonTaxDeductions: number;
};
export function estimatePayrollTax(input: PayrollTaxInput) {
 const {annualTax,taxAlreadyWithheld,remainingPayrollMonths,monthlyCashSalary,monthlyNonTaxDeductions}=input;
 if (![annualTax,taxAlreadyWithheld,monthlyCashSalary,monthlyNonTaxDeductions].every(v=>Number.isFinite(v)&&v>=0)) throw new Error("Enter finite non-negative payroll amounts.");
 if (!Number.isInteger(remainingPayrollMonths)||remainingPayrollMonths<0||remainingPayrollMonths>12) throw new Error("Remaining payroll months must be between 0 and 12.");
 if(monthlyNonTaxDeductions>monthlyCashSalary) throw new Error("Non-tax deductions exceed cash salary.");
 const remainingTax=Math.max(0,annualTax-taxAlreadyWithheld);
 const excessWithholding=Math.max(0,taxAlreadyWithheld-annualTax);
 const estimatedMonthlyTds=remainingPayrollMonths>0?remainingTax/remainingPayrollMonths:null;
 const monthlyCashBeforeTax=monthlyCashSalary-monthlyNonTaxDeductions;
 const estimatedMonthlyTakeHome=estimatedMonthlyTds===null?null:monthlyCashBeforeTax-estimatedMonthlyTds;
 return {remainingTax,excessWithholding,estimatedMonthlyTds,monthlyCashBeforeTax,estimatedMonthlyTakeHome,withholdingExceedsAvailableCash:estimatedMonthlyTakeHome!==null&&estimatedMonthlyTakeHome<0};
}
