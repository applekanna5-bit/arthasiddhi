import { CalculatorLayout } from "./CalculatorLayout";
import { RuleDrivenCalculator, type RuleDrivenSlug } from "./RuleDrivenCalculator";
import { TaxReviewModes } from "./TaxReviewModes";
import { getCalculator } from "@/lib/content/calculators";

export function RuleDrivenCalculatorPage({ slug }: { slug: RuleDrivenSlug }) {
  const calculator = getCalculator(slug);
  return <CalculatorLayout calculatorSlug={slug} title={calculator.name} description={calculator.description}>
    {slug === "income-tax" ? <TaxReviewModes /> : <RuleDrivenCalculator slug={slug} />}
  </CalculatorLayout>;
}
