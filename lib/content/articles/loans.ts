import { formatIndianCurrency } from "../../calculator/formatting";
import { calculateLoanDetails } from "../../engine/loan";
import type { Article } from "../types";

const homeLoanFirstPayment = calculateLoanDetails({ principal: 1_000_000, annualInterestRate: 8.5, tenureMonths: 240 }).amortizationSchedule[0];

export const loanArticles = [
  {
    title: "Home Loan Guide for Beginners",
    slug: "home-loan-guide",
    description: "What EMI, tenure, interest and lender terms mean when you compare a home loan.",
    category: "loans",
    publishedAt: "2026-08-15",
    updatedAt: "2026-11-24",
    readingTime: "7 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "home-loan",
    calculatorGuideRole: "core",
    relatedCalculators: [],
    relatedArticles: ["home-loan-emi-calculation", "home-loan-tenure-comparison", "when-home-loan-emi-starts", "home-loan-prepayment"],
    sections: [
      {
        id: "read-cost-together",
        heading: "Read the EMI and lifetime cost together",
        paragraphs: [
          "A home loan lets you borrow money to buy a home and repay it over time. A lower monthly EMI may make your household budget easier to manage, but it does not necessarily make the loan cheaper. Before choosing a tenure or comparing offers, read the monthly payment alongside total interest and total repayment.",
          "Those figures come from the amount borrowed, interest rate and tenure. Lender charges and later changes to the loan terms can affect what you actually pay, so the EMI is a starting point rather than the whole comparison.",
        ],
      },
      {
        id: "numbers-to-read",
        heading: "The numbers to read together",
        list: [
          "Principal: the amount you borrow and need to repay.",
          "Interest rate: the rate used to calculate interest on the outstanding balance.",
          "Tenure: the period over which the scheduled repayments run.",
          "EMI: the regular monthly payment containing both principal and interest.",
          "Total interest and repayment: the interest added over the tenure and the full amount repaid through the scheduled EMIs.",
        ],
      },
      {
        id: "reducing-balance",
        heading: "How a reducing-balance EMI changes",
        paragraphs: [
          "In a monthly reducing-balance loan, interest is calculated on the principal still outstanding. Part of each EMI pays that interest and the rest reduces principal, leaving a lower balance for the next month.",
          [
            { text: "Early EMIs therefore contain more interest, while later EMIs usually direct more money to principal when the rate and payment stay unchanged. See " },
            { text: "how a home-loan EMI is calculated", link: { kind: "article", slug: "home-loan-emi-calculation" } },
            { text: " for the formula and an amortization example." },
          ],
        ],
      },
      {
        id: "worked-example",
        heading: "Worked example: ₹40 lakh for 20 years",
        paragraphs: [
          "Consider a ₹40,00,000 loan at 8.5% a year for 20 years, calculated on a monthly reducing balance. With a constant rate, regular monthly payments and no fees or prepayments, the rounded figures are:",
        ],
        table: {
          caption: "Illustrative ₹40 lakh home loan at 8.5% for 20 years",
          headers: ["Monthly EMI", "Total interest", "Total repayment"],
          rows: [["₹34,713", "₹43,31,103", "₹83,31,103"]],
        },
      },
      {
        id: "tenure-and-terms",
        heading: "A longer tenure changes more than the EMI",
        paragraphs: [
          "Spreading the same loan over more months usually lowers the EMI. But the balance remains outstanding for longer, so total interest can rise. The lower monthly payment and the higher lifetime cost need to be considered together.",
          [
            { text: "The worked example above shows why affordability cannot be judged from ₹34,713 alone: interest adds ₹43,31,103 over the full tenure under these assumptions. The " },
            { text: "home-loan tenure comparison", link: { kind: "article", slug: "home-loan-tenure-comparison" } },
            { text: " shows this trade-off across several tenures without changing the loan amount or rate." },
          ],
          "A floating rate can also change the EMI, tenure or both after the loan starts. Check how the lender handles rate changes instead of assuming the opening schedule will remain fixed.",
        ],
      },
      {
        id: "offer-checklist",
        heading: "What to check before accepting an offer",
        paragraphs: [
          [
            { text: "A sanction does not by itself establish when regular repayment begins. The " },
            { text: "guide to Home Loan EMI commencement", link: { kind: "article", slug: "when-home-loan-emi-starts" } },
            { text: " explains how disbursement, possible interim payments and the documented repayment schedule fit together." },
          ],
          [
            { text: "If you may repay extra later, read the lender’s prepayment terms and how a part-payment would change the schedule. The " },
            { text: "home-loan prepayment guide", link: { kind: "article", slug: "home-loan-prepayment" } },
            { text: " explains the questions to ask without assuming every lender treats prepayment the same way." },
          ],
        ],
        list: [
          "Rate type and how a rate reset may affect the EMI or tenure.",
          "EMI, tenure, total interest and total repayment for the same loan amount.",
          "Processing, legal, valuation, insurance and other applicable charges.",
          "Prepayment and foreclosure terms, including any conditions or charges.",
          "Figures and conditions in the sanction letter, loan agreement and repayment schedule.",
        ],
      },
      {
        id: "compare-your-scenario",
        heading: "Compare one actual loan scenario",
        paragraphs: [
          "Use the amount, rate and tenure from an offer you are considering. Start with the EMI, then read the total interest and total repayment. Change the rate or tenure one at a time to see what moves.",
        ],
        callout: {
          title: "Check the EMI and full-tenure cost",
          text: [
            { text: "Enter the offer’s figures in the " },
            { text: "Home Loan EMI Calculator", link: { kind: "calculator", slug: "home-loan" } },
            { text: "." },
          ],
        },
      },
    ],
    faq: [
      { question: "What should I check before planning a home-loan prepayment?", answer: "Check how the lender will apply the amount, whether the EMI or tenure will change, when the revised schedule starts and whether any conditions or charges apply. Ask for the updated repayment schedule after the payment is posted." },
    ],
  },
  {
    title: "When Does a Home Loan EMI Start? Disbursement and First Payment",
    slug: "when-home-loan-emi-starts",
    description: "When does home loan EMI start in India? Understand disbursement, pre-EMI and how to confirm your first debit date with the lender.",
    category: "loans",
    publishedAt: "2026-08-26",
    updatedAt: "2026-11-24",
    readingTime: "8 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "home-loan",
    calculatorGuideRole: "supporting",
    calculatorDiscoveryPriority: -1,
    relatedCalculators: [],
    relatedArticles: ["home-loan-guide", "home-loan-emi-calculation", "how-much-house-can-i-afford"],
    sections: [
      {
        id: "short-answer",
        heading: "The EMI start date comes from disbursement and the repayment terms",
        paragraphs: [
          "Imagine your bank approves a home loan in June but releases the money in August. Approval and release of funds are different events. Your home loan EMI does not automatically begin when the bank sanctions the loan. The first EMI or debit date depends on the loan agreement, when funds are disbursed, the repayment cycle and the lender's terms. If the loan is released in stages, such as for an under-construction home, you may pay pre-EMI interest or follow another arrangement stated in your loan terms.",
          "Confirm the actual first debit date in the lender's repayment schedule and disbursement communication. It is not universally the next month or exactly 30 days after disbursement.",
        ],
        table: {
          caption: "What your loan stage means for the first payment",
          headers: ["Situation", "What has happened?", "What payment may apply?", "What confirms the treatment?"],
          rows: [
            ["Sanctioned, not disbursed", "Approval exists; funds have not been released.", "Sanction alone does not start interest on undisbursed funds; separate agreed fees may apply.", "Sanction terms and disbursement record."],
            ["Fully disbursed", "The loan funds have been released in full.", "Regular EMI under the agreed repayment schedule.", "Repayment schedule and first-debit instructions."],
            ["Partially disbursed", "Only part of the loan has been released.", "Pre-EMI interest on released funds or another agreed repayment arrangement.", "Loan agreement and each disbursement communication."],
            ["Under-construction property", "Funds can be released as construction progresses.", "Interim payments or regular EMI, according to the arrangement.", "Construction-linked release terms and repayment schedule."],
            ["Ready property after disbursement", "Funds have been released for the purchase.", "EMI on the documented date; property readiness alone does not set it.", "Disbursement advice and repayment schedule."],
          ],
        },
      },
      {
        id: "sanction-vs-disbursement",
        heading: "Sanction and disbursement are different events",
        paragraphs: [
          "Sanction is the lender's approval or offer subject to its stated terms, conditions and further documentation. Disbursement is the actual release of some or all of the approved funds. A sanctioned amount may therefore exist before any money is released.",
          "RBI's April 29, 2024 fair-practices circular identifies charging interest from sanction or execution of the agreement instead of actual disbursement as an unfair practice for the banks, co-operative banks and NBFCs, including housing finance companies, it addresses. That principle concerns interest charging; it does not prescribe a universal first-EMI date.",
        ],
      },
      {
        id: "full-disbursement",
        heading: "After full disbursement, follow the documented repayment schedule",
        paragraphs: [
          "Where the applicable amount is fully disbursed, regular EMI may commence according to the lender's documented schedule. The precise first debit date can still depend on the agreement, the disbursement date, the lender's payment cycle and the instructions issued for that account.",
          "Full disbursement should not be treated as a promise that EMI always begins immediately, in the next calendar month or after a fixed number of days. Use the date communicated for the individual loan.",
        ],
      },
      {
        id: "partial-disbursement",
        heading: "Partial or staged disbursement can have an interim payment arrangement",
        paragraphs: [
          "A construction-linked loan may be released in stages as work progresses and the lender completes its required checks. While final disbursement is pending, the applicable terms may require interest on the amounts already released or may provide another documented repayment arrangement.",
          "Partial disbursement does not prove that every borrower must remain on pre-EMI or that every lender will make the same transition to regular EMI. Confirm how each release affects the payment amount, start date and remaining schedule.",
        ],
      },
      {
        id: "pre-emi-vs-regular-emi",
        heading: "Pre-EMI and regular EMI answer different repayment questions",
        paragraphs: [
          "Pre-EMI can refer to interest paid on the amount already disbursed before regular EMI begins, where the loan terms use that arrangement. It ordinarily represents interest under that arrangement rather than the principal-and-interest payment shown by a standard EMI schedule.",
          [
            { text: "Regular EMI normally contains both principal and interest under the repayment schedule. See " },
            { text: "how a Home Loan EMI is calculated", link: { kind: "article", slug: "home-loan-emi-calculation" } },
            { text: " for the formula, reducing-balance mechanics and amortization example." },
          ],
          "An interest-only interim payment does not reduce principal. Before paying an additional amount, ask whether it can be applied towards principal and how that will appear in the account records.",
        ],
      },
      {
        id: "property-scenarios",
        heading: "Construction-linked and ready-property transactions can follow different paths",
        paragraphs: [
          "Construction-linked cases may involve several releases tied to construction progress and lender verification. A ready-property transaction may involve a more concentrated or full release, but the timing still depends on transaction documents, lender checks and the disbursement instructions.",
          "Possession, registration, disbursement and the first EMI are separate events. Possession does not itself set a universal EMI start date; in some transactions funds may be released before possession, and the documented disbursement and repayment terms determine the payment schedule.",
        ],
      },
      {
        id: "illustrative-timeline",
        heading: "From application to the first repayment",
        paragraphs: [
          "The broad sequence is application and assessment → sanction → documentation and any stated conditions → disbursement → repayment under the actual loan terms.",
          "A particular loan may omit, combine or arrange stages differently. Sanction is an approval or offer subject to its terms; disbursement is the release of funds. This sequence explains the concepts only and does not calculate a due date or interpret an individual agreement.",
        ],
      },
      {
        id: "example-first-emi-timeline",
        heading: "Example: sanction, disbursement and the first EMI",
        paragraphs: [
          "Illustration only: Suppose a lender sanctions a home loan on 5 January, releases the full amount on 20 January and confirms 5 March as the first regular EMI debit date in the repayment schedule. The borrower should plan for the confirmed 5 March debit, not assume that sanction on 5 January or disbursement on 20 January creates a universal 30-day rule.",
          "The actual dates and any interest for the intervening period depend on the individual loan agreement and lender communications. For a partly disbursed loan, the interim payment treatment may differ.",
        ],
      },
      {
        id: "example-pre-emi-interest",
        heading: "Example: what pre-EMI interest might look like",
        paragraphs: [
          "Illustration only: If ₹20,00,000 has been disbursed at an assumed 9% annual rate, interest for a hypothetical 30-day period on a simple actual/365 basis is ₹20,00,000 × 9% × 30 ÷ 365 = approximately ₹14,795. This is interest on the released amount, not a standard principal-and-interest EMI.",
          "This is not a quote of any lender's pre-EMI charge. Lenders may apply different day-count methods, periods, rate changes or contractual arrangements. If the payment is interest-only, it does not reduce the outstanding principal.",
        ],
      },
      {
        id: "documents-to-check",
        heading: "Verify the dates and payment treatment in the loan documents",
        paragraphs: [
          "Review the sanction letter, loan agreement, Key Facts Statement where applicable, each disbursement communication, the repayment or amortization schedule, and the auto-debit mandate or account statement where relevant.",
          [{ text: "If documents or communications appear inconsistent, ask the lender for written clarification. Before committing to a repayment schedule, revisit the household cash-flow questions in " }, { text: "How Much House Can I Afford?", link: { kind: "article", slug: "how-much-house-can-i-afford" } }, { text: ". This guide cannot decide which contractual document controls an individual dispute." }],
        ],
        list: [
          "What amount was disbursed, and on what date?",
          "Does the documented arrangement require pre-EMI or another interim payment?",
          "How is any interim interest determined and shown in the account?",
          "What exact first EMI debit date is shown in the repayment schedule, and is the auto-debit mandate ready?",
          "How will later disbursements affect the payment amount or schedule?",
          "Can an amount above interim interest reduce principal, and how will it be recorded?",
          "Which lender document or written clarification should be followed if dates appear to differ?",
        ],
      },
      {
        id: "calculator-boundary",
        heading: "An EMI calculator does not determine the first payment date",
        paragraphs: [
          [
            { text: "The " },
            { text: "ArthaSiddhi Home Loan EMI Calculator", link: { kind: "calculator", slug: "home-loan" } },
            { text: " estimates scheduled EMI from principal, an assumed annual interest rate and tenure using a monthly reducing-balance model. It also shows scheduled interest, scheduled repayment and an amortization schedule. Scheduled repayment includes principal and modeled interest, excluding fees and other charges." },
          ],
          [
            { text: "It does not determine the sanction date, disbursement date, first debit date, construction-stage disbursement timing or lender-specific pre-EMI treatment. It also does not determine possession timing or lender eligibility. Read the " },
            { text: "Home Loan Guide for Beginners", link: { kind: "article", slug: "home-loan-guide" } },
            { text: " for the wider offer and cost checks." },
          ],
        ],
      },
    ],
    faq: [
      { question: "Does EMI start when the Home Loan is sanctioned?", answer: "Not necessarily. Sanction is an approval or offer subject to terms, while disbursement is the release of funds. The regular EMI commencement date should be confirmed from the loan's repayment documents." },
      { question: "Does regular EMI always start after full disbursement?", answer: "Full disbursement can be an important stage, but there is no safe universal start date. Follow the commencement and first-debit dates stated by the lender for the individual loan." },
      { question: "Is pre-EMI compulsory for every under-construction property loan?", answer: "No universal statement applies. A construction-linked loan may use pre-EMI on disbursed amounts or another documented repayment arrangement, depending on the lender, product and loan terms." },
      { question: "Does pre-EMI reduce principal?", answer: "Pre-EMI ordinarily refers to interest on the amount disbursed under the applicable arrangement. Do not assume it reduces principal; confirm whether the lender permits and applies any additional amount towards principal." },
      { question: "Where can I find my first EMI date?", answer: "Check the sanction letter, loan agreement, Key Facts Statement where applicable, disbursement communication, repayment schedule and auto-debit instructions. Ask the lender for written clarification if the dates do not align." },
    ],
    references: [
      { title: "Housing Loans — FAQs", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/commonperson/English/Scripts/FAQs.aspx?Id=701", sourceType: "official", accessedAt: "2026-10-01" },
      { title: "Fair Practices Code — Charging of Interest", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/scripts/bs_circularindexdisplay.aspx/BS_CircularIndexDisplay.aspx?Id=12678", sourceType: "official", accessedAt: "2026-10-01" },
      { title: "Key Facts Statement (KFS) for Loans & Advances", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12663&Mode=0", sourceType: "official", accessedAt: "2026-10-01" },
    ],
  },
  {
    title: "How Home Loan EMI Is Calculated: Principal, Interest and Reducing Balance",
    slug: "home-loan-emi-calculation",
    description: "How the home-loan EMI formula works, why the principal and interest split changes each month, and what an amortization schedule shows.",
    category: "loans",
    publishedAt: "2026-08-16",
    updatedAt: "2026-11-24",
    readingTime: "8 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "home-loan",
    calculatorGuideRole: "supporting",
    relatedCalculators: [],
    relatedArticles: ["home-loan-guide", "home-loan-tenure-comparison", "when-home-loan-emi-starts"],
    sections: [
      { id: "what-an-emi-contains", heading: "What a home-loan EMI contains", paragraphs: ["EMI stands for Equated Monthly Instalment. If your monthly home-loan payment is ₹30,000, that amount generally covers both interest and repayment of the money you borrowed (principal). The EMI may stay constant when the rate and tenure stay constant, but the split between those two parts changes each month.", "Under a monthly reducing-balance loan, the month’s interest is calculated on the outstanding principal. The rest of the EMI reduces that principal, so the next month starts with a slightly lower balance."] },
      { id: "emi-formula", heading: "The EMI formula", paragraphs: ["For a standard monthly amortizing loan at a positive constant rate, EMI = [P × r × (1 + r)^n] ÷ [(1 + r)^n − 1].", "Here, P is the loan principal, r is the monthly interest rate, and n is the total number of monthly instalments. The formula sets one regular payment that repays the principal and calculated interest over the selected tenure, subject to the stated assumptions. At zero interest, EMI is simply P ÷ n."] },
      { id: "monthly-rate-and-instalments", heading: "Monthly rate and number of instalments", paragraphs: ["If the annual interest rate is R per cent, the monthly rate used by this model is r = R ÷ 12 ÷ 100. A 20-year tenure has 240 monthly instalments, so n is 240.", "The monthly rate is a decimal in the formula. For example, 8.5% a year becomes 0.085 ÷ 12, or about 0.0070833 per month."] },
      { id: "reducing-balance", heading: "How monthly interest and principal are calculated", paragraphs: ["For each modeled payment period: monthly interest = opening outstanding principal × annual interest rate ÷ 12 ÷ 100. Use the annual rate as a percentage, such as 8.5.", "Principal component = EMI − interest component. Closing balance = opening outstanding principal − principal component. That closing balance becomes the next month's opening balance.", "This monthly model does not calculate interest using actual days between lender debit dates. Check the lender's schedule for its accrual convention."] },
      { id: "worked-example", heading: "Worked example: the first three EMIs", paragraphs: ["Consider a ₹10,00,000 loan at 8.5% a year for 20 years. Using the same monthly reducing-balance convention as the ArthaSiddhi Home Loan EMI Calculator, the EMI is ₹8,678 when rounded to the nearest rupee. Each value in the table is rounded separately, so the displayed principal and interest may differ from the displayed EMI by ₹1."], table: { caption: "First three months of the illustrative ₹10 lakh loan", headers: ["Month", "EMI", "Interest", "Principal", "Balance after EMI"], rows: [["1", "₹8,678", "₹7,083", "₹1,595", "₹9,98,405"], ["2", "₹8,678", "₹7,072", "₹1,606", "₹9,96,799"], ["3", "₹8,678", "₹7,061", "₹1,618", "₹9,95,181"]] } },
      {
        id: "first-payment-walkthrough",
        heading: "Read the first payment from opening to closing balance",
        paragraphs: ["Using the same example, follow month 1 before moving to the later rows. These amounts show paise; the table above rounds to whole rupees."],
        list: [
          `Opening outstanding principal: ${formatIndianCurrency(1_000_000)}.`,
          `Interest component: ${formatIndianCurrency(1_000_000)} × 8.5 ÷ 12 ÷ 100 = ${formatIndianCurrency(homeLoanFirstPayment.interestComponent)}.`,
          `Principal component: EMI of ${formatIndianCurrency(homeLoanFirstPayment.emi)} − interest of ${formatIndianCurrency(homeLoanFirstPayment.interestComponent)} = ${formatIndianCurrency(homeLoanFirstPayment.principalComponent)}.`,
          `Closing balance: ${formatIndianCurrency(1_000_000)} − principal repaid of ${formatIndianCurrency(homeLoanFirstPayment.principalComponent)} = ${formatIndianCurrency(homeLoanFirstPayment.remainingBalance)}.`,
        ],
      },
      { id: "early-emis", heading: "Why the interest share falls over the schedule", paragraphs: ["At the start, almost the full principal is outstanding. In this example, that makes interest the larger part of the early EMIs. The split depends on the rate and tenure; interest need not exceed principal in every loan's first payment.", "In a standard constant-rate reducing-balance schedule, each principal payment lowers the balance used for the next month's interest. As the interest component declines, more of the same scheduled EMI goes towards principal."] },
      { id: "tenure-and-rate", heading: "How tenure and the assumed rate change the result", paragraphs: [[{ text: "At the same principal and positive annual rate, a longer repayment period lowers monthly EMI but increases scheduled interest. See the " }, { text: "Home Loan tenure comparison", link: { kind: "article", slug: "home-loan-tenure-comparison" } }, { text: " for the 15, 20, 25 and 30-year trade-off." }], "Changing the assumed constant rate also changes EMI and scheduled interest. Each calculator scenario holds its rate constant throughout; comparing two rates does not predict future RBI rates or simulate a lender's floating-rate resets."] },
      { id: "amortization-schedule", heading: "What the amortization schedule shows", paragraphs: ["An amortization schedule lists each EMI, its principal and interest components, and the outstanding balance after payment. It lets you see the shift in the EMI split rather than treating the EMI as one unexplained number.", "A floating-rate reset, a missed payment, a prepayment, lender rounding or a different interest-accrual convention can change the actual schedule."] },
      { id: "costs-outside-emi", heading: "What the EMI formula does not include", paragraphs: ["The formula above covers principal and interest under its assumptions. It does not automatically include processing fees, legal or valuation charges, insurance, switching charges, penalties or every other borrowing cost.", "For retail term loans covered by RBI's KFS requirements, use the Key Facts Statement to compare the annual percentage rate and disclosed charges, as well as the repayment schedule. The calculator's principal plus scheduled interest is not an APR or a complete borrowing-cost figure. RBI's current commercial-bank directions retain KFS requirements for covered loans.", [{ text: "The formula also does not determine the contractual first due date. Read " }, { text: "when a Home Loan EMI starts", link: { kind: "article", slug: "when-home-loan-emi-starts" } }, { text: " for the distinction between sanction, disbursement, possible pre-EMI and regular repayment." }]], callout: { title: "Calculate the full schedule", text: [{ text: "Enter your loan amount, rate and tenure in the " }, { text: "Home Loan EMI Calculator", link: { kind: "calculator", slug: "home-loan" } }, { text: " to see EMI, scheduled interest and the month-by-month schedule. Choose Compare another scenario to model a second tenure or constant-rate assumption." }] } },
    ],
    faq: [
      { question: "Why does the interest part fall even when the EMI stays the same?", answer: "Each principal payment reduces the outstanding balance. Under a monthly reducing-balance model, the next month’s interest is calculated on that lower balance." },
      { question: "Will a lender’s schedule always match a calculator exactly?", answer: "Not always. Payment dates, rate resets, daily or monthly accrual, rounding and lender-specific terms can create differences. Use the lender’s repayment schedule for the contractual figures." },
    ],
    references: [
      { title: "Housing Loans — FAQs", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/commonperson/English/Scripts/FAQs.aspx?Id=701", sourceType: "official", accessedAt: "2026-09-07" },
      { title: "Key Facts Statement (KFS) for Loans & Advances", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12663&Mode=0", sourceType: "official", accessedAt: "2026-09-07" },
      { title: "Commercial Banks - Responsible Business Conduct Directions, 2025 (updated July 1, 2026), Chapter VIII", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=13140", sourceType: "official", accessedAt: "2026-09-07" },
    ],
  },
  {
    title: "How to Choose a Home Loan Tenure",
    slug: "home-loan-tenure-comparison",
    description: "Compare shorter and longer Home Loan tenures, their scheduled EMI and interest trade-offs, and the household factors to weigh before choosing.",
    category: "loans",
    publishedAt: "2026-08-16",
    updatedAt: "2026-11-24",
    readingTime: "7 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "home-loan",
    calculatorGuideRole: "supporting",
    relatedCalculators: [],
    relatedArticles: ["home-loan-guide", "home-loan-emi-calculation", "home-loan-prepayment", "how-much-house-can-i-afford", "emergency-fund-before-home-loan"],
    sections: [
      { id: "tenure-meaning", heading: "What Home Loan tenure means", paragraphs: ["Tenure means how long you have to repay your loan. For example, a 20-year home loan has 240 scheduled monthly payments in this calculator model. There is no universally best tenure.", "Under the same principal and positive rate assumptions, a shorter tenure generally means a higher scheduled EMI, faster scheduled principal repayment and lower modeled total interest. A longer tenure generally means a lower EMI, slower scheduled principal repayment and higher modeled total interest. These are model comparisons, not a claim that either option is better for every household."] },
      { id: "comparison", heading: "The 15, 20, 25 and 30-year comparison", paragraphs: ["This example keeps the loan amount and rate unchanged: ₹50,00,000 at 8.5% a year on a monthly reducing balance. It assumes a constant rate, regular monthly EMIs, no prepayment, no missed payments and no fees or charges. Figures are rounded for display; total interest means modeled scheduled interest, not all borrowing costs."], table: { caption: "₹50 lakh home loan at 8.5% a year", headers: ["Tenure", "Monthly EMI", "Total interest"], rows: [["15 years", "₹49,237", "₹38,62,656 (₹38.63 lakh)"], ["20 years", "₹43,391", "₹54,13,879 (₹54.14 lakh)"], ["25 years", "₹40,261", "₹70,78,406 (₹70.78 lakh)"], ["30 years", "₹38,446", "₹88,40,443 (₹88.40 lakh)"]] } },
      { id: "why-emi-falls", heading: "Why a longer tenure lowers the EMI", paragraphs: ["The same principal is spread over more monthly instalments. That reduces the amount due each month, although interest continues to be charged while the balance remains outstanding.", "The EMI reduction becomes progressively smaller in this example. Moving from 15 to 20 years lowers the displayed EMI by ₹5,846, while moving from 25 to 30 years lowers it by ₹1,815."] },
      { id: "why-interest-rises", heading: "Why total interest rises", paragraphs: ["A longer tenure keeps principal outstanding for more months. Even though each EMI is lower, interest is calculated over a longer period, so the total can rise substantially.", "The 30-year option in this example has a displayed EMI ₹4,945 lower than the 20-year option. Its total interest is ₹34,26,564 higher, or about ₹34.27 lakh. The monthly reduction and the lifetime increase need to be read together.", [{ text: "For how each month's interest is calculated on outstanding principal, see " }, { text: "how Home Loan EMI is calculated", link: { kind: "article", slug: "home-loan-emi-calculation" } }, { text: " and its worked amortization example." }]] },
      { id: "rate-reset", heading: "The comparison holds the entered rate constant", paragraphs: ["The example assumes 8.5% throughout. If an actual floating rate changes, the real repayment outcome can differ from this constant-rate illustration.", "The calculator compares scenarios using each entered rate as a constant assumption. It does not forecast future rates or simulate a lender's reset decisions. For current repayment terms or available choices, read the lender's communications and loan documents."] },
      { id: "available-tenure", heading: "Minimum and maximum tenure depend on the actual offer", paragraphs: ["Do not assume a single minimum or maximum tenure applies to every home loan. The period available for a particular borrowing decision is the one stated in the relevant product offer and loan documents; ask the lender to clarify any conditions that affect it.", "The ArthaSiddhi calculator accepts a model tenure up to 50 years so users can test mathematical scenarios. That input range is not evidence that a lender offers or will approve that tenure."] },
      { id: "choosing-tenure", heading: "How to choose a tenure", paragraphs: ["There is no universally best or ideal number of years. The choice balances the monthly cash-flow commitment against total interest modeled under the same principal and rate assumptions, while leaving room for other obligations, retained liquidity and financial goals.", [{ text: "The household budget and property-price decision come first; revisit the " }, { text: "Home affordability guide", link: { kind: "article", slug: "how-much-house-can-i-afford" } }, { text: " when setting the borrowing scenario. If preserving cash after purchase matters to your choice, read about the " }, { text: "emergency fund before a Home Loan", link: { kind: "article", slug: "emergency-fund-before-home-loan" } }, { text: ". This framework does not score or approve a tenure." }]], list: ["Start with a realistic loan amount and an interest-rate assumption.", "Compare several tenure scenarios at the same amount and rate.", "Read the scheduled EMI and modeled total interest together.", "Consider how each payment fits with essential spending, existing obligations and ongoing goals.", "Consider income stability, unexpected expenses and the liquidity you want to retain.", "Check the actual terms and available tenure in the lender's offer before deciding."] },
      { id: "compare-own-numbers", heading: "Compare your own amount and rate", paragraphs: ["A ₹50 lakh example cannot represent every loan. Changing the amount or rate can materially change both the EMI and the gap between tenures."], callout: { title: "Compare your own tenure and rate assumptions", text: [{ text: "Use the " }, { text: "Home Loan EMI Calculator", link: { kind: "calculator", slug: "home-loan" } }, { text: " and choose Compare another scenario to open the Home Loan Tenure & Rate Comparison. Keep the shared loan amount, then change tenure or the assumed annual rate to compare EMI, scheduled interest and scheduled repayment. Each scenario holds its entered rate constant; it does not simulate future lender resets." }] } },
    ],
    faq: [
      { question: "Does the lowest EMI mean the lowest-cost tenure?", answer: "No. A lower EMI commonly comes from spreading repayment over more months, which can increase total interest. Compare both figures." },
      { question: "Does the table predict what a floating-rate loan will cost?", answer: "No. It holds the rate at 8.5% for the full tenure. Actual floating rates and the resulting repayment schedule can change." },
      { question: "Is there one best, minimum or maximum Home Loan tenure?", answer: "No single tenure is best for every borrower, and one universal minimum or maximum should not be assumed. Compare the cash-flow and modeled-interest trade-off, then confirm what the actual lender offer and loan documents allow. The calculator's input range is not a lending offer." },
    ]
  },
  {
    title: "How Home Loan Prepayment Changes Principal, Tenure and Interest",
    slug: "home-loan-prepayment",
    description: "What a home-loan part-prepayment does to outstanding principal, future interest, EMI and tenure, subject to the lender’s terms.",
    category: "loans",
    publishedAt: "2026-08-16",
    updatedAt: "2026-12-12",
    readingTime: "7 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "home-loan",
    calculatorGuideRole: "supporting",
    relatedCalculators: [],
    relatedArticles: ["home-loan-guide", "home-loan-tenure-comparison"],
    sections: [
      { id: "what-prepayment-does", heading: "What a part-prepayment does", paragraphs: ["Suppose you receive a ₹50,000 bonus and want to reduce your home loan. Paying that amount in addition to your regular EMI, with the lender applying it to your outstanding loan principal, is called a part-prepayment. Once the lender applies it, the principal used for later interest calculations is lower.", "This is different from paying an EMI early. Confirm how the lender will identify and apply the additional amount before transferring it."] },
      { id: "why-interest-can-fall", heading: "Why future interest can fall", paragraphs: ["Under a monthly reducing-balance convention, interest for a month is calculated on the outstanding principal. Reducing that principal earlier means later interest starts from a lower base.", "The actual saving depends on when the prepayment is credited, the amount, future rates, the remaining tenure, the lender’s recalculation method and whether the EMI or tenure changes. Use the calculator illustration below to compare the two repayment approaches."] },
      { id: "what-can-change", heading: "What may happen after prepayment", paragraphs: ["The lender’s terms and the borrower’s permitted instruction determine the revised schedule. Do not assume that every lender automatically reduces tenure or automatically reduces EMI."], table: { caption: "Common ways a revised schedule may be handled", headers: ["Possible treatment", "What it generally means", "What to confirm"], rows: [["Tenure reduces", "EMI stays similar and fewer instalments remain", "Revised final payment date"], ["EMI reduces", "Tenure stays similar and the required monthly payment falls", "Revised EMI and effective date"], ["Another permitted treatment", "The lender applies its documented process or an available borrower instruction", "How the amount is allocated and when the revised schedule starts"]] } },
      { id: "floating-rate-reset", heading: "Floating-rate resets and borrower options", paragraphs: ["For applicable EMI-based floating-rate loans, RBI instructions require regulated entities to communicate the effect of benchmark-rate resets. The available options can include increasing EMI, extending tenure, using a combination, switching to fixed rate under the lender’s policy, and part or full prepayment.", "Those reset options do not mean every lender handles an ordinary voluntary prepayment in exactly the same way. Ask for the revised amortization schedule after the amount is applied."] },
      { id: "charges", heading: "Check whether a charge can apply", paragraphs: ["Do not assume that every loan can be prepaid without a charge. RBI protections restrict prepayment charges for applicable floating-rate loans, including specified protections for individuals borrowing for non-business purposes. Treatment outside the protected cases can depend on the lender category, whether the loan is fixed, floating or dual-rate, when it was sanctioned or renewed, and the applicable rules and loan terms.", "For loans sanctioned or renewed on or after 1 January 2026, the RBI’s 2025 Directions set the current framework across covered regulated entities. For a dual or special-rate loan, the rate structure at the time of prepayment matters. Check the lender’s current terms rather than relying on a general statement."] },
      { id: "documents-to-check", heading: "Documents and instructions to check", list: ["Sanction letter: the approved rate structure, tenure and conditions.", "Key Facts Statement: applicable key terms, APR and disclosed charges.", "Loan agreement: the prepayment or foreclosure clause and reset terms.", "Current lender instructions: minimum amount, notice, payment route and schedule-revision process.", "Revised amortization schedule: how principal, EMI and remaining tenure changed after posting."] },
      { id: "calculator-scope", heading: "Compare the two repayment approaches", paragraphs: ["Enter the original loan amount, annual rate and tenure in the Home Loan EMI Calculator, then open Explore home loan prepayments. Enter the one-time amount and the month counted from the original loan start. Select Keep EMI, reduce tenure or Reduce EMI, retain remaining tenure. Compare estimated interest saved, revised tenure and the monthly schedule. The tenure-reduction option also accepts recurring monthly extra payments; the EMI-reduction option models a one-time payment only.", "For an illustration, consider ₹50 lakh at a constant 8.5% for 20 years, with ₹1 lakh paid after the twelfth EMI. The original EMI is approximately ₹43,391. Keeping that EMI gives a modeled tenure of 229 months and interest savings of approximately ₹3,82,265. Reducing the EMI gives a revised monthly payment of approximately ₹42,506 for the remaining 228 months and interest savings of approximately ₹1,01,882.", "Use these estimates to compare the trade-off between monthly cash flow and total interest, not as a promise of lender treatment. The model assumes a constant rate, monthly interest and extra principal after the regular payment. It excludes charges, taxes and lender-specific recalculation rules."], callout: { title: "Try your own prepayment scenario", text: [{ text: "Open the " }, { text: "Home Loan EMI Calculator", link: { kind: "calculator", slug: "home-loan" } }, { text: " and expand Explore home loan prepayments. Use the same original loan inputs and one-time amount in both modes for a meaningful comparison." }] } },
    ],
    faq: [
      { question: "Does a part-prepayment always reduce the tenure?", answer: "No. The lender may reduce tenure, reduce EMI, or apply another permitted treatment according to its terms and the available borrower instruction. Ask for the revised schedule." },
      { question: "Is home-loan prepayment always free?", answer: "No blanket statement covers every loan. Current RBI protections apply to specified cases, while fixed, dual-rate or otherwise excluded loans can follow different terms. Check the sanction letter, KFS, agreement and current lender instructions." },
    ],
    references: [
      { title: "Housing Loans — FAQs", publisher: "Reserve Bank of India", url: "https://rbi.org.in/CommonPerson/english/scripts/FAQs.aspx?Id=701", sourceType: "official", accessedAt: "2026-08-16" },
      { title: "FAQs on Reset of Floating Interest Rate on EMI-based Personal Loans", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/commonman/Upload/English/FAQs/PDFs/FAQRFIR10012025.pdf", sourceType: "official", accessedAt: "2026-08-16" },
      { title: "Reserve Bank of India (Pre-payment Charges on Loans) Directions, 2025", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12878&Mode=0", sourceType: "official", accessedAt: "2026-08-16" },
      { title: "Key Facts Statement (KFS) for Loans & Advances", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12663&Mode=0", sourceType: "official", accessedAt: "2026-08-16" },
    ],
  },
  {
    title: "Personal Loan EMI Explained: Interest, Tenure and Total Repayment",
    slug: "personal-loan-emi-explained",
    description: "How to read a personal-loan EMI, total interest and scheduled repayment under the calculator's reducing-balance assumptions.",
    category: "loans",
    publishedAt: "2026-08-20",
    updatedAt: "2026-11-24",
    readingTime: "8 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "personal-loan",
    calculatorGuideRole: "core",
    relatedCalculators: [],
    relatedArticles: ["personal-loan-tenure-comparison", "personal-loan-calculator-vs-lender-quote", "home-loan-emi-calculation"],
    sections: [
      {
        id: "read-results-together",
        heading: "Read the EMI and total repayment together",
        paragraphs: [
          "Suppose you need to borrow ₹3 lakh for a household expense. Before accepting a personal loan, check how much you would repay each month and how much interest you would pay overall. Your estimated EMI depends on the amount borrowed, annual interest rate and repayment period. The monthly payment matters for cash flow, while total interest and total scheduled repayment show the modeled cost over the full tenure.",
          "The ArthaSiddhi Personal Loan Calculator applies one constant annual rate to a regular monthly reducing-balance schedule. It estimates a repayment scenario; it is not a lender quote, sanction, approval or eligibility decision.",
        ],
      },
      {
        id: "inputs-and-results",
        heading: "What the calculator inputs and results mean",
        list: [
          "Principal: the loan amount entered for the calculation.",
          "Annual interest rate: the constant entered rate used across the modeled tenure.",
          "Tenure: the number of years converted into regular monthly instalments.",
          "Monthly EMI: the modeled monthly payment containing principal and interest.",
          "Total interest: the interest accumulated across the modeled repayment schedule.",
          "Total payment: principal plus modeled interest, not necessarily the full all-in borrowing cost.",
        ],
      },
      {
        id: "worked-example",
        heading: "Worked example: ₹5 lakh at an illustrative 12% for five years",
        paragraphs: [
          "For a principal of ₹5,00,000, an illustrative constant annual rate of 12% and a 60-month tenure, the approved loan engine produces:",
          "The ₹11,122.22 EMI is the regular modeled payment. The ₹6,67,333.43 total is principal plus interest in this schedule; it does not automatically include processing fees, insurance, taxes, charges or financed add-ons.",
        ],
        table: {
          caption: "Engine-generated personal-loan repayment estimate",
          headers: ["Principal", "Illustrative annual rate", "Tenure", "Monthly EMI", "Total interest", "Total scheduled repayment"],
          rows: [["₹5,00,000.00", "12%", "5 years", "₹11,122.22", "₹1,67,333.43", "₹6,67,333.43"]],
        },
      },
      {
        id: "reducing-balance",
        heading: "The schedule uses a monthly reducing balance",
        paragraphs: [
          "Each month, interest is calculated on the principal still outstanding. The rest of that month's EMI reduces principal, so the interest and principal portions change even when the regular EMI stays similar.",
          [
            { text: "This guide focuses on interpreting a personal-loan result. For the detailed generic formula derivation and amortization mathematics, see " },
            { text: "How Home Loan EMI Is Calculated", link: { kind: "article", slug: "home-loan-emi-calculation" } },
            { text: "." },
          ],
        ],
      },
      {
        id: "tenure-trade-off",
        heading: "A shorter or longer tenure changes both figures",
        paragraphs: [
          "With the principal and rate unchanged, fewer instalments usually produce a higher EMI and less scheduled interest. More instalments usually lower the EMI but keep the balance outstanding for longer, increasing scheduled interest.",
          [
            { text: "The " },
            { text: "personal-loan tenure comparison", link: { kind: "article", slug: "personal-loan-tenure-comparison" } },
            { text: " applies that trade-off to two-, three- and five-year scenarios without identifying one tenure as suitable for everyone." },
          ],
        ],
      },
      {
        id: "limitations",
        heading: "What the calculator does not determine",
        paragraphs: [
          "The model assumes a constant rate and regular monthly repayments. It does not model variable-rate changes, payment-date differences, missed payments, prepayment, flat-rate interest or lender-specific accrual methods.",
          "It also excludes processing fees, insurance, taxes and charges, financed add-ons, and APR or effective borrowing cost. It does not use income, existing obligations, FOIR, credit score, age, employment or lender policy to determine affordability, eligibility, sanction or approval.",
          [
            { text: "Read " },
            { text: "why a calculator estimate may differ from a lender quote", link: { kind: "article", slug: "personal-loan-calculator-vs-lender-quote" } },
            { text: ", or enter a controlled scenario in the " },
            { text: "Personal Loan EMI Calculator", link: { kind: "calculator", slug: "personal-loan" } },
            { text: "." },
          ],
        ],
      },
    ],
    faq: [
      { question: "Does the calculator's total repayment include every borrowing cost?", answer: "No. It adds modeled interest to principal but does not automatically include processing fees, insurance, taxes, charges, add-ons or APR effects." },
      { question: "Does a Personal Loan EMI estimate mean the loan will be approved?", answer: "No. The calculator does not assess eligibility, credit profile, sanction terms or lender approval policy." },
      { question: "Is 12% a current Personal Loan rate?", answer: "No. It is an illustrative constant input used only for the worked example, not a current, typical, best or guaranteed offered rate." },
    ],
  },
  {
    title: "Personal Loan Tenure: Shorter vs Longer Repayment",
    slug: "personal-loan-tenure-comparison",
    description: "Compare how two-, three- and five-year personal-loan tenures change EMI, total interest and scheduled repayment at the same inputs.",
    category: "loans",
    publishedAt: "2026-08-20",
    updatedAt: "2026-11-24",
    readingTime: "7 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "personal-loan",
    calculatorGuideRole: "supporting",
    calculatorDiscoveryPriority: 100,
    relatedCalculators: [],
    relatedArticles: ["personal-loan-emi-explained", "personal-loan-calculator-vs-lender-quote"],
    sections: [
      {
        id: "answer",
        heading: "Tenure changes the monthly payment and scheduled interest",
        paragraphs: [
          "If you are borrowing ₹5 lakh, choosing between two years and five years affects both your monthly budget and the total cost. For the same principal and positive rate, a shorter tenure generally requires a higher EMI but leaves less time for interest to accumulate. A longer tenure usually lowers the EMI and increases total scheduled interest.",
          "That is a mathematical comparison, not an affordability, eligibility or suitability assessment. The calculator does not know a borrower's income, existing obligations, FOIR, credit profile, age, employment or lender policy.",
        ],
      },
      {
        id: "comparison",
        heading: "Two, three and five years compared",
        paragraphs: [
          "Each row keeps the principal at ₹5,00,000 and uses the same illustrative constant annual rate of 12%. It assumes monthly reducing-balance interest, regular monthly repayments, no prepayment and no fees or charges.",
        ],
        table: {
          caption: "Engine-generated short-tenure personal-loan comparison",
          headers: ["Tenure", "Monthly EMI", "Total interest", "Total scheduled repayment"],
          rows: [
            ["2 years", "₹23,536.74", "₹64,881.67", "₹5,64,881.67"],
            ["3 years", "₹16,607.15", "₹97,857.58", "₹5,97,857.58"],
            ["5 years", "₹11,122.22", "₹1,67,333.43", "₹6,67,333.43"],
          ],
        },
      },
      {
        id: "interpretation",
        heading: "The lower EMI comes with a longer schedule",
        paragraphs: [
          "In this controlled example, extending repayment from two to five years reduces the displayed EMI from ₹23,536.74 to ₹11,122.22. Total scheduled interest rises from ₹64,881.67 to ₹1,67,333.43 because principal remains outstanding across more months.",
          "Changing the principal or rate changes the comparison. The 12% input is illustrative and is not a current market rate, typical lender rate, best available rate or guaranteed offer.",
        ],
      },
      {
        id: "no-universal-tenure",
        heading: "The table does not identify one universally best tenure",
        paragraphs: [
          "A higher or lower modeled EMI does not establish what is affordable or safe for a particular borrower, and the table cannot predict eligibility or approval. Compare the arithmetic, then use the lender's actual offer and your own obligations for any real borrowing decision.",
          [
            { text: "Return to " },
            { text: "Personal Loan EMI Explained", link: { kind: "article", slug: "personal-loan-emi-explained" } },
            { text: ", review possible " },
            { text: "lender-quote differences", link: { kind: "article", slug: "personal-loan-calculator-vs-lender-quote" } },
            { text: ", or compare another short tenure in the " },
            { text: "Personal Loan EMI Calculator", link: { kind: "calculator", slug: "personal-loan" } },
            { text: "." },
          ],
        ],
      },
    ],
    faq: [
      { question: "Does a longer Personal Loan tenure always cost less?", answer: "No. It commonly lowers the EMI for the same principal and rate, but scheduled interest can rise because repayment runs for more months." },
      { question: "Does this comparison show which tenure I can afford?", answer: "No. It compares calculator outputs and does not assess income, obligations, eligibility or lender approval." },
      { question: "Is the 12% example a lender rate recommendation?", answer: "No. It is an illustrative constant input, not a current rate claim or recommendation." },
    ],
  },
  {
    title: "Why a Personal Loan Calculator Estimate May Differ From a Lender Quote",
    slug: "personal-loan-calculator-vs-lender-quote",
    description: "Why a personal-loan EMI estimate may not match a lender quote, sanction terms, net disbursement or all-in borrowing cost.",
    category: "loans",
    publishedAt: "2026-08-20",
    updatedAt: "2026-11-24",
    readingTime: "7 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "personal-loan",
    calculatorGuideRole: "supporting",
    calculatorDiscoveryPriority: 50,
    relatedCalculators: [],
    relatedArticles: ["personal-loan-emi-explained", "personal-loan-tenure-comparison"],
    references: [
      { title: "Key Facts Statement (KFS) for Loans & Advances", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=12663&Mode=0", sourceType: "official", accessedAt: "2026-08-20" },
    ],
    sections: [
      {
        id: "answer",
        heading: "A calculator scenario and a lender quote serve different purposes",
        paragraphs: [
          "You might calculate an EMI online and then receive a different figure from your bank. The Personal Loan EMI Calculator estimates payments using the amount, constant annual rate and tenure you enter, under a standard monthly reducing-balance schedule. A lender quote or sanction document can use applicant-specific terms and include costs outside that schedule.",
          "Calculator estimate does not equal lender quote. A calculator result is also not a sanction, approval or eligibility decision, and it does not predict the rate or amount a lender may offer.",
        ],
      },
      {
        id: "baseline",
        heading: "Start by comparing the same principal, rate and tenure",
        paragraphs: [
          "For ₹5,00,000 at an illustrative constant 12% for 60 months, the calculator estimates an EMI of ₹11,122.22, total interest of ₹1,67,333.43 and total scheduled repayment of ₹6,67,333.43. These are engine-generated principal-and-interest figures, not a simulated lender quotation.",
          "Before investigating a difference, confirm that the lender document uses the same sanctioned principal, offered rate and number of instalments as the calculator inputs.",
        ],
      },
      {
        id: "inputs-can-differ",
        heading: "The lender may be using different inputs",
        list: [
          "Sanctioned amount may differ from the amount requested or entered.",
          "The offered interest rate may be applicant-specific.",
          "The contractual tenure or first instalment period may differ.",
          "Payment dates and product-specific interest-accrual conventions may affect the schedule.",
          "Lender rounding may create small differences between displayed instalments and totals.",
        ],
      },
      {
        id: "costs-outside-model",
        heading: "Some borrowing costs sit outside the calculator",
        paragraphs: [
          "Processing fees, insurance or other add-ons, applicable taxes and charges, and deductions from disbursement are not included in the calculator's principal-and-interest total. If a charge is financed, the contractual amount used for repayment may also differ from the cash received.",
          "APR or effective borrowing cost is not calculated by this tool. Review the lender's Key Facts Statement, sanction letter, repayment schedule and agreement for the applicable all-in disclosures and terms. Do not assume every lender applies or presents each item identically.",
        ],
      },
      {
        id: "not-modeled",
        heading: "The estimate does not reproduce every contractual event",
        paragraphs: [
          "The engine does not model variable-rate changes, missed payments, prepayment, flat-rate interest, lender-specific accrual methods or revised schedules. It therefore cannot calculate foreclosure savings, a revised EMI or a revised tenure.",
          "A difference does not by itself mean either figure is an error. First align the inputs, then identify fees, deductions, dates and contractual treatments that the simplified model excludes.",
        ],
      },
      {
        id: "compare-documents",
        heading: "Compare the estimate with the lender's documents",
        paragraphs: [
          [
            { text: "Use the " },
            { text: "Personal Loan EMI Calculator", link: { kind: "calculator", slug: "personal-loan" } },
            { text: " for a consistent principal-and-interest baseline. Read " },
            { text: "Personal Loan EMI Explained", link: { kind: "article", slug: "personal-loan-emi-explained" } },
            { text: " for the model assumptions, or compare the effect of " },
            { text: "shorter and longer tenures", link: { kind: "article", slug: "personal-loan-tenure-comparison" } },
            { text: "." },
          ],
        ],
      },
    ],
    faq: [
      { question: "Why can the amount received be lower than the sanctioned amount?", answer: "A lender may deduct applicable fees, taxes, insurance or other documented charges before disbursement. The calculator does not model those deductions." },
      { question: "Does the calculator show APR or effective borrowing cost?", answer: "No. It calculates principal and interest under its repayment assumptions and does not incorporate every fee or charge used in an all-in cost measure." },
      { question: "Can the calculator predict approval or the rate I will receive?", answer: "No. It does not assess eligibility, credit profile, lender policy, sanction amount or offered rate." },
    ],
  },
  {
    title: "Car Loan Cost Guide: Loan Amount, EMI, Interest and Total Repayment",
    slug: "car-loan-cost-guide",
    description: "How to read a car-loan principal, EMI, interest, total scheduled repayment and amortization estimate in a vehicle-financing scenario.",
    category: "loans",
    publishedAt: "2026-08-21",
    updatedAt: "2026-11-24",
    readingTime: "7 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "car-loan",
    calculatorGuideRole: "core",
    relatedCalculators: [],
    relatedArticles: ["car-loan-down-payment-and-loan-amount", "car-loan-on-road-price-vs-loan-amount", "home-loan-emi-calculation"],
    sections: [
      {
        id: "read-the-estimate",
        heading: "Read the financed amount and repayment results together",
        paragraphs: [
          "If a car costs ₹10 lakh on the road and you pay ₹2 lakh upfront toward that price, you may need to finance the remaining ₹8 lakh, assuming no other costs or adjustments. The calculator starts with the amount borrowed, not the full vehicle price. Enter the actual loan amount you want to test, then read its monthly EMI alongside total interest and total scheduled repayment.",
          "The entered annual interest rate and tenure determine the repayment schedule under the calculator's assumptions. The result is an estimate for those inputs, not an affordability assessment, lender offer, sanction, approval or eligibility decision.",
        ],
      },
      {
        id: "inputs-and-results",
        heading: "What the inputs and results mean",
        list: [
          "Loan principal: the amount entered for financing and repayment modeling.",
          "Annual interest rate: the illustrative or offer-specific rate entered by the user.",
          "Tenure: the number of years converted into monthly instalments.",
          "Monthly EMI: the scheduled monthly principal-and-interest payment under the model.",
          "Total interest: the interest accumulated across the modeled schedule.",
          "Total scheduled repayment: principal plus modeled interest over the full tenure.",
        ],
      },
      {
        id: "worked-example",
        heading: "Worked example: ₹8 lakh at an illustrative 9% for five years",
        paragraphs: [
          "For a ₹8,00,000 principal, an illustrative entered annual rate of 9% and a five-year tenure of 60 months, the calculator produces the following monthly reducing-balance estimate. The 9% input is an assumption for this example, not a current, typical, market, best or available lender rate.",
        ],
        table: {
          caption: "Illustrative ₹8 lakh car-loan schedule at 9% for 60 months",
          headers: ["Loan amount", "Annual rate", "Tenure", "Monthly EMI", "Total interest", "Total repayment"],
          rows: [["₹8,00,000.00", "9%", "5 years / 60 months", "₹16,606.68", "₹1,96,401.05", "₹9,96,401.05"]],
        },
      },
      {
        id: "reducing-balance",
        heading: "How reducing balance and amortization affect the schedule",
        paragraphs: [
          "The calculator uses monthly reducing-balance interest. Each EMI contains interest on the outstanding principal and a principal component; as principal is repaid, later interest is calculated on a lower balance when the inputs remain unchanged.",
          [
            { text: "The amortization schedule shows that changing split and the balance remaining after each payment. For the detailed generic mathematics, see " },
            { text: "How Home Loan EMI Is Calculated", link: { kind: "article", slug: "home-loan-emi-calculation" } },
            { text: "; this guide keeps the focus on interpreting a vehicle-financing scenario." },
          ],
        ],
      },
      {
        id: "vehicle-cost-and-principal",
        heading: "Vehicle cost is not automatically the loan principal",
        paragraphs: [
          [
            { text: "A borrower contribution can reduce the amount requiring finance, while insurance, accessories or other transaction amounts may be handled separately or added to financing. Start with " },
            { text: "Car Loan Down Payment and Loan Amount", link: { kind: "article", slug: "car-loan-down-payment-and-loan-amount" } },
            { text: ", then use " },
            { text: "Car Loan On-Road Price vs Loan Amount", link: { kind: "article", slug: "car-loan-on-road-price-vs-loan-amount" } },
            { text: " to reconcile the acquisition cost with the principal being modeled." },
          ],
        ],
      },
      {
        id: "calculator-boundary",
        heading: "What the calculator accepts and what it leaves outside",
        paragraphs: [
          "The Car Loan calculator accepts only loan amount, annual interest rate and tenure. It does not directly accept or calculate ex-showroom price, on-road price, down payment, registration charges, road tax, insurance, accessories, processing fees or financed add-ons.",
          "It also does not calculate APR or effective borrowing cost, prepayment, balloon or residual value, flat-rate interest, eligibility, approval or sanction. It assumes a constant annual rate, monthly reducing-balance interest and regular monthly repayments; actual payment dates, rounding, fees and contractual terms can differ.",
        ],
        callout: {
          title: "Model the principal you intend to finance",
          text: [
            { text: "Enter that amount, rate and tenure in the " },
            { text: "Car Loan EMI Calculator", link: { kind: "calculator", slug: "car-loan" } },
            { text: "." },
          ],
        },
      },
    ],
    faq: [
      { question: "Is the vehicle's on-road price the amount I should enter?", answer: "Not necessarily. Enter the loan principal being modeled after identifying the borrower contribution and how transaction components are treated. The calculator does not derive principal from an on-road price." },
      { question: "Does the result include fees or insurance?", answer: "No. The calculator models principal and interest for the entered amount, rate and tenure. It does not automatically add fees, insurance, taxes, accessories or other transaction costs." },
      { question: "Does the calculator determine approval or affordability?", answer: "No. It does not assess affordability, eligibility, creditworthiness, approval, sanction terms or the rate a lender may offer." },
    ],
  },
  {
    title: "Car Loan Down Payment and Loan Amount",
    slug: "car-loan-down-payment-and-loan-amount",
    description: "How vehicle cost and an upfront contribution can translate into an amount requiring finance before using the Car Loan calculator.",
    category: "loans",
    publishedAt: "2026-08-21",
    updatedAt: "2026-11-24",
    readingTime: "6 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "car-loan",
    calculatorGuideRole: "supporting",
    calculatorDiscoveryPriority: 100,
    relatedCalculators: [],
    relatedArticles: ["car-loan-cost-guide", "car-loan-on-road-price-vs-loan-amount"],
    sections: [
      {
        id: "planning-bridge",
        heading: "Work out the principal before using the calculator",
        paragraphs: [
          "To estimate how much you need to borrow for a car, subtract your upfront contribution toward the vehicle price from that price. This gives an approximate amount requiring finance, before any other costs or adjustments. This subtraction happens outside the Car Loan calculator: the calculator has no vehicle-price or down-payment input and expects the resulting loan principal to be entered directly.",
          "The relationship is approximate because the actual financed amount can depend on which costs are included, which amounts are paid upfront and the principal ultimately sanctioned. It does not predict a lender offer, approval or eligibility.",
        ],
      },
      {
        id: "subtraction-example",
        heading: "Illustrative subtraction: ₹10 lakh minus ₹2 lakh",
        paragraphs: [
          "Suppose the illustrative vehicle amount is ₹10,00,000 and the upfront contribution is ₹2,00,000. The transparent planning arithmetic is ₹10,00,000 − ₹2,00,000 = ₹8,00,000, so ₹8,00,000 is the illustrative amount requiring finance before considering any differently treated transaction costs.",
          "This ₹8,00,000 is not a guaranteed sanctioned principal. Confirm the actual financed amount from the transaction documents and enter that principal directly in the calculator.",
        ],
        table: {
          caption: "Illustrative planning arithmetic performed outside the calculator",
          headers: ["Vehicle amount", "Upfront contribution", "Amount requiring finance"],
          rows: [["₹10,00,000", "₹2,00,000", "₹8,00,000"]],
        },
      },
      {
        id: "engine-example",
        heading: "Model the resulting principal",
        paragraphs: [
          "After entering ₹8,00,000 as principal with an illustrative 9% annual rate and a five-year tenure, the monthly reducing-balance engine estimates an EMI of ₹16,606.68, total interest of ₹1,96,401.05 and total scheduled repayment of ₹9,96,401.05. The rate is only an entered assumption, not a current lender-rate claim.",
          "A different upfront contribution changes the principal produced by the outside subtraction. All else equal, entering a lower principal changes the EMI and scheduled interest, but this comparison does not identify an ideal contribution or decide affordability.",
        ],
      },
      {
        id: "why-actual-can-differ",
        heading: "Why the actual financed principal can differ",
        list: [
          "Some insurance, accessories, add-ons, taxes, registration charges or fees may be paid upfront, financed or handled separately.",
          "A lender may sanction a principal different from the planning amount.",
          "A dealer document and lender document may group transaction components differently.",
          "The offered rate, payment dates and contractual schedule can differ from the illustrative assumptions.",
        ],
      },
      {
        id: "next-step",
        heading: "Carry the principal into the calculator",
        paragraphs: [[
          { text: "Read the " },
          { text: "Car Loan Cost Guide", link: { kind: "article", slug: "car-loan-cost-guide" } },
          { text: " to interpret the results and " },
          { text: "Car Loan On-Road Price vs Loan Amount", link: { kind: "article", slug: "car-loan-on-road-price-vs-loan-amount" } },
          { text: " to identify cost components before entering the principal in the " },
          { text: "Car Loan EMI Calculator", link: { kind: "calculator", slug: "car-loan" } },
          { text: "." },
        ]],
      },
    ],
    faq: [
      { question: "Does the Car Loan calculator have a down-payment input?", answer: "No. Work out an illustrative amount requiring finance outside the calculator, then enter the loan principal directly." },
      { question: "Does a larger upfront contribution guarantee a particular loan amount?", answer: "No. It changes the planning arithmetic, but the actual sanctioned and financed principal depends on the transaction and lender terms." },
      { question: "Is there an ideal down-payment percentage?", answer: "This article does not recommend a percentage or assess affordability. It explains how to translate an upfront contribution into a principal for a controlled calculator scenario." },
    ],
  },
  {
    title: "Car Loan On-Road Price vs Loan Amount",
    slug: "car-loan-on-road-price-vs-loan-amount",
    description: "Why a vehicle's ex-showroom or on-road cost can differ from the principal entered into a Car Loan calculator.",
    category: "loans",
    publishedAt: "2026-08-21",
    updatedAt: "2026-11-24",
    readingTime: "6 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: "car-loan",
    calculatorGuideRole: "supporting",
    calculatorDiscoveryPriority: 50,
    relatedCalculators: [],
    relatedArticles: ["car-loan-cost-guide", "car-loan-down-payment-and-loan-amount"],
    sections: [
      {
        id: "three-different-numbers",
        heading: "Vehicle price, on-road cost and loan principal are different concepts",
        paragraphs: [
          "When a dealer advertises a car at ₹8 lakh ex-showroom, the final on-road price may be higher because of costs such as registration and insurance. Neither price automatically tells you how much you need to borrow. On-road cost can contain additional transaction components, while the financed principal depends on the borrower contribution and how each component is treated.",
          "The Car Loan calculator models only the principal entered by the user. It does not calculate a vehicle price, build an on-road amount or decide which costs a lender will finance.",
        ],
      },
      {
        id: "cost-components",
        heading: "Additional components do not all receive the same treatment",
        paragraphs: [
          "Registration charges, road tax, insurance, accessories, processing fees and other applicable amounts may contribute to the acquisition cost, but this article does not publish current percentages or fee schedules. The treatment depends on the transaction and documents.",
          "Do not assume every component is financed. Some amounts may be paid upfront, some may be included in principal and others may remain separate. Use the actual documented financed amount when modeling repayment.",
        ],
      },
      {
        id: "contribution-and-financing",
        heading: "Borrower contribution changes the financing requirement",
        paragraphs: [[
          { text: "An upfront contribution can reduce the amount requiring finance, but the result remains planning arithmetic until the transaction terms are known. " },
          { text: "Car Loan Down Payment and Loan Amount", link: { kind: "article", slug: "car-loan-down-payment-and-loan-amount" } },
          { text: " demonstrates the subtraction outside the calculator." },
        ]],
      },
      {
        id: "reconcile-principal",
        heading: "Reconcile the amount before calculating EMI",
        list: [
          "Identify the vehicle amount and any additional acquisition-cost components.",
          "Identify what will be paid upfront by the borrower.",
          "Check which insurance, accessories, add-ons, charges or other amounts are included in the financed principal, if any.",
          "Use the actual sanctioned or financed principal from the applicable documents when available.",
          "Enter only that principal, along with the rate and tenure being modeled, into the calculator.",
        ],
      },
      {
        id: "calculator-use",
        heading: "Use the calculator as a principal-and-interest model",
        paragraphs: [
          "The result is a monthly reducing-balance estimate for the entered principal, annual rate and tenure. It excludes APR or effective borrowing cost and does not determine fees, prepayment effects, balloon or residual value, flat-rate interest, eligibility, approval, sanction, affordability or the rate offered.",
        ],
        callout: {
          title: "Model the reconciled principal",
          text: [
            { text: "Use the " },
            { text: "Car Loan EMI Calculator", link: { kind: "calculator", slug: "car-loan" } },
            { text: ", then read the " },
            { text: "Car Loan Cost Guide", link: { kind: "article", slug: "car-loan-cost-guide" } },
            { text: " to interpret its EMI, interest and repayment outputs." },
          ],
        },
      },
    ],
    faq: [
      { question: "Is on-road price always the financed loan amount?", answer: "No. Borrower contribution and the treatment of insurance, accessories, charges and other components can make the financed principal different." },
      { question: "Does the calculator add registration, road tax or insurance?", answer: "No. It accepts a loan principal directly and does not construct an on-road price or automatically add transaction components." },
      { question: "Can the calculator tell which add-ons a lender will finance?", answer: "No. Check the applicable transaction and lender documents, then enter the principal you intend to model." },
    ],
  },
  {
    title: "How Much House Can I Afford?",
    slug: "how-much-house-can-i-afford",
    description: "How much house can you afford in India? Learn how income, existing EMIs, savings, down payment and purchase costs affect your home-buying budget.",
    category: "loans",
    publishedAt: "2026-09-30",
    updatedAt: "2026-12-31",
    readingTime: "7 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: null,
    calculatorGuideRole: null,
    relatedCalculators: ["home-affordability", "home-loan"],
    relatedArticles: ["home-loan-guide", "home-loan-tenure-comparison", "home-loan-emi-calculation", "when-home-loan-emi-starts"],
    sections: [
      {
        id: "affordability-eligibility-and-emi",
        heading: "Start with a property budget your household can carry",
        paragraphs: [
          "Buying a house is a major financial decision. Before choosing a property, check how much you can comfortably spend based on your monthly income, existing EMIs, savings, down payment and everyday expenses. Remember to keep money aside for emergencies and other important goals. Your affordable property budget may be different from the loan amount a bank is willing to approve.",
          "For example, if your household takes home ₹80,000 each month and already pays ₹15,000 in EMIs, you have ₹65,000 before living expenses, savings and other commitments. That does not mean you can afford a ₹65,000 home-loan EMI. Keep three different questions separate from the beginning:",
        ],
        list: [
          "Personal affordability: your household's planning judgment about income, expenses, existing obligations, retained liquidity, goals and uncertainty.",
          "Lender eligibility: the amount and terms a lender may approve under its assessment, policies and applicable requirements.",
          "Mathematical EMI projection: the payment produced by a chosen principal, interest rate and tenure under the model's assumptions.",
        ],
        callout: { title: "Approval and an EMI estimate are not a household budget", text: "A lender's willingness to lend does not establish personal affordability. An EMI that fits today's monthly surplus does not establish that the upfront purchase costs and future commitments are manageable." },
      },
      {
        id: "usable-cash",
        heading: "Start with the cash you can actually use",
        paragraphs: [
          "List savings that will actually be available when payments fall due. Keep money needed for other purposes separate, rather than treating every account balance as a down payment.",
          "Available savings minus liquidity and reserves intentionally retained, minus other near-term commitments, minus purchase-related costs paid separately equals cash potentially available toward the property price. This is a planning framework, not a regulatory formula.",
          [{ text: "Decide what " }, { text: "liquidity to retain before choosing a property", link: { kind: "article", slug: "emergency-fund-before-home-loan" } }, { text: ". Consider how you would meet essential spending during an income interruption and how quickly you could access that money. There is no emergency-fund amount prescribed here. Money reserved for education, healthcare or another near-term commitment is not also available for the purchase." }],
          "Count each reservation once. If a repair budget is already included among separate purchase costs, do not subtract it again as another commitment. Increasing your own contribution reduces the financing gap, but also leaves less cash available afterwards.",
        ],
      },
      {
        id: "costs-beyond-price",
        heading: "The quoted property price is not the entire cash plan",
        paragraphs: [
          "Check which costs apply to the specific transaction: stamp duty, registration-related costs, lender charges, and legal, technical or other transaction-related fees. Ask for itemised amounts and payment dates rather than estimating them from a blanket percentage. Not every charge applies to every purchase.",
          "Separately allow for the moving, setup and repair work you actually expect. Distinguish work needed before moving in from purchases that can wait. These are buyer-specific planning allowances, not standard transaction charges.",
          "For a ready-to-move-in home, check the actual possession and handover date, resale-related repairs and when you can stop paying rent. For an under-construction home, map the builder\'s construction-linked instalments, likely loan disbursements, possession uncertainty and any continued rent. Tax treatment can also differ: GST may apply to qualifying under-construction purchases, while GST on the sale of a completed property generally does not apply where the entire sale consideration is received after the required completion certificate or first occupation, whichever is earlier. Confirm the project\'s status, transaction documents and applicable taxes with qualified advisers; stamp duty and registration costs need separate checks in either case.",
          [{ text: "Write down what the quoted price includes, " }, { text: "what is payable separately", link: { kind: "article", slug: "home-buying-costs-beyond-property-price" } }, { text: " and when each payment is due. Do not count the same cost twice or assume a loan will cover it. A budget can look workable in total while leaving a cash shortfall at an earlier payment date." }],
        ],
      },
      {
        id: "monthly-cash-flow",
        heading: "Examine the monthly cash flow after purchase",
        paragraphs: [
          "Use regular household income available for spending, rather than gross salary alone. Separate dependable income from bonuses or variable receipts, and consider whether both incomes in a two-income household are likely to continue. A strong recent month may not represent a normal year.",
          "During construction, some loan arrangements require pre-EMI interest on amounts already disbursed, while others may require regular EMIs or different payments. If monthly rent is ₹20,000 and the current pre-EMI interest payment is ₹15,000, the household must temporarily carry ₹35,000 each month before other living costs and commitments. This is only an illustration: pre-EMI amounts can change as disbursements increase, and pre-EMI ordinarily does not repay principal. Check the lender\'s written schedule and the builder\'s payment milestones; do not assume the full EMI starts only after possession.",
          "Build a post-purchase spending plan with the following commitments visible:",
          "For a hypothetical Indian household, monthly spendable income of ₹1,20,000 minus existing EMIs of ₹15,000, living expenses of ₹45,000 and ₹25,000 for ongoing goals, estimated ownership costs and a household-selected buffer leaves an illustrative housing EMI budget: ₹1,20,000 − ₹15,000 − ₹45,000 − ₹25,000 = ₹35,000. These are assumed household amounts, not a universal affordability rule, regulatory limit or lender approval calculation. Recheck whether the remaining payment budget feels comfortable under the stress questions below.",
        ],
        list: [
          "Essential living expenses, dependants' needs and existing EMIs or other debt payments.",
          "Recurring commitments, including anticipated home maintenance and other ongoing ownership costs.",
          "Savings and investments for goals you intend to continue funding.",
          "Foreseeable obligations, including irregular annual bills and any period of overlapping rent and home payments.",
          "Room for spending changes, income variability and expenses you cannot yet predict.",
        ],
        table: { caption: "Hypothetical monthly household worksheet", headers: ["Monthly item", "Amount"], rows: [["Spendable household income", "₹1,20,000"], ["Less: existing EMIs", "₹15,000"], ["Less: living expenses", "₹45,000"], ["Less: ongoing goals, estimated ownership costs and household-selected buffer", "₹25,000"], ["Remaining illustrative housing EMI budget", "₹35,000"]] },
        callout: { title: "Why the calculator shows ₹33,000 instead of ₹35,000", text: [{ text: "Try the " }, { text: "Home Affordability Calculator", link: { kind: "calculator", slug: "home-affordability" } }, { text: " with ₹1,20,000 take-home income, ₹15,000 in existing EMIs and ₹70,000 for monthly expenses and savings (₹45,000 + ₹25,000). The worksheet leaves ₹35,000. With the calculator’s default EMI-to-income setting, the limit for all EMIs together is ₹48,000. Subtract the existing ₹15,000 and the new EMI is limited to ₹33,000. The calculator uses the lower amount. The limit is adjustable. It does not determine lender eligibility. Check which savings goals you would have to cut if you took on a larger EMI." }] },
      },
      {
        id: "price-contribution-and-borrowing",
        heading: "Connect the property price to the borrowing required",
        paragraphs: [
          [{ text: "For each candidate property price, subtract the " }, { text: "own contribution you plan to put toward that price", link: { kind: "article", slug: "home-loan-down-payment" } }, { text: ". The difference is the amount that may need financing. Keep separately paid costs outside this subtraction; they have already reduced the cash available for your contribution." }],
          "This arithmetic identifies a financing requirement, not a sanction. The lender's assessment can depend on your borrower profile, repayment capacity, the property and applicable rules and policies. Confirm the actual amount offered and which components can be financed; do not assume every price component or transaction cost is covered.",
          "Try a lower and a higher candidate price using the same retained-cash plan. Record the own contribution, separate costs, financing gap and eventual EMI estimate for each. If the required borrowing is unavailable, or its payments displace essential commitments, revisit the price range, timing or contribution rather than assuming the gap will resolve itself.",
          "For the same hypothetical household, assume ₹20,00,000 of available savings, ₹5,00,000 of emergency liquidity deliberately retained and ₹3,00,000 reserved for separately paid transaction, moving and setup costs, with no other near-term commitments in this example. Funds remaining for the down payment are ₹20,00,000 − ₹5,00,000 − ₹3,00,000 = ₹12,00,000. At an illustrative candidate property price of ₹50,00,000, required borrowing is ₹50,00,000 − ₹12,00,000 = ₹38,00,000.",
          "The ₹3,00,000 cost allowance is hypothetical, not a fixed amount or rate for stamp duty, registration, taxes, lender fees or other charges. Replace it with the costs and payment dates applicable to the actual purchase. The ₹38,00,000 financing gap assumes neither a lender's loan-to-value ratio nor approval criteria; the lender may offer a different amount or decline the application. Do not subtract the separate costs again from the down payment.",
        ],
        table: { caption: "Hypothetical purchase-cash and borrowing worksheet", headers: ["Purchase item", "Amount"], rows: [["Total available savings", "₹20,00,000"], ["Less: emergency liquidity retained", "₹5,00,000"], ["Less: separately paid transaction, moving and setup costs", "₹3,00,000"], ["Remaining funds for down payment", "₹12,00,000"], ["Candidate property price", "₹50,00,000"], ["Borrowing required after down payment", "₹38,00,000"]] },
      },
      {
        id: "stress-test",
        heading: "Test what happens when the plan is disrupted",
        paragraphs: [
          "Before settling on the upper end of your search range, work through changes that would matter to your household. Choose scenarios relevant to your work, dependants and commitments; these questions do not produce a pass/fail score.",
        ],
        list: [
          "If borrowing costs rise, where would the extra payment come from?",
          "If income temporarily falls, which commitments would still need to be paid and from what money?",
          "If a major unexpected expense occurs soon after purchase, what cash would remain accessible?",
          "Would the household retain meaningful liquidity, or would the purchase consume nearly all liquid savings?",
          "Could important financial goals continue without relying on an uncertain bonus or future salary increase?",
          "Is the planned EMI comfortable only under today's exact conditions?",
        ],
        callout: { title: "Turn concerns into changes to the plan", text: "For each pressure point, write down a possible response: consider a lower price, retain more cash, postpone the purchase or revise a discretionary expense. Recheck both the upfront cash and the monthly plan after each change. A larger reserve can mean a smaller contribution and therefore more borrowing at the same price." },
      },
      {
        id: "test-loan-scenarios",
        heading: "Now test a loan amount, rate and tenure",
        paragraphs: [
          "Once you have a financing amount to investigate, use the Home Loan calculator to model scheduled EMI, interest, total repayment and the monthly repayment schedule over a chosen tenure. Its comparison feature keeps the principal shared while you change tenure or the assumed rate.",
          "To continue the example, enter ₹38,00,000 as the loan amount in the Home Loan EMI Calculator, then choose an illustrative annual interest rate and tenure. Compare the resulting EMI against this household's ₹35,000 monthly budget. If it is too high, reconsider the candidate property price, contribution or assumptions, keeping the retained emergency liquidity and separate purchase costs visible. A longer tenure can reduce the EMI while increasing scheduled interest; a lower assumed rate is not a promise of an available offer. An EMI within ₹35,000 still does not establish lender eligibility or personal affordability.",
          "Each scenario uses a monthly reducing balance and holds the entered rate constant, with regular monthly payments and no fees, missed payments or prepayments. Trying another rate is a sensitivity check, not a forecast of future floating-rate resets.",
          "The calculator does not determine personal affordability, lender eligibility, approval, the first EMI debit date, property value, purchase costs or prepayment outcomes. Bring its payment estimate back into your household plan and repeat the stress questions before narrowing the property-price range.",
        ],
        callout: { title: "Model the borrowing your plan requires", text: [{ text: "Open the " }, { text: "Home Loan Calculator", link: { kind: "calculator", slug: "home-loan" } }, { text: " with a candidate loan amount, rate and tenure. Use Compare another scenario to examine the tenure and rate trade-offs, then review the results alongside your retained cash and other commitments." }] },
      },
      {
        id: "next-steps",
        heading: "Use the range to guide your next questions",
        paragraphs: [
          "Keep a written range of property prices worth investigating, with the assumptions behind it. Revisit it when actual purchase costs, loan terms or household circumstances become clearer. The upper end is a boundary to review, not a target you must spend up to.",
          [{ text: "For the basic borrowing terms and offer checklist, read the " }, { text: "Home Loan Guide", link: { kind: "article", slug: "home-loan-guide" } }, { text: ". For the payment and lifetime-interest trade-off, use the " }, { text: "Home Loan Tenure Comparison", link: { kind: "article", slug: "home-loan-tenure-comparison" } }, { text: "." }],
          [{ text: "If you want to understand the payment arithmetic, see " }, { text: "Home Loan EMI Calculation", link: { kind: "article", slug: "home-loan-emi-calculation" } }, { text: ". For cash-flow timing around disbursement, read " }, { text: "When Home Loan EMI Starts", link: { kind: "article", slug: "when-home-loan-emi-starts" } }, { text: " and confirm the actual schedule with the lender." }],
        ],
      },
    ],
    references: [
      { title: "Housing Loans — FAQs", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/commonperson/English/Scripts/FAQs.aspx?Id=701", sourceType: "official", accessedAt: "2026-09-30" },
    ],
  },
  {
    title: "Home Loan Down Payment: How Much Should You Keep?",
    slug: "home-loan-down-payment",
    description: "Decide how much cash to contribute to a home purchase by weighing the borrowing required against the liquidity you want to retain.",
    category: "loans",
    publishedAt: "2026-09-30",
    updatedAt: "2026-11-24",
    readingTime: "5 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: null,
    calculatorGuideRole: null,
    relatedCalculators: ["home-loan"],
    relatedArticles: ["how-much-house-can-i-afford", "home-buying-costs-beyond-property-price", "emergency-fund-before-home-loan"],
    sections: [
      {
        id: "contribution-decision",
        heading: "Decide what to contribute and what to keep",
        paragraphs: [
          "If a home costs ₹50 lakh and you contribute ₹10 lakh toward its price, the remaining ₹40 lakh is the amount you would need to fund, before separately paid purchase costs. Check both the loan you would need and the savings you would have left; this example does not establish lender eligibility. Down payment is both a borrowing decision and a liquidity decision. Putting more money into the purchase can reduce the loan, but that same money is no longer available for household needs.",
          "Here, down payment means your own contribution toward the property price. Keep separately paid purchase costs outside that figure. The purpose is to choose a contribution you can explain, not to find a percentage that every buyer should use.",
        ],
      },
      {
        id: "desired-vs-required",
        heading: "Your preferred contribution and the required margin are different",
        paragraphs: [
          "A personal desired contribution is the amount you would choose after considering your finances. A lender's required margin or minimum contribution is a financing constraint to confirm for the actual loan and property. Ask which current lender conditions and applicable regulatory requirements determine it; this guide does not quote a universal Indian minimum.",
          "Do not treat an advertised loan amount as confirmation of what will be sanctioned. Obtain the actual financing terms before committing your cash. If the required own contribution exceeds what your plan can release, revisit the price or timing instead of treating your reserve as automatically available.",
        ],
      },
      {
        id: "cash-for-contribution",
        heading: "Identify the money available for the contribution",
        paragraphs: [
          "Start with savings accessible by the purchase payment dates. Mark what is already assigned to existing obligations, near-term commitments and the liquidity you intend to retain. The balance is a candidate contribution, not an instruction to spend it all.",
          [{ text: "Set aside the " }, { text: "costs beyond the property price", link: { kind: "article", slug: "home-buying-costs-beyond-property-price" } }, { text: " separately. Otherwise a contribution that looks available on paper may also be needed to pay transaction or setup bills." }],
          [{ text: "Before increasing the contribution, review your " }, { text: "emergency reserve before a home loan", link: { kind: "article", slug: "emergency-fund-before-home-loan" } }, { text: ". Income stability, existing debt payments and the cash you want after moving affect how much can be released now." }],
        ],
      },
      {
        id: "compare-contributions",
        heading: "Compare contributions at the same property price",
        paragraphs: [
          "Property price minus own contribution equals the amount that may require financing. This is planning arithmetic, not a loan approval or a statement that every transaction component is financeable.",
          "At the same property price, a larger contribution reduces the financing requirement and leaves less liquidity. A smaller contribution preserves more liquidity and increases the financing requirement. With the same positive rate, tenure and repayment assumptions, a smaller principal produces a lower modeled EMI and lower scheduled interest; a larger principal produces higher figures.",
          "Write down two candidate contributions. Beside each, record the financing requirement, cash left after separate costs, and the modeled monthly payment. Hold the property price and loan assumptions unchanged so that you can see the effect of the contribution itself.",
        ],
        callout: { title: "Read both consequences", text: "A reduction in EMI does not by itself justify releasing more cash. Equally, retaining cash does not remove the need to carry a larger monthly payment. Review both columns of the decision before choosing a contribution." },
      },
      {
        id: "model-principal",
        heading: "Model each loan amount separately",
        paragraphs: [
          "Enter the first financing requirement in the Home Loan calculator and note its EMI and scheduled interest. Change the principal for the second run, keeping rate and tenure unchanged. The built-in Compare another scenario feature shares one principal between scenarios; it compares tenure and rate, not two down payments.",
          "The calculator assumes a constant rate and regular monthly reducing-balance repayments without fees, missed payments or prepayments. It models the borrowing consequence only. It cannot select the correct contribution, confirm eligibility or establish the cash required to complete the purchase.",
        ],
        callout: { title: "Test the borrowing consequence", text: [{ text: "Use the " }, { text: "Home Loan Calculator", link: { kind: "calculator", slug: "home-loan" } }, { text: " for each candidate principal, then bring both results back to your contribution comparison." }] },
      },
      {
        id: "record-choice",
        heading: "Record why the contribution works for you",
        paragraphs: [
          "Before finalising the amount, record the cash remaining, the obligations it must still cover, the EMI you tested and the lender terms still awaiting confirmation. Include when your own payments are due; future savings cannot meet a payment due before those savings arrive.",
          [{ text: "If neither candidate leaves workable cash and repayments, return to " }, { text: "how much house you can afford", link: { kind: "article", slug: "how-much-house-can-i-afford" } }, { text: " and reconsider the property-price range. Changing the down payment alone may not resolve a purchase that stretches both sides of the budget." }],
        ],
      },
    ],
    references: [
      { title: "Housing Loans — FAQs", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/commonperson/English/Scripts/FAQs.aspx?Id=701", sourceType: "official", accessedAt: "2026-09-30" },
    ],
  },
  {
    title: "Costs of Buying a Home Beyond the Property Price",
    slug: "home-buying-costs-beyond-property-price",
    description: "Build an itemised home-buying cash plan for applicable transaction, financing and property-process costs, plus your own moving and setup needs.",
    category: "loans",
    publishedAt: "2026-09-30",
    updatedAt: "2026-11-24",
    readingTime: "5 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: null,
    calculatorGuideRole: null,
    relatedCalculators: [],
    relatedArticles: ["home-loan-down-payment", "emergency-fund-before-home-loan", "how-much-house-can-i-afford"],
    sections: [
      {
        id: "itemise-costs",
        heading: "Build a cash plan beyond the quoted price",
        paragraphs: [
          "A home advertised at ₹50 lakh may require additional money for registration, applicable taxes, moving or other expenses. The property price alone does not tell you how much cash you will need. Start with an itemised list of what the quote includes and what you would have to pay separately. Then give each separate item an amount to verify, a payment date and a funding source.",
          "The categories below are prompts for your actual transaction, not a claim that every buyer pays every cost. Avoid adding a standard percentage to the price and assuming that covers everything. An unresolved item should stay marked as unknown rather than disappear from the plan.",
        ],
      },
      {
        id: "government-transaction-costs",
        heading: "Government and transaction-related costs",
        paragraphs: [
          "Check applicable stamp duty and registration-related charges. Verify the current amount for your actual transaction with the relevant official state registration or stamps authority. This guide supplies no state rates or universal percentage.",
          "Record the official basis for the amount and the date you checked it. If an estimate from another party differs, resolve the difference before treating it as a confirmed cash requirement. Keep statutory payments separate from service charges on your worksheet.",
        ],
      },
      {
        id: "financing-costs",
        heading: "Financing-related costs",
        paragraphs: [
          "Ask the lender for the applicable processing, administrative or documentation charges and their payment timing. Use the written loan documents and fee details for your offer. An EMI estimate is not an itemised fee quotation.",
          "For each quoted charge, note who receives it, whether it has already been paid and whether it is included elsewhere. Ask what happens to an upfront payment if the transaction does not proceed; do not assume a refund or waiver.",
        ],
      },
      {
        id: "property-process-costs",
        heading: "Property and process-related costs",
        paragraphs: [
          "Check whether legal review, valuation, technical inspection or other transaction services involve separate charges in your case. Request the scope and fee from the party providing or arranging each service.",
          "A service may appear in a lender's quotation and in a separate transaction estimate. Find out whether these describe the same work before budgeting twice. Keep optional services distinguishable from requirements stated in the documents for your purchase.",
        ],
      },
      {
        id: "moving-setup",
        heading: "Moving and ownership setup",
        paragraphs: [
          "Make a separate household list for moving, immediate repairs, essential furnishing and setup. These are buyer-specific allowances, not statutory charges. Obtain estimates for the work or purchases you actually intend to undertake.",
          "Separate what must be ready before occupation from what can wait. An essential repair and a later furnishing upgrade need not share the same payment deadline. Record recurring maintenance in the ongoing household budget instead of treating every future ownership expense as a one-time purchase cost.",
        ],
      },
      {
        id: "payment-ledger",
        heading: "Turn the list into a payment plan",
        paragraphs: [
          "For each item, record: description, payee, estimate or confirmed amount, supporting document, due date, amount already paid, amount still due, and how it will be funded. Keep a note of whether it is included in the quoted property price.",
          "Group the outstanding payments by when they fall due. Compare them with cash accessible on those dates, rather than only with total savings. When an estimate becomes a confirmed amount, replace it instead of adding it as another cost.",
          "Do not assume every purchase-related cost is financed by the home loan. Confirm what the sanctioned borrowing covers and when funds will be available. Until that is clear, show the item's funding as unresolved; do not silently count the same loan proceeds against both the property price and separate bills.",
        ],
        callout: { title: "A useful cost plan has evidence and dates", text: "A total without payment dates can hide an early cash gap. A total without itemised evidence can hide omissions or duplicate charges. Recheck both before committing to the transaction." },
      },
      {
        id: "use-cost-total",
        heading: "Use the verified costs in the wider purchase plan",
        paragraphs: [
          [{ text: "Separate costs reduce the cash available for your " }, { text: "home-loan down payment", link: { kind: "article", slug: "home-loan-down-payment" } }, { text: ". Update that contribution plan when a quote or payment deadline changes." }],
          [{ text: "Keep known moving and repair bills distinct from the " }, { text: "emergency money you retain", link: { kind: "article", slug: "emergency-fund-before-home-loan" } }, { text: ". Money already assigned to a bill cannot also serve as an untouched reserve." }],
          [{ text: "Once the separate cash requirements are clearer, revisit " }, { text: "how much house you can afford", link: { kind: "article", slug: "how-much-house-can-i-afford" } }, { text: ". This cost plan supplies an input to that decision; it does not select a property or establish loan eligibility." }],
        ],
      },
    ],
    references: [
      { title: "Housing Loans — FAQs", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/commonperson/English/Scripts/FAQs.aspx?Id=701", sourceType: "official", accessedAt: "2026-09-30" },
    ],
  },
  {
    title: "Emergency Fund Before Taking a Home Loan",
    slug: "emergency-fund-before-home-loan",
    description: "Plan the accessible money you retain after a home purchase around income interruptions, essential commitments and unexpected expenses.",
    category: "loans",
    publishedAt: "2026-09-30",
    updatedAt: "2026-11-24",
    readingTime: "5 min read",
    maintenance: { kind: "evergreen" },
    primaryCalculator: null,
    calculatorGuideRole: null,
    relatedCalculators: ["home-loan"],
    relatedArticles: ["home-buying-costs-beyond-property-price", "home-loan-down-payment", "how-much-house-can-i-afford"],
    sections: [
      {
        id: "different-jobs",
        heading: "Give emergency money a separate job",
        paragraphs: [
          "If you have ₹12 lakh saved and put ₹10 lakh toward a home, you have ₹2 lakh left before other purchase costs. Check whether the remaining money can cover unexpected expenses and ongoing commitments. Down-payment money and emergency money serve different purposes. The first contributes to the purchase; the second remains accessible for disruption after the purchase. Decide what that retained money needs to cover before assigning the rest of your savings to the property.",
          "The useful question is what cash your household would need if income stopped arriving as expected or an urgent expense arose. This guide offers planning questions, not a prescribed number of months, EMIs or a share of salary.",
        ],
      },
      {
        id: "essential-commitments",
        heading: "Map the commitments that would continue",
        paragraphs: [
          "Build a picture of essential post-purchase spending during an interruption. Include food, utilities, dependants' needs, the proposed home-loan payment, existing debt obligations and other commitments that would continue even if earnings fell. Distinguish expenses you could defer from payments that still need cash.",
          "List foreseeable near-term obligations separately. A known education payment, planned treatment or scheduled repair needs its own funding plan; calling it an emergency does not make that money available twice.",
          [{ text: "Use the " }, { text: "home-buying costs guide", link: { kind: "article", slug: "home-buying-costs-beyond-property-price" } }, { text: " to separate known moving and setup bills from the reserve left after those bills are paid." }],
        ],
      },
      {
        id: "disruption-scenarios",
        heading: "Choose disruptions relevant to your household",
        paragraphs: [
          "Work through a temporary income interruption and an unexpected major expense separately, then consider whether they could overlap. Choose your own assumptions about how long income might take to recover and what essential payments would fall due in that time. Write down the cash shortfall under each assumption rather than applying a standard duration.",
        ],
        list: [
          "Income stability: how variable are receipts, and what could delay the next payment?",
          "Income sources: could one source continue if another stopped, or could both be affected by the same event?",
          "Dependants and commitments: which needs would remain even if discretionary spending stopped?",
          "Medical or household expenses: what urgent spending could require accessible cash?",
          "Insurance context: what does your actual cover address, what would you still have to pay, and when would money be needed? Check the policy rather than assuming every expense will be covered immediately.",
          "Repairs and maintenance: which costs are already foreseeable, and what unplanned work could be difficult to postpone?",
        ],
      },
      {
        id: "accessible-reserve",
        heading: "Check whether the reserve would actually be accessible",
        paragraphs: [
          "For each amount you count as emergency money, ask when you could use it and what might reduce the amount available. Money committed to a purchase payment cannot also cover a household interruption. Do not assume you could quickly reverse a down payment or raise a new loan when cash is needed.",
          "If the plan depends on selling an investment or receiving help, record the timing and amount as assumptions to verify. This is an accessibility check, not a recommendation of a savings or investment product.",
          "Compare the reserve left after completion with the shortfalls in your scenarios. If it does not cover a scenario you want to prepare for, revise the retained amount, the purchase plan or another commitment. There is no universal pass/fail reserve in this framework.",
        ],
      },
      {
        id: "liquidity-borrowing-tradeoff",
        heading: "Understand the borrowing cost of retaining cash",
        paragraphs: [
          "Consider two fictional buyers with the same total savings, property price and separately budgeted purchase costs. Buyer A directs more of the remaining money to the purchase, leaving less liquidity and a lower financing requirement. Buyer B retains more liquidity and therefore needs more borrowing. Neither choice is declared the winner.",
          "At the same positive interest rate and tenure, the higher principal produces a higher modeled EMI and scheduled interest. That larger payment also belongs in Buyer B's interruption scenario. Retaining more money today can therefore increase the recurring obligation the reserve may need to support.",
          [{ text: "For the contribution decision itself, see " }, { text: "how to choose a home-loan down payment", link: { kind: "article", slug: "home-loan-down-payment" } }, { text: ". Here the test is whether the retained money can do its intended job when income or expenses change." }],
        ],
        callout: { title: "Model borrowing, then review the reserve", text: [{ text: "Run each candidate loan amount separately in the " }, { text: "Home Loan Calculator", link: { kind: "calculator", slug: "home-loan" } }, { text: " using the same rate and tenure. Its constant-rate, regular monthly reducing-balance schedule excludes fees, missed payments and prepayments. It models the borrowing consequence only; it cannot judge the correct emergency reserve or predict lender approval." }] },
      },
      {
        id: "reserve-plan",
        heading: "Write down the reserve plan before releasing the money",
        paragraphs: [
          "Record the amount you intend to retain, the scenarios it addresses, how it can be accessed and which known bills have separate funding. Agree what would trigger its use and how you would rebuild it from future cash flow after a withdrawal. Revisit the plan when income sources, dependants or loan payments change.",
          [{ text: "If retaining the money you need makes the purchase difficult to fund, revisit " }, { text: "the property-price range your finances can support", link: { kind: "article", slug: "how-much-house-can-i-afford" } }, { text: ". The answer may involve the timing or price of the purchase, rather than using the reserve simply to close the financing gap." }],
        ],
      },
    ],
  },
] satisfies readonly Article[];
