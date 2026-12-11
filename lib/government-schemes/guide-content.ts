/** Editorial drafts based on scheme rules; publication verification remains required. */
export type SchemeSection = { heading: string; paragraphs: readonly string[] };
export type SchemeDraft = { slug: string; title: string; intro: string; sections: readonly SchemeSection[]; sources: readonly { title: string; url: string }[]; related: readonly { label: string; href: string }[] };
export const schemeDrafts: readonly SchemeDraft[] = [
  {
    slug: "ppf", title: "Public Provident Fund (PPF): Rules and Planning",
    intro: "PPF is a government-backed savings scheme for long-term goals. If you are setting aside money from your salary each month, this guide helps you understand when you can access your savings, how contributions work and why a calculator estimate may differ from your actual balance.",
    sections: [
      { heading: "Notified rate for October–December 2026", paragraphs: ["The National Savings Institute rate table lists 7.1% for this quarter. Check the applicable rate and scheme terms before depositing; this dated reference is not a promise of future rates."] },
      { heading: "Contributions", paragraphs: ["The Public Provident Fund Scheme, 2019 specifies an annual minimum of ₹500 and maximum of ₹1,50,000, including contributions to the individual's own account and accounts opened on behalf of minors under the applicable aggregate limit. Joint PPF accounts are not permitted. Deposits are made in multiples of ₹50."] },
      { heading: "Missed annual deposits", paragraphs: ["Under paragraph 6 of the 2019 scheme, missing the annual minimum discontinues the account. During the maturity period, revival requires ₹500 in arrears and a ₹50 fee for each default year. For two missed years, that is ₹1,100, excluding any current-year deposit. Arrears count toward the annual deposit ceiling, but revival fees do not. The existing balance continues earning applicable interest; loans and partial withdrawals are unavailable while discontinued."] },
      { heading: "Maturity and access", paragraphs: ["An account matures after fifteen complete financial years from the end of the financial year in which it was opened. The scheme permits loans and partial withdrawals only within specified windows and subject to conditions. Do not treat PPF as an on-demand emergency fund."] },
      { heading: "Loans and partial withdrawals", paragraphs: ["Under the 2019 scheme, a loan may be requested after one year but before five years have elapsed from the end of the financial year of the initial subscription (commonly described as the third through sixth financial years). The maximum loan is 25% of the qualifying balance at the end of the second year preceding the application year. An existing loan and its interest must be repaid before a fresh loan can be obtained.", "Partial withdrawals may be requested after five years have elapsed from the end of the opening financial year (commonly from the seventh financial year). The maximum is 50% of the lower of the balances at the end of the fourth financial year preceding the withdrawal year and the immediately preceding financial year. Only one partial withdrawal is permitted per year, and outstanding loan dues must first be settled. Discontinued accounts are not eligible for loans or partial withdrawals." ] },
      { heading: "Options after maturity", paragraphs: ["At maturity, an account holder can close the account, retain it without further deposits while continuing to earn the applicable interest, or elect to extend it with deposits in five-year blocks. An extension with deposits must be opted for within one year of maturity using the prescribed process; otherwise later deposits are irregular.", "During a five-year extension with deposits, total withdrawals are subject to a 60% ceiling based on the balance at the start of that block. A matured account continued without deposits instead permits one withdrawal per year within the available balance. These are different withdrawal rules." ] },
      { heading: "Premature closure is restricted", paragraphs: ["The 2019 scheme permits premature closure after the prescribed five-year period only on specified grounds, including qualifying serious medical treatment, higher education or a change in residency status, with supporting documents. The applicable interest is reduced by one percentage point under the scheme's calculation rules. Premature closure is not the same as a routine partial withdrawal." ] },
      { heading: "A practical ₹5,000-a-month example", paragraphs: ["Depositing ₹5,000 in each of twelve months adds ₹60,000 in a financial year. If that same annual amount is deposited for fifteen full years, total contributions would be ₹9,00,000, before interest. This is only a contribution example: actual interest and the maturity date depend on the account opening date, deposit dates, government-notified rates and scheme rules.", "For monthly interest, the scheme uses the lowest account balance between the close of the fifth day and the end of the month. Depositing early enough to count for that month can affect interest; a late-month deposit may not earn interest for that month." ] },
      { heading: "Interest and projections", paragraphs: ["The government-notified interest rate can change. Actual account interest depends on the scheme's calculation and crediting rules, deposit timing and applicable rates. A calculator that assumes a fixed rate and beginning-of-year contributions is illustrative, not an exact maturity quotation."] },
      { heading: "Before opening an account", paragraphs: ["Check the current scheme rules, account eligibility, required identity and address documents, and the authorised bank or post office application process. Ask how to record deposits and nominations, and keep your account records. Consider whether you can set aside money for the long term without using your emergency savings."] },
      { heading: "Tax and practical checks", paragraphs: ["The scheme has specified tax treatment, but eligibility for a Section 80C deduction depends on the applicable income-tax regime and individual circumstances. Check the current rules and your account records before making a decision."] },
    ],
    sources: [{ title: "PPF Scheme Rules (National Savings Institute)", url: "https://www.nsiindia.gov.in/writereaddata/SchemeRules/PublicProvidentFundSchemeRule.pdf" }, { title: "Latest small-savings interest notifications (Department of Economic Affairs)", url: "https://dea.gov.in/budget-division/475" }],
    related: [{ label: "PPF Calculator", href: "/calculators/ppf" }],
  },
  {
    slug: "pmay-u-2", title: "PMAY-U 2.0: Urban Housing Assistance",
    intro: "If you are planning to buy, build or rent a home in an urban area, PMAY-U 2.0 may be relevant to your housing plans. Different programme components serve different needs. Assistance is conditional, and a home-loan EMI estimate does not establish eligibility.",
    sections: [
      { heading: "Four programme components", paragraphs: ["The operational guidelines describe Beneficiary Led Construction (BLC), Affordable Housing in Partnership (AHP), Affordable Rental Housing (ARH) and the Interest Subsidy Scheme (ISS). These are different pathways, not four benefits that one household automatically receives together."] },
      { heading: "Who may qualify", paragraphs: ["The programme targets eligible urban EWS, LIG and MIG households. The operational guidelines include household-income categories, pucca-house ownership restrictions, past housing-benefit restrictions and further component-specific conditions. The four components do not share identical eligibility rules; check the specific component and any later implementation instructions. Local validation and official decisions govern eligibility."] },
      { heading: "Income bands and past housing benefits", paragraphs: ["The September 2024 PMAY-U 2.0 guidelines define EWS as annual household income up to ₹3 lakh, LIG as above ₹3 lakh up to ₹6 lakh, and MIG as above ₹6 lakh up to ₹9 lakh. States and Union Territories may redefine the EWS income criterion with the Ministry’s concurrence. These are programme definitions, not proof of approval.", "The guidelines generally exclude households that own a pucca house anywhere in India, and those allotted a house under a Central, State/UT or local-government housing scheme within the preceding twenty years. Check the current component rules, exceptions and verification requirements before applying." ] },
      { heading: "AHP: who it serves and how it works", paragraphs: ["The April 2026 Ministry of Housing and Urban Affairs AHP Standard Operating Procedure describes AHP as an ownership-housing pathway for eligible EWS beneficiaries, with houses generally measuring 30–45 square metres of carpet area and basic civic services. Do not assume that LIG or MIG eligibility elsewhere in PMAY-U 2.0 also makes a household eligible for an AHP allotment.", "AHP projects may be developed by public agencies or eligible private developers. Applicants may use the official PMAY-U 2.0 portal, a Common Service Centre or their Urban Local Body. Project selection, eligibility checks, approvals and allotment are governed by the competent authorities; an application is not an entitlement to a house or financial assistance.", "For private-sector AHP, the SOP describes approved or whitelisted projects and redeemable housing vouchers, with assistance tied to verification and occupancy. These arrangements are not an upfront cash payment automatically available to every applicant. The SOP states that the overarching PMAY-U 2.0 scheme guidelines prevail if provisions conflict." ] },
      { heading: "Interest subsidy is not an EMI discount calculator", paragraphs: ["ISS has its own loan, property, income, timing and disbursement requirements. Do not subtract an assumed subsidy from a home-loan EMI or assume a lender must approve an application. The September 2024 guidelines describe a 4% subsidy on the first ₹8 lakh of eligible loans, subject to a ₹25 lakh loan ceiling, ₹35 lakh property value ceiling and other conditions. The September 2024 guidelines (sections 5.4.1–5.4.10) require both sanction and disbursement from 1 September 2024 onward, limit carpet area to 120 square metres, and describe subsidy computation for up to twelve years. The maximum actual subsidy is ₹1.80 lakh (maximum net present value ₹1.50 lakh), paid in five equal annual instalments. At each release the loan must remain active and more than half of the principal must remain outstanding. The lender credits the subsidy against principal; it is not a guaranteed reduction in the quoted interest rate. A balance transfer does not establish fresh eligibility, and a property may receive the subsidy only once. Confirm subsequent amendments and lender documentation."] },
      { heading: "An eligibility example, not an approval", paragraphs: ["A household may appear to fit an income category but still fail another condition, such as already owning a pucca house or having received a disqualifying housing benefit. Conversely, meeting an income threshold alone does not establish ISS eligibility. Only the competent authority and participating institutions can determine entitlement under the applicable rules." ] },
      { heading: "Prepare before applying", paragraphs: ["Start by identifying the housing component that matches your needs. Check the official application channel for the current document checklist, including any required household income, identity, property or prior housing-benefit information. Keep your application acknowledgement and confirm any requests for payment through official channels. Do not share sensitive documents with unofficial intermediaries."] },
      { heading: "How to proceed safely", paragraphs: ["Identify the relevant component, read the latest operational guidelines and applicable amendments, and use official application or verification channels. ArthaSiddhi does not collect applications or make eligibility determinations."] },
    ],
    sources: [{ title: "PMAY-U 2.0 Operational Guidelines", url: "https://pmay-urban.gov.in/uploads/guidelines/Operational-Guidelines-of-PMAY-U-2.pdf" }, { title: "PMAY-U Guidelines and Updates", url: "https://pmay-urban.gov.in/guideline" }, { title: "AHP Standard Operating Procedure (MoHUA, April 2026; reviewed)", url: "https://pmay-urban.gov.in/uploads/guidelines/AHP-SOP.pdf" }],
    related: [{ label: "Home affordability guide", href: "/learn/loans/how-much-house-can-i-afford" }, { label: "Home Loan EMI Calculator", href: "/calculators/home-loan" }],
  },
  {
    slug: "sukanya-samriddhi", title: "Sukanya Samriddhi Account: Rules and Maturity",
    intro: "Sukanya Samriddhi is a government small-savings account for an eligible girl child. Families exploring long-term savings for their daughter should understand how long they can contribute, when money can be accessed and when the account matures.",
    sections: [
      { heading: "Notified rate for October–December 2026", paragraphs: ["The National Savings Institute rate table lists 8.2% for this quarter. Check the applicable rate and scheme terms before depositing; this dated reference is not a promise of future rates."] },
      { heading: "Opening an account", paragraphs: ["Under the 2019 scheme, a guardian may open an account for a girl child who has not attained ten years of age, subject to the scheme's account limits and exceptions. Bring the child's birth certificate and the guardian's required documents when applying at an authorised bank or post office. Only one account per child is permitted; the usual family limit is two eligible girls, with specified multiple-birth exceptions."] },
      { heading: "Deposits and maturity", paragraphs: ["The minimum deposit required in a financial year is ₹250 and the maximum is ₹1,50,000. Deposits may be made during the fifteen-year period from opening, while the account normally matures twenty-one years after opening. These are different milestones: the account may continue earning applicable interest after the contribution window closes."] },
      { heading: "Closure before maturity", paragraphs: ["The 2019 scheme allows closure on death of the account holder. Documented exceptional hardship, such as a life-threatening illness of the account holder or death of the guardian, may permit closure with approval after five years from opening. Marriage-related closure is possible if the account holder will be at least 18 at marriage, with prescribed evidence, within the window from one month before to three months after marriage."] },
      { heading: "Education withdrawals", paragraphs: ["Subject to documentary requirements, up to 50% of the eligible prior financial-year balance may be withdrawn for education after the account holder turns eighteen or passes Class 10, whichever occurs earlier. The amount and payment schedule are restricted by the rules."] },
      { heading: "A practical deposit-period example", paragraphs: ["A family contributing ₹2,000 every month would contribute ₹24,000 over twelve months, within the annual limit. Fifteen full years of such contributions would total ₹3,60,000 before interest. This is not a maturity estimate: the account normally matures twenty-one years after opening, and actual interest depends on notified rates and deposit timing." ] },
      { heading: "Before opening an account", paragraphs: ["Ask an authorised bank or post office for its current application and documentation checklist, including the documents required for the child and guardian. Check account limits and any applicable exceptions. Plan contributions around your household budget rather than assuming you must deposit the maximum each year."] },
      { heading: "Interest and tax", paragraphs: ["Government-notified rates can change. Tax deductions are not universally available under every income-tax regime. Do not infer a guaranteed maturity amount from a single assumed rate."] },
    ],
    sources: [{ title: "Sukanya Samriddhi Account Scheme Rules", url: "https://www.nsiindia.gov.in/writereaddata/SchemeRules/SukanyaSamriddhiAccountSchemeRule.pdf" }, { title: "Latest small-savings interest notifications (Department of Economic Affairs)", url: "https://dea.gov.in/budget-division/475" }],
    related: [{ label: "Explore the effect of inflation on future education costs", href: "/calculators/inflation" }, { label: "Explore regular savings with a generic RD estimate (not a Sukanya Samriddhi calculation)", href: "/calculators/rd" }],
  },
  {
    "slug": "scss",
    "title": "Senior Citizens Savings Scheme",
    "intro": "If you are retired and need regular income from your savings, SCSS pays interest quarterly rather than monthly. This guide explains who can open an account, how much can be deposited and what to check before committing retirement savings.",
    "sections": [
      { heading: "Notified rate for October–December 2026", paragraphs: ["The National Savings Institute rate table lists 8.2% for this quarter. Check the applicable rate and scheme terms before depositing; this dated reference is not a promise of future rates."] },
      {"heading":"Scheme rules at a glance","paragraphs":["SCSS is intended for eligible older savers. The NSI overview describes a five-year term, quarterly interest, deposits from ₹1,000 and a ₹30 lakh ceiling. People aged 60 or above are the main eligible group; certain retirees aged 55–59 and qualifying retired defence personnel aged 50 or above may qualify under additional conditions. Eligible civilian retirees aged 55–59 must invest within three months of receiving retirement benefits and satisfy the applicable documentation and deposit conditions. India Post identifies retirement benefits such as provident fund proceeds, gratuity and qualifying commuted superannuation amounts.","Based on the National Savings Institute overview and published scheme text; subsequent amendments and current tax treatment require final review."]},
      {"heading":"Worked example","paragraphs":["At the dated annual rate of 8.2% shown above, ₹10 lakh would generate ₹20,500 for a full quarter before tax. Initial payment periods and actual applicable rates may differ."]},
      {
        "heading": "How it fits your savings plan",
        "paragraphs": [
          "Consider how regular interest payments fit your household expenses. For example, list your monthly expenses and other income before deciding how much savings to commit."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check retirement-related eligibility and deposit limits with an authorised institution. The NSI overview permits repeated three-year extensions after maturity, subject to applicable conditions. For the original five-year term, closure before the first anniversary requires recovery of interest already paid. From the first anniversary until the second, the deduction is 1.5% of the deposit; from the second anniversary until maturity it is 1%. Extended accounts have separate closure rules. A ₹10 lakh deposit closed after eighteen months would therefore incur a ₹15,000 deposit deduction under the original-term rule."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Use the official information link to locate the current scheme rules and authorised application channel. Confirm documentation requirements and keep your account or purchase records. Confirm eligibility and the rate applicable to your account before depositing."
        ]
      }
    ],
    "sources": [
      {"title":"Published scheme rules (2019, amended 2020)","url":"https://www.nsiindia.gov.in/writereaddata/SchemeRules/SeniorCitizensSavingsSchemeRule.pdf"},
      {"title":"India Post savings scheme information (SCSS retirement eligibility)","url":"https://www.indiapost.gov.in/api/documents/file/103pg0i2m4g701grd3jv2e3da860fhn10sjr80fiob3ennq01gju3mn7q07234"},
      {"title":"National Savings Institute scheme overview","url":"https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=27"},
      {
        "title": "National Savings Institute official website",
        "url": "https://www.nsiindia.gov.in/"
      }
    ],
    "related": [{"label":"Plan your household cash flow","href":"/learn/personal-finance/understand-household-cash-flow"},{"label":"Fixed deposit calculator","href":"/calculators/fd"}]
  },
  {
    "slug": "nsc",
    "title": "National Savings Certificate",
    "intro": "If you have money set aside for an expense five years away, NSC offers a fixed-term savings option. Interest accumulates until maturity rather than providing regular income.",
    "sections": [
      { heading: "Notified rate for October–December 2026", paragraphs: ["The National Savings Institute rate table lists 7.7% for this quarter. Check the applicable rate and scheme terms before depositing; this dated reference is not a promise of future rates."] },
      {"heading":"Scheme rules at a glance","paragraphs":["The NSC rules describe a five-year deposit, starting at ₹1,000 with further amounts in ₹100 increments and no maximum deposit limit. Interest accumulates rather than providing regular monthly income. Under paragraph 6 of the 2019 scheme, premature closure is limited to specified events: death of an account holder, qualifying forfeiture by a gazetted-officer pledgee, or a court order. The payout depends on the holding period; ordinary cash needs do not create a right to early closure.","Based on the National Savings Institute overview and published scheme text; subsequent amendments and current tax treatment require final review."]},
      {"heading":"Worked example","paragraphs":["At the dated annual rate of 7.7% shown above, ₹10,000 compounded annually for five years grows to approximately ₹14,490 before tax. Confirm the applicable purchase terms and maturity value."]},
      {
        "heading": "How it fits your savings plan",
        "paragraphs": [
          "If you are saving for a future expense, compare the date you need the money with the certificate maturity date. Do not assume you can withdraw whenever you want."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check current purchase limits, applicable interest, maturity, early encashment restrictions and tax treatment before purchasing."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Use the official information link to locate the current scheme rules and authorised application channel. Confirm documentation requirements and keep your account or purchase records. Confirm eligibility and the rate applicable to your account before depositing. India Post's SB Order 14/2026 extends NSC and KVP services through the DAK MITRA application to all Gramin Dak Sevak branch post offices. Ask your branch about the available services and documentation."
        ]
      }
    ],
    "sources": [
      {"title":"Published scheme rules (2019, amended 2020)","url":"https://www.nsiindia.gov.in/writereaddata/SchemeRules/NationalSavingsCertificatesRule.pdf"},
      {"title":"National Savings Institute scheme overview","url":"https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=27"},
      {"title":"India Post SB Order 14/2026 (official orders and notices index)","url":"https://www.indiapost.gov.in/documents/ordersandnotices"},
      {
        "title": "National Savings Institute official website",
        "url": "https://www.nsiindia.gov.in/"
      }
    ],
    "related": [{"label":"Understand compound interest","href":"/learn/personal-finance/compound-interest"},{"label":"Fixed deposit calculator (compare assumptions)","href":"/calculators/fd"}]
  },
  {
    "slug": "kvp",
    "title": "Kisan Vikas Patra",
    "intro": "Kisan Vikas Patra doubles the deposited amount over the maturity period applicable when you buy it. Before committing savings, check when you will need the money and the restrictions on early withdrawal.",
    "sections": [
      { heading: "Notified rate for October–December 2026", paragraphs: ["The National Savings Institute rate table lists 7.5% (115-month maturity for applicable purchases) for this quarter. Check the applicable rate and scheme terms before depositing; this dated reference is not a promise of future rates."] },
      {"heading":"Scheme rules at a glance","paragraphs":["The NSI overview describes a minimum investment of ₹1,000 with no maximum limit. The amount doubles at the prescribed maturity date, which depends on the terms applicable at purchase. Early encashment is subject to rules and prescribed values.","Based on the National Savings Institute overview and published scheme text; subsequent amendments and current tax treatment require final review."]},
      {"heading":"Worked example","paragraphs":["A ₹50,000 purchase would have a scheduled maturity value of ₹1 lakh under the doubling terms. Check the applicable maturity period rather than assuming a fixed number of years."]},
      {
        "heading": "How it fits your savings plan",
        "paragraphs": [
          "If you set aside ₹50,000, check when the certificate is scheduled to mature before committing money needed for nearer-term expenses."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check the notified maturity period applicable on purchase, eligibility and transfer rules. Ordinary premature encashment is available after two and a half years at prescribed values. Earlier closure is restricted to specified events such as death of a holder, qualifying forfeiture by a gazetted-officer pledgee or a court order. Under the 2019 scheme, adults may open individual accounts or joint accounts with up to three adults; a guardian may open an account for a minor, and a minor aged ten or above may open an individual account."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Use the official information link to locate the current scheme rules and authorised application channel. Confirm documentation requirements and keep your account or purchase records. Confirm eligibility and the rate applicable to your account before depositing. India Post's SB Order 14/2026 extends NSC and KVP services through the DAK MITRA application to all Gramin Dak Sevak branch post offices. Ask your branch about the available services and documentation."
        ]
      }
    ],
    "sources": [
      {"title":"Published scheme rules (2019, amended 2020)","url":"https://www.nsiindia.gov.in/writereaddata/SchemeRules/KisanVikasPatra.pdf"},
      {"title":"National Savings Institute scheme overview","url":"https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=27"},
      {"title":"India Post SB Order 14/2026 (official orders and notices index)","url":"https://www.indiapost.gov.in/documents/ordersandnotices"},
      {
        "title": "National Savings Institute official website",
        "url": "https://www.nsiindia.gov.in/"
      }
    ],
    "related": [{"label":"Understand annualised growth","href":"/calculators/cagr"}]
  },
  {
    "slug": "post-office-mis",
    "title": "Post Office Monthly Income Scheme",
    "intro": "If you need monthly income to help cover household bills, the Post Office Monthly Income Scheme pays interest on a lump-sum deposit. Your original deposit is normally returned at maturity.",
    "sections": [
      { heading: "Notified rate for October–December 2026", paragraphs: ["The National Savings Institute rate table lists 7.4% for this quarter. Check the applicable rate and scheme terms before depositing; this dated reference is not a promise of future rates."] },
      {"heading":"Scheme rules at a glance","paragraphs":["The NSI overview describes a five-year account paying monthly interest, with a ₹1,000 minimum and ceilings of ₹9 lakh for single accounts and ₹15 lakh for joint accounts. Individual aggregate holdings and joint shares are subject to scheme rules. Ordinary early closure is permitted after the first year. The deduction is 2% of the original deposit through the third anniversary and 1% thereafter before maturity. For example, closing a ₹6 lakh account after two years would incur a ₹12,000 deposit deduction. Monthly interest left unclaimed does not earn additional interest.","Based on the National Savings Institute overview and published scheme text; subsequent amendments and current tax treatment require final review."]},
      {"heading":"Worked example","paragraphs":["At the dated annual rate of 7.4% shown above, ₹6 lakh produces ₹3,700 monthly before tax. The actual rate and permitted deposit depend on the applicable rules."]},
      {
        "heading": "How it fits your savings plan",
        "paragraphs": [
          "If you need ₹5,000 each month for household expenses, compare your required income with the interest payable under the applicable deposit terms. This is a budgeting example, not a promised payout."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check current deposit limits, joint account rules, interest rate, maturity and early closure conditions at an authorised post office."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Use the official information link to locate the current scheme rules and authorised application channel. Confirm documentation requirements and keep your account or purchase records. Confirm eligibility and the rate applicable to your account before depositing."
        ]
      }
    ],
    "sources": [
      {"title":"Published scheme rules (2019, amended 2020)","url":"https://www.nsiindia.gov.in/writereaddata/SchemeRules/MonthlyIncomeAccountRule.pdf"},
      {"title":"National Savings Institute scheme overview","url":"https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=27"},
      {
        "title": "India Post official website",
        "url": "https://www.indiapost.gov.in/"
      }
    ],
    "related": [{"label":"Plan household cash flow","href":"/learn/personal-finance/understand-household-cash-flow"}]
  },
  {
    "slug": "apy",
    "title": "Atal Pension Yojana",
    "intro": "If your work does not provide a regular pension, Atal Pension Yojana may help you plan a basic income after age 60. Check your eligibility and the contribution required for your chosen pension before enrolling.",
    "sections": [
      {"heading":"Eligibility and benefits","paragraphs":["Indian citizens aged 18–40 with a savings account at a bank or post office may qualify. New enrolment from 1 October 2022 excludes citizens who are or have been income-tax payers as described in the FAQ. This restriction does not prevent subscribers enrolled by 30 September 2022 from continuing. A person who was eligible at enrolment and subsequently becomes an income-tax payer may continue. If a person joining on or after 1 October 2022 is found to have been an income-tax payer on or before the application date, the account is closed and the accumulated pension wealth is returned."]},
      {"heading":"Practical example and restrictions","paragraphs":["Choose a guaranteed minimum monthly pension of ₹1,000, ₹2,000, ₹3,000, ₹4,000 or ₹5,000 from age 60, subject to scheme conditions. Contributions depend on joining age and pension choice. A ₹3,000 monthly pension corresponds to ₹36,000 annually; consider inflation when planning future expenses."]},
      {"heading":"Application and documentation","paragraphs":["Ask your bank or post office for the contribution chart, enrolment form, nomination and spouse details, and auto-debit arrangements. Only one APY account per person is permitted, and nomination is required. After retirement, the surviving spouse receives the same pension; after both deaths, the nominee receives the pension wealth accumulated up to age 60. If death occurs before 60, the spouse may continue contributions until the original retirement date or receive the accumulated corpus. For voluntary exit before age 60, the PFRDA FAQ describes repayment of personal contributions and net earnings after applicable charges, excluding historical government co-contributions and their earnings. The August 2025 Gazette amendment assigns detailed exit procedures to PFRDA in consultation with the Government. Under operational guidelines effective 1 April 2026, keep the linked savings account active until exit proceeds are credited; confirm the current process with your APY service provider."]},
      {
        "heading": "Why it matters",
        "paragraphs": [
          "Consider how a future monthly pension might fit alongside your other retirement savings."
        ]
      },
      {
        "heading": "What to check before enrolling",
        "paragraphs": [
          "Check current joining eligibility, contribution schedule, pension options, exit and nominee rules. In January 2026 the Cabinet approved continuation of APY and funding support through FY 2030–31; this does not increase the individual pension amount."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official scheme information and authorised institution for current enrolment and documentation requirements. This research draft does not establish eligibility or promise benefits."
        ]
      }
    ],
    "sources": [
      {"title":"PFRDA FAQ (accessed 24 November 2026)","url":"https://pfrda.org.in/web/pfrda/w/faqs/atal-pension-yojana"},
      {"title":"APY Gazette amendment dated 18 August 2025, paragraph 14","url":"https://pfrda.org.in/documents/33652/170177/APY%2BNotification%2B18082025.pdf"},
      {"title":"PFRDA operational guidelines dated 27 February 2026","url":"https://www.pfrda.org.in/documents/33652/198544/270226%2BCircular-APY%2BOperational%2BGuidelines%2Bdated%2B27th%2BFebruary%2B2026.pdf"},
      {"title":"DFS Cabinet continuation announcement, January 2026","url":"https://financialservices.gov.in/cabinet-approves-continuation-atal-pension-yojana-apy-and-extension-funding-support-promotional-0"},
      {
        "title": "Pension Fund Regulatory and Development Authority",
        "url": "https://www.pfrda.org.in/"
      }
    ],
    "related": [{"label":"Explore NPS separately (not an APY pension estimate)","href":"/calculators/nps"},{"label":"Understand inflation","href":"/calculators/inflation"}]
  },
  {
    "slug": "pmjjby",
    "title": "Pradhan Mantri Jeevan Jyoti Bima Yojana",
    "intro": "If your family depends on your income, PMJJBY provides eligible members with life insurance cover. It is protection against financial loss after death, not a savings account or an investment with a maturity payout.",
    "sections": [
      {"heading":"Eligibility and benefits","paragraphs":["New enrolment is available to eligible individual bank or post office account holders aged 18–50, through one account per person. The official FAQ lists ₹436 annual renewal premium and ₹2 lakh death cover, subject to policy conditions."]},
      {"heading":"Practical example and restrictions","paragraphs":["This is life cover, not an investment. A household paying ₹436 for the full annual premium should not expect a maturity payout. Keep enough money in the linked account for renewal and confirm that the premium was actually debited; an enrolment request alone is not proof of active cover. For first-time enrolment, the published premium schedule is ₹436 for June–August, ₹342 for September–November, ₹228 for December–February and ₹114 for March–May. Renewal requires the full annual premium. The standard policy year runs from 1 June to 31 May. Cover starts when the premium is debited. Non-accidental deaths during the first 30 days of initial enrolment or re-enrolment are excluded. Existing members may renew until the scheme's age-55 termination threshold (age nearest birthday), although new entry ends at age 50. Eligible former members can rejoin, subject to the applicable premium and the renewed 30-day restriction on non-accidental death. Duplicate enrolments do not increase the ₹2 lakh cover and duplicate premiums may be forfeited. Eligible joint account holders may enrol separately and pay their own premiums. Closing the linked account or failing to maintain sufficient renewal funds can terminate cover."]},
      {"heading":"Application and documentation","paragraphs":["Ask the participating institution for its enrolment form, auto-debit consent, nominee details, insurer and current renewal terms. Keep confirmation of cover and ask the insurer for claim documentation. Eligible non-resident Indians with an account at a bank branch in India may also enrol, subject to scheme conditions; claim payments are made in Indian rupees."]},
      {
        "heading": "Why it matters",
        "paragraphs": [
          "Consider how your family would meet essential expenses if your income stopped because of your death."
        ]
      },
      {
        "heading": "What to check before enrolling",
        "paragraphs": [
          "Check current eligibility, premium, coverage, renewal, exclusions and claim requirements."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official scheme information and authorised institution for current enrolment and documentation requirements. This research draft does not establish eligibility or promise benefits."
        ]
      }
    ],
    "sources": [
      {"title":"Department of Financial Services PMJJBY FAQ (reviewed 11 December 2026)","url":"https://financialservices.gov.in/pmjjby"}, {"title":"Jan Suraksha official PMJJBY FAQ","url":"https://jansuraksha.gov.in/Files/PMJJBY/English/FAQ.pdf"}, {"title":"Revised PMJJBY rules effective 1 June 2022","url":"https://jansuraksha.gov.in/Files/PMJJBY/English/Rules.pdf"},
      {
        "title": "Department of Financial Services",
        "url": "https://financialservices.gov.in/"
      }
    ],
    "related": [{"label":"Build a financial plan","href":"/learn/personal-finance/how-to-build-a-personal-financial-plan"}]
  },
  {
    "slug": "pmsby",
    "title": "Pradhan Mantri Suraksha Bima Yojana",
    "intro": "An accident can affect your ability to earn and support your family. PMSBY provides specified accidental death and disability benefits, rather than reimbursement of ordinary hospital expenses.",
    "sections": [
      {"heading":"Eligibility and benefits","paragraphs":["Eligible account holders aged 18–70 can enrol through one participating bank or post office account. The official FAQ lists ₹20 annual premium, with ₹2 lakh for covered accidental death or specified total permanent disability and ₹1 lakh for specified partial permanent disability."]},
      {"heading":"Practical example and restrictions","paragraphs":["A hospital bill following an accident does not itself qualify for reimbursement under PMSBY. The benefit depends on the covered event and disability definitions, rather than the amount spent on medical care. For example, permanent and complete loss of vision in one eye qualifies for the ₹1 lakh disability benefit, while permanent loss of vision in both eyes qualifies for ₹2 lakh, subject to policy and claim conditions. Other injuries that do not satisfy the specified disability definitions are not covered merely because they prevent someone from working. The policy year runs from June through May. For late enrolment or rejoining, cover begins on the premium debit date, with the full annual premium payable. Cover ends at age 70 (nearest birthday), account closure or insufficient renewal funds. Duplicate enrolments do not multiply benefits, and extra premiums may be forfeited."]},
      {"heading":"Application and documentation","paragraphs":["Submit enrolment and auto-debit consent through the participating institution. Confirm the insurer, nominee and renewal status. For claims, promptly obtain the relevant accident and medical evidence and follow insurer instructions. Disability claims are paid to the insured person's account; death claims go to the nominee or eligible legal heirs. Report road and similar accidents to police where required. Each eligible joint account holder must enrol and pay separately."]},
      {
        "heading": "Why it matters",
        "paragraphs": [
          "Accident insurance and life insurance address different risks. Compare what each policy actually covers before relying on it."
        ]
      },
      {
        "heading": "What to check before enrolling",
        "paragraphs": [
          "Check current age eligibility, premium, accidental death and disability benefits, renewal and claim conditions."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official scheme information and authorised institution for current enrolment and documentation requirements. This research draft does not establish eligibility or promise benefits."
        ]
      }
    ],
    "sources": [
      {"title":"Official PMSBY frequently asked questions","url":"https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf"},
      {"title":"Department of Financial Services PMSBY FAQ (reviewed 11 December 2026)","url":"https://financialservices.gov.in/pmsby"},
      {
        "title": "Department of Financial Services",
        "url": "https://financialservices.gov.in/"
      }
    ],
    "related": [{"label":"Plan emergency savings","href":"/learn/personal-finance/emergency-fund-planning"}]
  },
  {
    "slug": "pmjdy",
    "title": "Pradhan Mantri Jan Dhan Yojana",
    "intro": "If you do not have a bank account, Jan Dhan Yojana offers access to basic banking services. This guide explains the account features and why additional benefits such as an overdraft have separate conditions.",
    "sections": [
      {"heading":"Eligibility and benefits","paragraphs":["The scheme provides basic banking access for people without another account. Since the 2018 extension, the focus has shifted from household coverage to every unbanked adult. The official overview describes no minimum balance requirement, interest on deposits and a RuPay debit card. Eligible holders may access an overdraft up to ₹10,000 subject to conditions."]},
      {"heading":"Practical example and restrictions","paragraphs":["An overdraft is borrowed money that must be repaid, not a free ₹10,000 benefit. For example, using ₹3,000 of an approved overdraft creates a repayment obligation; ask the bank about interest and repayment terms. The official overview describes accident cover associated with eligible RuPay cards, with ₹1 lakh accident cover under the original scheme and enhanced cover of ₹2 lakh for eligible new accounts opened after 28 August 2018. Holding an account or card alone does not guarantee payment; confirm the applicable RuPay insurance and claim conditions."]},
      {"heading":"Application and documentation","paragraphs":["Visit a bank branch or authorised Bank Mitra and ask for current identity and address documentation requirements. Confirm account features, card terms and eligibility separately for insurance, pension and overdraft. PMJDY accounts can receive direct benefit transfers, but entitlement to each government benefit is determined separately."]},
      {
        "heading": "Why it matters",
        "paragraphs": [
          "A bank account can help a household receive payments and keep savings separate from everyday cash."
        ]
      },
      {
        "heading": "What to check before enrolling",
        "paragraphs": [
          "Check account opening requirements, applicable account features and conditions for any additional benefits."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official scheme information and authorised institution for current enrolment and documentation requirements. This research draft does not establish eligibility or promise benefits."
        ]
      }
    ],
    "sources": [
      {"title":"PMJDY official scheme details (accessed 24 November 2026)","url":"https://pmjdy.gov.in/scheme-detail.aspx"},
      {"title":"Department of Financial Services PMJDY overview","url":"https://financialservices.gov.in/pradhan-mantri-jan-dhan-yojana-pmjdy"},
      {
        "title": "PMJDY official portal",
        "url": "https://pmjdy.gov.in/"
      }
    ],
    "related": [{"label":"Understand household cash flow","href":"/learn/personal-finance/understand-household-cash-flow"}]
  },
  {
    "slug": "pmay-g",
    "title": "Pradhan Mantri Awaas Yojana – Gramin",
    "intro": "If your family lives in a rural area without adequate housing, PMAY-G may help with the cost of building a home. Selection depends on programme records and local verification, and approved assistance may cover only part of construction costs.",
    "sections": [
      {"heading":"Housing assistance and selection","paragraphs":["PMAY-G supports eligible rural households without adequate housing. Beneficiary selection uses housing deprivation and exclusion criteria, survey records, Gram Sabha verification and an appeals process rather than income alone. The Awaas+ 2024 survey uses revised exclusion criteria. The approved extension covers FY 2024–25 through FY 2028–29 and targets two crore additional rural homes, rather than guaranteeing assistance to every applicant. The Ministry's November 2024 announcement describes ten exclusion criteria instead of thirteen, including removal of the motorised two-wheeler and fishing boat exclusions and revision of the monthly income threshold to ₹15,000. Other exclusion and verification requirements still apply. Assistance is generally released in stages linked to construction progress. The programme's standard unit assistance is ₹1.20 lakh in plain areas and ₹1.30 lakh in specified hill and difficult areas. The July 2026 Ministry of Rural Development update confirms ₹12,000 in toilet assistance through convergence with SBM-G. Prescribed unskilled wage employment may also be available through the applicable rural employment programme. Confirm the local classification, sanction and separate convergence benefits before budgeting."]},
      {"heading":"Practical example","paragraphs":["If construction is estimated at ₹3 lakh and ₹1.20 lakh of assistance is sanctioned, the remaining estimated cost is ₹1.80 lakh before any other confirmed support. Budget for materials, labour and the timing of instalments; a sanction is not cash already received."]},
      {"heading":"Application and documentation","paragraphs":["Contact the Gram Panchayat or block programme office to check beneficiary records, survey procedures, required documents and sanction status. Use the official PMAY-G portal to locate programme information."]},
      {
        "heading": "How it relates to household finances",
        "paragraphs": [
          "A family planning a rural home should distinguish government assistance from its own construction budget."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check beneficiary selection, local verification, assistance amounts and instalment conditions through the official programme and local authorities."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official programme information and authorised application channel for current requirements. Keep application records and verify requests for documents or payments. This research draft does not establish eligibility or guarantee benefits."
        ]
      }
    ],
    "sources": [
      {
        "title": "PMAY-G official portal",
        "url": "https://pmayg.nic.in/"
      },
      {"title":"Ministry of Rural Development: financial assistance under PMAY-G, 24 July 2026","url":"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2288998&lang=1&reg=48"},
      {"title":"Ministry of Rural Development: beneficiary selection and survey","url":"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2085246&lang=2&reg=3"},
      {"title":"Ministry of Rural Development: scheme extension and revised exclusion criteria, 20 November 2024","url":"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2075171&lang=2&reg=48"}
    ],
    "related": [{"label":"Understand home buying costs","href":"/learn/loans/home-buying-costs-beyond-property-price"}]
  },
  {
    "slug": "mudra",
    "title": "Pradhan Mantri MUDRA Yojana",
    "intro": "Whether you run a tailoring shop or need equipment for a small business, MUDRA may provide access to business credit. The money must be repaid, so consider your expected earnings and expenses before choosing a loan amount.",
    "sections": [
      {"heading":"Loan categories and repayment","paragraphs":["MUDRA provides collateral-free credit for eligible microenterprises, including non-farm businesses and allied agricultural activities such as dairy and poultry. Both working capital and term loans can qualify; lender assessment still applies. The Shishu, Kishor, Tarun and Tarun Plus categories distinguish borrowing requirements; Tarun Plus was introduced on 24 October 2024 for qualifying borrowers who successfully repaid an earlier Tarun loan. The published categories are Shishu up to ₹50,000, Kishor above ₹50,000 up to ₹5 lakh, Tarun above ₹5 lakh up to ₹10 lakh, and Tarun Plus above ₹10 lakh up to ₹20 lakh for qualifying repeat borrowers. Confirm current limits and eligibility with the lender. Interest and repayment terms are lender-specific."]},
      {"heading":"Practical example","paragraphs":["A business borrowing ₹1 lakh at an illustrative 12% annual reducing-balance rate for 24 months would pay about ₹4,707 monthly, excluding fees. Compare repayment with conservative business cash flow, not gross sales."]},
      {"heading":"Application and documentation","paragraphs":["Prepare a business plan, equipment quotations, identity documents and financial records as applicable. Approach a participating lender, such as a bank, eligible non-banking financial company or microfinance institution, and obtain a written quotation before accepting credit. Collateral-free lending does not remove the obligation to repay or the lender's assessment of the business."]},
      {
        "heading": "How it relates to household finances",
        "paragraphs": [
          "A tailor buying a sewing machine should estimate monthly business receipts, expenses and loan repayments before borrowing."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check current loan categories, eligible activities, lender requirements, interest and repayment terms. A loan is not a grant."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official programme information and authorised application channel for current requirements. Keep application records and verify requests for documents or payments. This research draft does not establish eligibility or guarantee benefits."
        ]
      }
    ],
    "sources": [
      {
        "title": "MUDRA",
        "url": "https://www.mudra.org.in/"
      },
      {"title":"Department of Financial Services: PMMY categories and eligibility","url":"https://financialservices.gov.in/pradhan-mantri-mudra-yojana-pmmy"}
    ],
    "related": [{"label":"Understand loan repayment calculations","href":"/learn/loans/personal-loan-emi-explained"}]
  },
  {
    "slug": "pm-vishwakarma",
    "title": "PM Vishwakarma",
    "intro": "If you earn a living through a traditional trade such as carpentry or pottery, PM Vishwakarma offers eligible artisans access to training, toolkit support and business credit. Each benefit has its own conditions.",
    "sections": [
      {"heading":"Support for traditional trades","paragraphs":["The programme combines recognition, skills training, toolkit support, credit and marketing assistance for eligible traditional artisans in specified trades. Applicants must be at least 18 and self-employed in one of the 18 notified traditional trades. Benefits are limited to one member per family (spouses and unmarried children); government employees and their families are excluded. Similar government business loans taken in the preceding five years generally prevent eligibility, with an exception for fully repaid MUDRA or PM SVANidhi loans. Credit assistance is repayable. Published programme provisions include a training stipend of ₹500 per day, toolkit incentive up to ₹15,000 and collateral-free enterprise development loans in two tranches of ₹1 lakh and ₹2 lakh at a concessional beneficiary interest rate of 5%, subject to conditions. Toolkit support is delivered as an e-voucher for eligible tools, not unrestricted cash. The first loan tranche is available after basic training and has an 18-month tenure. The second tranche has a 30-month tenure and is conditional on the first loan's satisfactory status and either adoption of digital payments or completion of advanced training. Confirm the current second-tranche repayment requirements with the participating lender. The published digital payment incentive is ₹1 per qualifying transaction, capped at 100 transactions per month. Confirm current trade lists and benefit conditions on the official portal."]},
      {"heading":"Practical example","paragraphs":["A carpenter planning a ₹40,000 equipment purchase who receives ₹15,000 of eligible toolkit support would still need to fund ₹25,000, assuming the support covers that purchase. Any loan used for the remaining cost must be repaid. Confirm which tools and payment arrangements qualify."]},
      {"heading":"Application and documentation","paragraphs":["Register through an authorised Common Service Centre; applications undergo local verification, district recommendation and screening committee approval. Consult the official portal for training and benefit procedures. Keep acknowledgement records."]},
      {
        "heading": "How it relates to household finances",
        "paragraphs": [
          "An artisan planning to purchase tools should separate equipment costs from working capital and household expenses."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check eligible trades, registration, training, toolkit support and credit conditions; benefits depend on official approval."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official programme information and authorised application channel for current requirements. Keep application records and verify requests for documents or payments. This research draft does not establish eligibility or guarantee benefits."
        ]
      }
    ],
    "sources": [
      {
        "title": "PM Vishwakarma official portal",
        "url": "https://pmvishwakarma.gov.in/"
      },
      {"title":"PIB: PM Vishwakarma eligibility and registration","url":"https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159998&lang=1&reg=1"},
      {"title":"Ministry of MSME: scheme features and guidelines, 20 September 2023","url":"https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1959098&lang=2&reg=48"} 
    ],
    "related": [{"label":"Understand financial commitments","href":"/learn/personal-finance/prioritize-debt-financial-commitments"}]
  },
  {
    "slug": "pm-jay",
    "title": "Ayushman Bharat PM-JAY",
    "intro": "A hospital admission can place considerable pressure on a family's savings. Ayushman Bharat PM-JAY helps eligible people access covered hospital treatment through participating facilities, but not every medical expense is covered.",
    "sections": [
      {"heading":"Healthcare coverage and eligibility","paragraphs":["PM-JAY provides eligible beneficiaries access to covered hospital treatment through empanelled facilities. Coverage is package-based and does not automatically reimburse all outpatient expenses or every hospital bill. The national programme provides eligible families up to ₹5 lakh per year for covered secondary and tertiary hospitalisation. The expansion for citizens aged 70 and above provides coverage irrespective of income, with up to ₹5 lakh annually shared by eligible seniors in newly covered families. In families already covered by PM-JAY, seniors receive a separate additional ₹5 lakh annual cover reserved for those aged 70 and above. Seniors using CGHS, ECHS or Ayushman CAPF must choose between their existing scheme and PM-JAY; private insurance or ESI coverage does not itself exclude them. Confirm current state implementation and applicable coverage."]},
      {"heading":"Practical example","paragraphs":["Before admission, ask the hospital help desk whether the proposed treatment package is covered and whether authorisation is required. Do not assume an unrelated private hospital bill will be reimbursed."]},
      {"heading":"Application and documentation","paragraphs":["Use the official beneficiary portal (beneficiary.nha.gov.in) or an authorised help desk to check eligibility and confirm Aadhaar-based e-KYC and card procedures. Eligible people aged 70 and above receive an Ayushman Vay Vandana Card under the senior citizen expansion. Confirm the hospital and treatment package before relying on coverage."]},
      {
        "heading": "How it relates to household finances",
        "paragraphs": [
          "Before a planned hospital visit, confirm whether the household, hospital and treatment are covered rather than assuming every medical expense is reimbursed."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check current beneficiary eligibility, covered packages, empanelled hospitals and state-specific implementation."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official programme information and authorised application channel for current requirements. Keep application records and verify requests for documents or payments. This research draft does not establish eligibility or guarantee benefits."
        ]
      }
    ],
    "sources": [
      {
        "title": "National Health Authority",
        "url": "https://nha.gov.in/"
      },
      {"title":"PIB: senior citizen coverage expansion","url":"https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=153181&lang=2&reg=3"},
      {"title":"National Health Authority beneficiary portal","url":"https://beneficiary.nha.gov.in/"} 
    ],
    "related": [{"label":"Plan emergency savings","href":"/learn/personal-finance/emergency-fund-planning"}]
  },
  {
    "slug": "pm-surya-ghar",
    "title": "PM Surya Ghar Muft Bijli Yojana",
    "intro": "If you are considering rooftop solar to reduce your electricity bills, PM Surya Ghar may help with installation costs. Compare the subsidy, your own investment and realistic electricity savings before deciding.",
    "sections": [
      {"heading":"Solar assistance and electricity bills","paragraphs":["The programme supports eligible residential rooftop solar installations. Central financial assistance depends on applicable capacity and programme conditions; local distribution-company procedures and inspection matter. Under the standard residential central assistance schedule, the first two kW attract ₹30,000 per kW and the third kW ₹18,000, giving a maximum of ₹78,000 for a system of 3 kW or more under that schedule. Special-category locations and subsequent amendments may differ. The MNRE residential central financial assistance (CFA) guidelines require domestically manufactured solar modules made with domestically manufactured cells. If a previously subsidised residential system is expanded, additional CFA is restricted to the eligible remaining capacity within an overall 3 kW system size. Relocating an existing system does not qualify that system for fresh CFA. Confirm current equipment eligibility and the applicable subsidy with your distribution company before ordering. The advertised electricity savings are not an unconditional guarantee of a zero bill. Subsidy is not an upfront discount guaranteed by the government; budget for installation costs and confirm disbursement conditions before committing. Any financing must be repaid at the lender's applicable terms."]},
      {"heading":"Practical example","paragraphs":["If a system saves 150 billed units monthly at an illustrative ₹6 per unit, the energy-charge saving is ₹900 before fixed charges and other billing adjustments. Actual generation, self-consumption and export settlement vary."]},
      {"heading":"Application and documentation","paragraphs":["Use the official portal to check registration, electricity connection details, vendor selection, feasibility, installation, inspection and subsidy disbursement procedures. Confirm whether simplified feasibility and load-enhancement procedures apply to your proposed system capacity. These procedures do not increase the individual household subsidy ceiling. Compare written quotations and avoid unofficial advance-payment requests."]},
      {
        "heading": "How it relates to household finances",
        "paragraphs": [
          "Compare your electricity bills, installation quotation and expected generation before estimating savings. Actual savings depend on consumption, tariffs and system performance."
        ]
      },
      {
        "heading": "What to check before applying",
        "paragraphs": [
          "Check current residential eligibility, subsidy conditions, vendor and electricity distribution company procedures, installation and inspection requirements."
        ]
      },
      {
        "heading": "How to proceed",
        "paragraphs": [
          "Consult the official programme information and authorised application channel for current requirements. Keep application records and verify requests for documents or payments. This research draft does not establish eligibility or guarantee benefits."
        ]
      }
    ],
    "sources": [
      {
        "title": "PM Surya Ghar official portal",
        "url": "https://pmsuryaghar.gov.in/"
      },
      {"title":"PIB: residential rooftop solar assistance","url":"https://www.pib.gov.in/PressReleasePage.aspx?PRID=2010133&lang=1&reg=1"},
      {"title":"MNRE residential CFA guidelines and amendment dated 7 July 2025, section 5(m)–(o)","url":"https://mnre.gov.in/static/uploads/2025/07/5307df6a2e5fa7bdf8a5efa80a5ab29c.pdf"} 
    ],
    "related": [{"label":"Plan household cash flow","href":"/learn/personal-finance/understand-household-cash-flow"}]
  },
];
