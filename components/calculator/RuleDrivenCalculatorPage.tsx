import { CalculatorLayout } from "./CalculatorLayout";
import { RuleDrivenCalculator, type RuleDrivenSlug } from "./RuleDrivenCalculator";
import { StructuredSalaryReview } from "./StructuredSalaryReview";
import { SalaryTaxComparison } from "./SalaryTaxComparison";
import { getCalculator } from "@/lib/content/calculators";

export function RuleDrivenCalculatorPage({ slug }: { slug: RuleDrivenSlug }) {
  const calculator = getCalculator(slug);
  return <CalculatorLayout calculatorSlug={slug} title={calculator.name} description={calculator.description}>
    <RuleDrivenCalculator slug={slug} />
    {slug === "income-tax" && process.env.ARTHASIDDHI_TAX_REVIEW === "1" && <div className="mt-8"><SalaryTaxComparison /><StructuredSalaryReview /></div>}
  </CalculatorLayout>;
}
