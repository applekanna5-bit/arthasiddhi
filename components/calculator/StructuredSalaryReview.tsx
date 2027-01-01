"use client";
import { useState } from "react";
import { EducationInterestYear } from "./EducationInterestYear";
import { PayrollTaxReview } from "./PayrollTaxReview";
import { calculateStructuredSalaryTax } from "@/lib/calculator/structured-salary-tax";
const fields = [
 ["salary","Annual gross cash salary"],["professionalTax","Annual professional tax actually paid"],["exempt","Eligible old-regime salary exemptions (including HRA)"],["epf","Eligible employee EPF"],["ppf","Eligible PPF"],["elss","Eligible ELSS"],["life","Eligible life insurance"],["principal","Eligible housing principal"],["interest","Eligible self-occupied housing interest"],["npsSalary","Eligible NPS salary base"],["ownNps","Eligible own NPS contribution"],["employerNps","Eligible employer NPS (excluded from cash salary)"],["family","Eligible family health premiums"],["parents","Eligible parent health premiums"],["education","Eligible education loan interest"]
] as const;
type Field = typeof fields[number][0];
const groups: {title:string;description:string;keys:Field[]}[] = [
 {title:"Salary and exemptions",description:"Enter annual cash earnings and eligible salary exemptions. Include HRA only once. Enter professional tax actually paid; include payroll professional tax in non-tax payroll deductions only once when estimating take-home.",keys:["salary","exempt","professionalTax"]},
 {title:"Savings and investments",description:"Enter eligible annual amounts only. Check that the provident fund or ELSS qualifies, apply policy-specific premium limits, and include only qualifying housing principal. These payments share a ₹1,50,000 limit with eligible shared-limit NPS contributions under the old regime.",keys:["epf","ppf","elss","life","principal"]},
 {title:"Home loan interest",description:"Only eligible interest on a self-occupied home. Principal belongs in savings above.",keys:["interest"]},
 {title:"National Pension System (NPS)",description:"Use the eligible salary base, not total CTC. Keep employee and employer contributions separate.",keys:["npsSalary","ownNps","employerNps"]},
 {title:"Health insurance and education",description:"Enter eligible health insurance premiums paid by non-cash methods. For multi-year policies, enter only this year’s share. For education loans, enter only eligible interest paid this year.",keys:["family","parents","education"]}
];
const initial = Object.fromEntries(fields.map(([key]) => [key, key === "salary" ? "1500000" : "0"])) as Record<Field,string>;
const money = (n:number) => n.toLocaleString("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:2});
export function StructuredSalaryReview() {
 const [values,setValues] = useState(initial);
 const [confirmed,setConfirmed] = useState(false);
 const [seniorFamily,setSeniorFamily] = useState(false);
 const [seniorParents,setSeniorParents] = useState(false);
 const [government,setGovernment] = useState(false);
 const [limit,setLimit] = useState<30000|200000>(30000);
 const [year,setYear] = useState("");
 const hasEducationInterest = Number(values.education) > 0;
 const needsYear = hasEducationInterest && !year;
 let result: ReturnType<typeof calculateStructuredSalaryTax> | undefined;
 let error = "";
 if (confirmed && !needsYear) try {
  if (Object.values(values).some(v => v.trim()==="" || !Number.isFinite(Number(v)) || Number(v)<0)) throw new Error("Enter valid non-negative amounts.");
  const n=(key:Field)=>Number(values[key]);
  const health=(premium:number,senior:boolean)=>({eligibleAnnualPremiums:premium,eligiblePreventiveChecks:0,eligibleUninsuredSeniorMedicalExpenses:0,qualifyingSeniorInsurance:senior});
  result=calculateStructuredSalaryTax({annualGrossCashSalary:n("salary"),ageCategory:"below-60",oldSalaryExemptions:n("exempt"),annualProfessionalTaxPaid:n("professionalTax"),newSalaryExemptions:0,housing:{eligiblePrincipalPaid:n("principal"),eligibleCurrentYearInterest:n("interest"),eligiblePreConstructionInterestTotal:0,preConstructionInstallmentEligible:false,verifiedInterestLimit:limit},deductions:{savings:{employeeProvidentFund:n("epf"),publicProvidentFund:n("ppf"),eligibleEquitySavings:n("elss"),eligibleLifeInsurance:n("life"),otherEligiblePayments:0},nps:{eligibleAnnualSalary:n("npsSalary"),ownEligibleContribution:n("ownNps"),eligibleMinorContribution:0,employerEligibleContribution:n("employerNps"),governmentEmployer:government},familyHealth:health(n("family"),seniorFamily && n("family")>0),parentHealth:health(n("parents"),seniorParents && n("parents")>0),education:{eligibleInterestPaid:n("education"),repaymentYear:hasEducationInterest ? Number(year) : 1,eligibilityConfirmed:true}}});
 } catch(e) {error=e instanceof Error?e.message:"Unable to calculate.";}
 return <section className="mt-8 min-w-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 space-y-5">
 <h2 className="text-xl font-semibold">Detailed salary tax and deductions</h2>
 <p className="text-sm">Educational estimate for Tax Year 2026–27, for resident salaried individuals below 60. Not a filing computation; confirm eligibility and actual withholding independently. Enter annual eligible amounts only. No duplicate claims. Advanced health expenses, minor NPS, pre-construction interest and other income are excluded from this interface.</p>
 {groups.map(group=><details key={group.title} open={group.title==="Salary and exemptions" ? true : undefined} className="min-w-0 space-y-3 rounded-xl border border-slate-200 p-4">
 <summary className="cursor-pointer font-semibold">{group.title}</summary>
 <p className="text-sm">{group.description}</p>
 <div className="grid gap-4 sm:grid-cols-2">{fields.filter(([key])=>group.keys.includes(key)).map(([key,label])=><label key={key} className="block text-sm">{label} (₹)<input className="mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base" type="number" min="0" step="any" value={values[key]} onChange={e=>{if (key === "education" && Number(e.target.value) <= 0) setYear("");if (Number(e.target.value) <= 0) {
   if (key === "family") setSeniorFamily(false);
   if (key === "parents") setSeniorParents(false);
  }
  setValues({...values,[key]:e.target.value});setConfirmed(false);}} /></label>)}</div>
 </details>)}
 {hasEducationInterest && <EducationInterestYear year={year} onChange={value=>{setYear(value);setConfirmed(false);}} />}
 <label className="block text-sm">Verified housing interest ceiling<select className="mt-2 block w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-3 text-base" value={limit} onChange={e=>{setLimit(e.target.value==="200000"?200000:30000);setConfirmed(false);}}><option value="30000">30,000</option><option value="200000">2,00,000</option></select></label>
 {Number(values.family)>0 && <label className="block"><input type="checkbox" checked={seniorFamily} onChange={e=>{setSeniorFamily(e.target.checked);setConfirmed(false);}} /> Family premium covers a qualifying senior citizen, such as a resident spouse aged 60 or older. Count parents separately.</label>}
 <label className="block"><input type="checkbox" checked={seniorParents} onChange={e=>{setSeniorParents(e.target.checked);setConfirmed(false);}} /> Qualifying senior parent insurance</label>
 <label className="block"><input type="checkbox" checked={government} onChange={e=>{setGovernment(e.target.checked);setConfirmed(false);}} /> Central or state government employer</label>
 <label className="block"><input type="checkbox" disabled={needsYear} checked={confirmed} onChange={e=>setConfirmed(e.target.checked)} /> I confirm these inputs are independently eligibility-checked and contain no duplicate claims.</label>
 {error && <p role="alert">{error}</p>}
 {result && <div className="grid gap-4 sm:grid-cols-2">{([["Old regime",result.oldRegime],["New regime",result.newRegime]] as const).map(([label,r])=><div key={label} className="min-w-0 break-words rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2"><h3 className="font-semibold">{label}</h3><p>Gross taxable compensation: {money(r.grossTaxableCompensation)}</p><p>Standard deduction: {money(r.standardDeduction)}</p><p>Professional tax deduction: {money(r.professionalTaxDeduction)}</p><p>Housing interest adjustment: {money(r.housingAdjustmentUsed)}</p><p>Gross total income: {money(r.grossTotalIncome)}</p><p>Structured deductions: {money(r.structured.totalDeduction)}</p><p>Taxable income: {money(r.structured.taxableIncome)}</p><p className="font-semibold">Estimated annual tax: {money(r.tax.totalTax)}</p></div>)}</div>}
 <div role="status" aria-atomic="true">
 {result && <p className="rounded-lg border p-3 font-medium">{result.annualTaxDifference===0?"Both regimes have the same estimated annual tax.":`${result.oldRegime.tax.totalTax<result.newRegime.tax.totalTax?"Old":"New"} regime has lower estimated annual tax by ${money(result.annualTaxDifference)}.`}</p>}
 </div>
 {result && <PayrollTaxReview oldTax={result.oldRegime.tax.totalTax} newTax={result.newRegime.tax.totalTax} annualCashSalary={Number(values.salary)} />}
 </section>;
}
