// Unpublished content: do not register until statutory review and release approval.
export const salaryTaxDrafts = [
 {
 slug: "old-vs-new-tax-regime-salary",
 title: "Old vs new tax regime for salaried employees",
 description: "Compare taxable salary and eligible deductions before comparing annual tax.",
 sections: [
 {heading:"Start with the same salary", paragraphs:["Use the same annual gross cash salary in both calculations. Include taxable bonuses and relevant employer benefits, but do not confuse total CTC with cash earnings. The taxable amount may differ between regimes."]},
 {heading:"Compare deductions before comparing tax", paragraphs:["Separate salary exemptions, standard deduction and eligible investment deductions. Enter actual eligible amounts, not the maximum possible deduction. Employer NPS contributions need separate treatment from personal contributions."]},
 {heading:"A practical comparison", paragraphs:["For annual gross salary of ₹15 lakh, assuming only standard deductions of ₹50,000 and ₹75,000 respectively, modeled taxable income is ₹14.5 lakh under the old regime and ₹14.25 lakh under the new regime. The existing income tax calculator can estimate ordinary slab-rate tax on these amounts. Confirm the applicable tax-year rules before relying on the result."]},
 {heading:"What the comparison cannot tell you", paragraphs:["A lower tax estimate does not automatically justify an investment. Consider liquidity, risk, existing commitments and product costs. Special-rate income and surcharge require separate consideration. Section 516 of the Income-tax Act, 2025 requires total income and amounts payable or refundable to be rounded to the nearest ₹10 after discarding paise. For example, ₹12,00,004.99 rounds to ₹12,00,000, whereas ₹12,00,005 rounds to ₹12,00,010. The educational calculator uses unrounded estimates, not final filing amounts."]}
 ],
 relatedArticles:["gross-income-vs-taxable-income","new-tax-regime-slab-calculation"]
 },
 {
 slug:"salary-income-tax-deductions",
 title:"Income tax deductions for salaried employees",
 description:"Understand salary exemptions, savings, insurance and eligible loan deductions.",
 sections:[
 {heading:"Salary exemptions and deductions are different",paragraphs:["HRA exemption reduces eligible salary income. Professional tax actually paid and standard deduction are separate salary deductions where applicable. Do not enter the same amount twice."]},
 {heading:"Savings and retirement contributions",paragraphs:["Employee EPF, PPF, eligible ELSS, qualifying insurance premiums and eligible housing principal may share an aggregate savings deduction ceiling. For Tax Year 2026–27, section 123 and Schedule XV retain the combined ₹1.5 lakh ceiling formerly associated with section 80C. Check individual payment eligibility. Personal and employer NPS contributions have distinct rules."]},
 {heading:"Check eligibility before claiming",paragraphs:["Life insurance premiums must meet the policy and insured-person conditions in Schedule XV. Certain early policy terminations and transfers of qualifying residential property within five years from the end of the possession tax year can reverse earlier deductions. Keep payment records and check the applicable conditions before claiming."]},
 {heading:"Official reading",paragraphs:["Income Tax Department: Income-tax Act, 2025, section 123 and Schedule XV, paragraphs 1–4. Read the amended Act using the official references below."]},
 {heading:"Insurance and loans",paragraphs:["Separate family and parent health insurance payments. Age, coverage and payment conditions matter. Separate home loan principal from interest and education loan principal from eligible interest. A lender statement is useful but does not by itself establish eligibility."]},
 {heading:"Worked example",paragraphs:["If eligible payments sharing a ₹1.5 lakh ceiling total ₹1.8 lakh, the modeled deduction is at most ₹1.5 lakh before other restrictions. Section 122(2) also limits aggregate Chapter VIII deductions to gross total income. The remaining ₹30,000 cannot be claimed again under the same ceiling. Confirm the current statutory limit and regime eligibility."]}
 ],
 relatedArticles:["gross-income-vs-taxable-income"]
 },
 {
 slug:"investment-proof-submission",
 title:"Investment proof submission for salaried employees",
 description:"Prepare payroll declarations and evidence without confusing employer deadlines with tax deadlines.",
 sections:[
 {heading:"Declaration versus proof",paragraphs:["A declaration estimates what you expect to claim. Proof supports actual eligible payments and exemptions. Check your employer's submission calendar and applicable tax-year requirements separately."]},
 {heading:"Prepare your records",paragraphs:["Collect rent receipts and relevant landlord particulars, investment statements, insurance receipts, NPS records and lender certificates as applicable. Separate employee and employer contributions. For Tax Year 2026–27, Rule 205 specifies Form 124 for employee claims used in salary withholding under section 392(5)(b). This replaces the earlier Form 12BB. Follow the current form and employer instructions. Form 124 is relevant when you want payroll to consider eligible claims. Under Rule 205, provide landlord name, address and PAN when annual rent exceeds ₹1 lakh, disclose any relationship with the landlord, provide lender name, address and PAN for housing interest, and retain evidence of eligible expenditure or investments."]},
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

// Checked 2026-12-10: sections 19, 123, 516, Rule 205 and Form 124. Remaining statutory claims require review.
export const salaryTaxDraftReferences = [
 {title:"Income-tax Act, 2025 as amended by Finance Act, 2026",url:"https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf",publisher:"Income Tax Department"},
 {title:"Section 19 — salary deductions",url:"https://wmstatic-prd.incometaxindia.gov.in/web/guest/w/section-19-199",publisher:"Income Tax Department"},
 {title:"Section 123 — eligible savings payments",url:"https://www.incometaxindia.gov.in/w/section-123-92",publisher:"Income Tax Department"},
 {title:"Section 202 — new regime restrictions",url:"https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf#page=265",publisher:"Income Tax Department"},
 {title:"Income-tax Rules, 2026 — Rule 205",url:"https://wm.incometaxindia.gov.in/w/rule-205-1",publisher:"CBDT"},
 {title:"Form 124 — official frequently asked questions",url:"https://www.incometaxindia.gov.in/documents/d/guest/form-124-faqs",publisher:"Income Tax Department"}
] as const;
