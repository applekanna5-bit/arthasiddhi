# TAX-M1 regulatory evidence

Reviewed 2026-12-08. Tax Year 2026–27, not AY 2026–27.

- [Income-tax Act 2025 as amended by Finance Act 2026](https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf): commencement 1 April 2026.
- [Section 19](https://wmstatic-prd.incometaxindia.gov.in/web/guest/w/section-19-199): standard deduction capped at salary, INR 50,000 old regime and INR 75,000 new regime.
- [Section 202](https://wmstatic-prd.incometaxindia.gov.in/web/guest/w/section-202-78): new regime progressive slabs at 0, 5, 10, 15, 20, 25 and 30 percent, thresholds INR 400,000 through 2,400,000 in increments of 400,000. Matches existing rule set. Deduction restrictions apply; user-entered reductions are not eligibility determinations.
- [Section 156](https://www.incometaxindia.gov.in/documents/20117/43006/Income-tax-Act-2025_2026_2026-08-25_10-41-45_a1d3cd_en.pdf/b6240d88-c54c-d2b6-04ee-5703d0bcde4f#page=195): resident individual rebate limits INR 12,500 at total income up to INR 500,000 (old), INR 60,000 at total income up to INR 1,200,000 (new); new regime marginal relief above threshold subject to statutory conditions and ordinary-rate tax cap.

## Release gates

Old regime rates and cess: independently recheck enacted Finance Act 2026 schedule. Section 516 rounding: verify and retain explicit educational-estimate limitation until implemented. Salary-only scope excludes special-rate income, surcharge and payroll simulation. Do not enable public feature until regression, lint, typecheck, build and visual review pass and owner authorizes release. Keep ARTHASIDDHI_TAX_REVIEW disabled by default. No new verification date for the entire existing rule set until remaining checks are complete.

## Additional enacted-law checks — 2026-12-08

- [Finance Act 2026, First Schedule Part I-B Paragraph A(I), page 84](https://www.incometaxindia.gov.in/documents/d/guest/finance-act-2026-pdf-1#page=84): ordinary individual old-regime slabs 0/5/20/30 percent at INR 250,000, 500,000 and 1,000,000 thresholds. [Page 10](https://www.incometaxindia.gov.in/documents/d/guest/finance-act-2026-pdf-1#page=10) confirms resident senior and super-senior exemption thresholds of INR 300,000 and 500,000. Full senior rate schedule remains to be checked.
- [Finance Act 2026 page 29](https://www.incometaxindia.gov.in/documents/d/guest/finance-act-2026-pdf-1#page=29): 4 percent cess on tax including applicable surcharge; current calculator excludes surcharge.
- [Income-tax Act 2025 as amended, section 516, page 576](https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf#page=576): discard paise then round total income and payable/refundable amount to nearest INR 10, ties upward. Example: 1,200,001 becomes 1,200,000; 1,200,005 becomes 1,200,010. Existing engine deliberately remains an unrounded educational estimate; do not represent as filing liability. Automated and visual validation still pending.

## Senior citizen schedule confirmation — 2026-12-08

[Enacted Finance Act 2026, First Schedule, page 85](https://www.incometaxindia.gov.in/documents/d/guest/finance-act-2026-pdf-1#page=85) confirms resident age 60–79: nil through INR 300,000, 5% through 500,000, 20% through 1,000,000, 30% thereafter; age 80+: nil through 500,000, 20% through 1,000,000, 30% thereafter. Age is assessed during the tax year. These match the existing rule set and close the outstanding senior rate schedule check. Technical validation and owner release approval remain pending.
