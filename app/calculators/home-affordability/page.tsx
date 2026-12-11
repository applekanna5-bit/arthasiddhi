import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorLayout } from "@/components/calculator/CalculatorLayout";
import { HomeAffordabilityCalculator } from "@/components/calculator/HomeAffordabilityCalculator";
import { pageMetadata } from "@/lib/content/seo";

export const metadata: Metadata = { ...pageMetadata({ title: "Home Affordability Calculator | ArthaSiddhi", description: "Estimate a home purchase budget based on household income, expenses, existing EMIs and down payment.", path: "/calculators/home-affordability" }), robots: { index: false, follow: true } };

export default function HomeAffordabilityPage() {
  return <CalculatorLayout title="Home Affordability Calculator" description="Estimate what you could borrow and spend on a home, based on your household budget.">
    <HomeAffordabilityCalculator />
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold">Continue planning</h2>
      <p><Link className="underline" href="/learn/loans/how-much-house-can-i-afford">How much house can I afford?</Link></p>
      <p><Link className="underline" href="/calculators/home-loan">Compare home loan repayments</Link></p>
    </section>
  </CalculatorLayout>;
}
