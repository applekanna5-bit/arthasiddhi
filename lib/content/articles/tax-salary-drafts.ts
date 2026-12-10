import type { Article } from "../types";
export const salaryTaxDrafts = [
 {
 slug: "old-vs-new-tax-regime-salary",
 title: "Old vs new tax regime for salaried employees",
 description: "Compare taxable salary and eligible deductions before comparing annual tax.",
 sections: [
 {heading:"Start with the same salary", paragraphs:["Use the same annual gross cash salary in both calculations. Include taxable cash bonuses, but do not confuse total CTC with cash earnings. Taxable non-cash benefits are outside the salary comparison model. The taxable amount may differ between regimes."]},
 {heading:"Compare deductions before comparing tax", paragraphs:["Separate salary exemptions, standard deduction and eligible investment deductions. Enter actual eligible amounts, not the maximum possible deduction. Employer NPS contributions need separate treatment from personal contributions."]},
 {heading:"A practical comparison", paragraphs:["For annual gross salary of ₹15 lakh, assume eligible reductions of ₹50,000 in one scenario and ₹75,000 in the other purely to illustrate the arithmetic. Taxable amounts would be ₹14.5 lakh and ₹14.25 lakh. Use the salary comparison mode of the income tax calculator with eligible inputs for the applicable period."]},
 {heading:"What the comparison cannot tell you", paragraphs:["A lower tax estimate does not automatically justify an investment. Consider liquidity, risk, existing commitments and product costs. Special-rate income and surcharge require separate consideration. The educational calculator uses unrounded estimates, not final filing amounts."]}
 ],
 relatedArticles:["gross-income-vs-taxable-income","new-tax-regime-slab-calculation"]
 },
 {
 slug:"salary-income-tax-deductions",
 title:"Income tax deductions for salaried employees",
 description:"Understand salary exemptions, savings, insurance and eligible loan deductions.",
 sections:[
 {heading:"Salary exemptions and deductions are different",paragraphs:["An eligible salary exemption reduces the taxable portion of salary. Professional tax actually paid and standard deduction are separate salary deductions where applicable. Do not enter the same amount twice."]},
 {heading:"Savings and retirement contributions",paragraphs:["Employee EPF, PPF, eligible ELSS, qualifying insurance premiums and eligible housing principal may share an aggregate savings deduction ceiling. Check the current aggregate ceiling and individual payment eligibility before claiming. Personal and employer NPS contributions have distinct rules."]},
 {heading:"Check eligibility before claiming",paragraphs:["Check policy eligibility, insured-person conditions and any restrictions on early termination or property transfers. Keep payment records and check the applicable conditions before claiming."]},
 {heading:"Insurance and loans",paragraphs:["Separate family and parent health insurance payments. Age, coverage and payment conditions matter. Separate home loan principal from interest and education loan principal from eligible interest. A lender statement is useful but does not by itself establish eligibility."]},
 {heading:"Worked example",paragraphs:["Assume eligible payments total ₹1.8 lakh and the applicable combined ceiling is ₹1.5 lakh, purely as an illustration. The modeled deduction cannot exceed ₹1.5 lakh before other restrictions. Confirm the actual ceiling and regime eligibility."]}
 ],
 relatedArticles:["gross-income-vs-taxable-income"]
 },
 {
 slug:"investment-proof-submission",
 title:"Investment proof submission for salaried employees",
 description:"Prepare payroll declarations and evidence without confusing employer deadlines with tax deadlines.",
 sections:[
 {heading:"Declaration versus proof",paragraphs:["A declaration estimates what you expect to claim. Proof supports actual eligible payments and exemptions. Check your employer's submission calendar and applicable tax-year requirements separately."]},
 {heading:"Prepare your records",paragraphs:["Collect rent receipts and relevant landlord particulars, investment statements, insurance receipts, NPS records and lender certificates as applicable. Separate employee and employer contributions. Use the current official employee claim form and employer instructions. Check which landlord and lender particulars and payment records are required."]},
 {heading:"Reconcile before submitting",paragraphs:["If you declared ₹60,000 but can substantiate only ₹40,000, use the verified eligible amount in your estimate. Your employer may revise withholding. Do not upload personal tax documents to ArthaSiddhi."]},
 {heading:"After submission",paragraphs:["Check the next payslip and ask payroll about discrepancies. Employer withholding is an estimate of tax, not a final filing determination."]}
 ],
 relatedArticles:["income-tax-calculator-vs-payroll-tds"]
 },
 {
 slug:"understanding-take-home-salary",
 title:"Understanding your take-home salary and TDS",
 description:"Reconcile cash salary, employee deductions and estimated monthly withholding.",
 sections:[
 {heading:"CTC is not take-home salary",paragraphs:["Employer-only costs and non-cash benefits may be part of CTC. Start with actual cash earnings, then subtract employee payroll deductions and tax withholding. Do not subtract employer-only costs from cash salary again."]},
 {heading:"Estimate remaining withholding",paragraphs:["Subtract tax already withheld from estimated annual tax, flooring the remaining amount at zero. Divide by remaining payroll months for a simple estimate. Actual employer withholding can vary."]},
 {heading:"Worked example",paragraphs:["If annual estimated tax is ₹1,20,000, tax already withheld is ₹60,000 and four payroll months remain, estimated monthly TDS is ₹15,000. If annual tax rises to ₹1,40,000, estimated monthly TDS becomes ₹20,000. With unchanged other deductions, monthly take-home falls ₹5,000."]},
 {heading:"Avoid double counting",paragraphs:["Professional tax may affect taxable salary under the applicable regime and also reduce cash pay. Include it once in non-tax payroll deductions. Excess withholding does not guarantee a refund."]}
 ],
 relatedArticles:["income-tax-calculator-vs-payroll-tds","gross-income-vs-taxable-income"]
 }
] as const;


// Practical educational guides; statutory thresholds are illustrative, not eligibility determinations.
export const salaryTaxArticles: readonly Article[] = salaryTaxDrafts.map(draft => ({
  ...draft,
  category: "tax",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-10",
  readingTime: "4 min read",
  maintenance: { kind: "evergreen" },
  primaryCalculator: "income-tax",
  calculatorGuideRole: "supporting",
  relatedCalculators: [],
  relatedArticles: [...new Set([...draft.relatedArticles, ...salaryTaxDrafts.filter(other => other.slug !== draft.slug).map(other => other.slug)])],
  sections: draft.sections.map((section, index) => ({ ...section, id: `section-${index + 1}` })),
  references: [{ title: "Income Tax Department — official guidance and legislation", publisher: "Income Tax Department", url: "https://www.incometax.gov.in/", sourceType: "official" }],
}));
