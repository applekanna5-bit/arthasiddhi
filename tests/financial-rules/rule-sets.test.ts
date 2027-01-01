import { describe, expect, it } from "vitest";
import { epfRuleSet, financialRuleSets, gstRuleSet, gratuityRuleSet, incomeTaxRuleSet, npsRuleSet, ppfRuleSet } from "../../lib/financial-rules/rule-sets";

describe("financial rule registry", () => {
  it("uses stable, unique rule-set IDs", () => { const ids = Object.values(financialRuleSets).map((ruleSet) => ruleSet.id); expect(new Set(ids).size).toBe(8); expect(ids).toEqual(["rbi-commercial-bank-domestic-deposits-2026-10", "dicgc-deposit-insurance-2026-10", "income-tax-tax-year-2026-27", "ppf-scheme-2019-amended-2020", "gst-generic-arithmetic-2026-08", "epf-schemes-contributions-2026-08", "nps-all-citizen-exits-2026-07", "gratuity-social-security-code-2025-11"]); });
  it("uses the current Act's tax-year identity without inventing an assessment year", () => { expect(incomeTaxRuleSet.effectivePeriod).toBe("Tax Year 2026–27 (FY 2026–27)"); expect(incomeTaxRuleSet.periodLabels).toEqual([{ label: "Applicable Tax Year", value: "Tax Year 2026–27" }, { label: "Corresponding Financial Year", value: "FY 2026–27" }]); expect(JSON.stringify(incomeTaxRuleSet.periodLabels)).not.toContain("Assessment Year"); });
  it("records the Tax Year 2026–27 income-tax rules", () => expect(incomeTaxRuleSet.rules).toMatchObject({ maximumSupportedIncome: 5_000_000, cessRate: 4, newRegime: { rebateIncomeLimit: 1_200_000, maximumRebate: 60_000, marginalReliefAboveRebateLimit: true, slabs: [{ upTo: 400_000, rate: 0 }, { upTo: 800_000, rate: 5 }, { upTo: 1_200_000, rate: 10 }, { upTo: 1_600_000, rate: 15 }, { upTo: 2_000_000, rate: 20 }, { upTo: 2_400_000, rate: 25 }, { upTo: null, rate: 30 }] } }));
  it("configures the current All Citizen age and exit boundaries", () => expect(npsRuleSet.rules).toMatchObject({ subscriberModel: "all-citizen", minimumCurrentAge: 18, maximumRetirementAge: 85, minimumAnnuityAllocation: 20, maximumAnnuityAllocation: 100, normalExit: { fullWithdrawalThreshold: 800_000, intermediateCorpusThreshold: 1_200_000, maximumDirectLumpSumInIntermediateBand: 600_000, maximumLumpSumAllocation: 80, minimumAnnuityAllocation: 20 }, prematureExit: { fullWithdrawalThreshold: 500_000, maximumLumpSumAllocation: 20, minimumAnnuityAllocation: 80 } }));
  it("records EPF standard, exception and interest-status boundaries", () => expect(epfRuleSet.rules).toMatchObject({ standardEmployeeRate: 12, standardEmployerRate: 12, qualifyingReducedRate: 10, epsDiversionRate: 8.33, epsWageCeiling: 25_000, higherWageContributionRequiresJointRequest: true, employerNeedNotMatchVoluntaryExcess: true, internationalWorkerLegalStatus: "judicially-contested", approvedInterestPeriod: "FY 2025–26", approvedInterestRate: 8.25, recommendedInterestPeriod: "FY 2025–26", recommendedInterestRate: 8.25, recommendedInterestStatus: "approved-by-epfo-circular" }));
  it("records direct FY 2025–26 approval without recertifying unrelated rules", () => {
    expect(epfRuleSet.periodLabels?.find(({ label }) => label === "FY 2025–26 status")?.value).toContain("EPFO confirmed 8.25% for FY 2025–26");
    expect(epfRuleSet.rules.defaultInterestRate).toBe(8.25);
  });
  it("does not encode a settled nationwide International Worker wage-ceiling rule", () => {
    expect(epfRuleSet.lastVerified).toBe("2026-08-28");
    expect(epfRuleSet.rules).not.toHaveProperty("ordinaryWageCeilingAppliesToInternationalWorkers");
  });
  it("uses accessible official replacements for the retired EPFO source set", () => {
    expect(epfRuleSet.sources.map(({ reference }) => reference)).toEqual([
      "https://pdunass.epfo.gov.in/wp-content/uploads/pdunass-documents/research/e-resources/labour-codes/schemes-2026/eps-scheme-2026.pdf",
      "https://pdunass.epfo.gov.in/wp-content/uploads/pdunass-documents/research/e-resources/labour-codes/schemes-2026/epf-scheme-2026.pdf",
      "https://www.labour.gov.in/static/uploads/2026/09/2b0f1dbbd3769fc388416186ec145328.pdf",
      "https://pdunass.epfo.gov.in/wp-content/uploads/pdunass-documents/research/key-documents/state-profile-2026.pdf#page=12",
      "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2311968&lang=2&reg=48",
      "https://www.labour.gov.in/static/uploads/2026/12/c04cb2d8b2c5c0cf867ffa37f23f7f43.pdf",
      "https://pdunass.epfo.gov.in/research.html",
      "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2314111&lang=1&reg=3",
      "https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf",
      "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1944361&lang=2&reg=48",
      "https://www.labour.gov.in/static/uploads/2025/06/234a069a1beae3e3f9c3e8cc9ea69b1a.pdf",
      "https://delhihighcourt.nic.in/app/showFileJudgment/68304112025CW29412012_155558.pdf",
      "https://api.sci.gov.in/jonew/cl/2026-03-12/M_J_1.pdf",
      "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2209767&lang=1&reg=1",
      "https://pmvbry-cdn.epfindia.gov.in/wp-content/uploads/2026/12/Circular_ROI_01072026.pdf",
      "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2234502&lang=1&reg=3",
    ]);
    expect(JSON.stringify(epfRuleSet.sources)).not.toMatch(/ContributionRate\.pdf|FAQ\.php|Downloads\.php|EPS95_update102008|DeclarationOfROI_2024_25/);
  });
  it("keeps GST shortcuts illustrative while preserving custom-rate arithmetic", () => { expect(gstRuleSet.rules.presets).toEqual([0, 5, 18, 40]); expect(gstRuleSet.rules.minimumRate).toBe(0); expect(gstRuleSet.rules.maximumRate).toBe(100); expect(gstRuleSet.effectivePeriod).toContain("illustrative"); });
  it("records the narrow PPF scheme facts used by content", () => expect(ppfRuleSet.rules).toEqual({ schemeName: "Public Provident Fund Scheme, 2019", minimumAnnualContribution: 500, maximumAnnualContribution: 150_000, maturityYearsFromEndOfOpeningYear: 15, extensionBlockYears: 5, extensionOptionDeadlineYears: 1, interestEligibleBalanceFromDay: 5, interestCreditedAnnually: true }));
  it("records the operative Gratuity formula, boundary and ceiling", () => expect(gratuityRuleSet.rules).toMatchObject({ ordinaryMonthlyRatedNumerator: 15, ordinaryMonthlyRatedDenominator: 26, additionalMonthsMustExceed: 6, generalContinuousServiceYears: 5, deathException: true, disablementException: true, statutoryCeiling: 2_000_000, betterTermsMayApply: true }));
  it("uses the accessible official Gazette source for the Gratuity framework", () => {
    expect(gratuityRuleSet.sources[0]).toMatchObject({
      authority: "Ministry of Labour & Employment, Government of India",
      reference: "https://www.labour.gov.in/static/uploads/2025/07/b0620548445580767b5c0d18c95c26f7.pdf",
      sourceType: "official",
      accessedAt: "2026-08-28",
    });
    expect(gratuityRuleSet.sources[0].reference).not.toContain("indiacode.nic.in/show-data");
  });
  it("records a verification date and official HTTPS sources for every rule set", () => { for (const ruleSet of Object.values(financialRuleSets)) { expect(ruleSet.lastVerified).toMatch(/^\d{4}-\d{2}-\d{2}$/); expect(ruleSet.sources.length).toBeGreaterThan(0); for (const source of ruleSet.sources) { expect(source.authority).toBeTruthy(); expect(source.reference).toMatch(/^https:\/\//); expect(source.reference).not.toMatch(/blog|newspaper|affiliate/i); } } });
  it("classifies and dates every income-tax source as official", () => { expect(incomeTaxRuleSet.lastVerified).toBe("2026-09-12"); for (const source of incomeTaxRuleSet.sources) { expect(source.sourceType).toBe("official"); expect(source.accessedAt).toBe("2026-08-23"); expect(new URL(source.reference).hostname).toMatch(/(?:incometaxindia|indiabudget)\.gov\.in$/); } });
});
