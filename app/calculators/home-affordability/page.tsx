import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorLayout } from "@/components/calculator/CalculatorLayout";
import { HomeAffordabilityCalculator } from "@/components/calculator/HomeAffordabilityCalculator";
import { getCalculator } from "@/lib/content/calculators";
import { pageMetadata } from "@/lib/content/seo";

const calculator = getCalculator("home-affordability");
export const metadata: Metadata = pageMetadata({ ...calculator.metadata, path: calculator.href });

export default function HomeAffordabilityPage() {
  return <CalculatorLayout calculatorSlug="home-affordability" title="Home Affordability Calculator" description="Estimate what you could borrow and spend on a home, based on your household budget.">
    <HomeAffordabilityCalculator />
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">Continue planning</h2>
      <p><Link className="underline" href="/learn/loans/how-much-house-can-i-afford">How much house can I afford?</Link></p>
      <p><Link className="underline" href="/calculators/home-loan">Compare home loan repayments</Link></p>
    </section>
  </CalculatorLayout>;
}
