import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { categoryDescriptions, categoryLabels, publishedCategories, getArticleBySlug } from "@/lib/content/articles";
import { getFeaturedArticles, learnCategoryHubs } from "@/lib/content/discovery";
import type { ArticleSlug } from "@/lib/content/types";
import { getArticlePath, pageMetadata } from "@/lib/content/seo";

export const metadata: Metadata = pageMetadata({
  title: "Learn Personal Finance | ArthaSiddhi",
  description: "Practical guides to personal finance, loans, investing, savings, tax and retirement in India.",
  path: "/learn",
});

const learningJourneys = [
  { title: "Build a household financial plan", description: "Understand what comes in, what goes out and which commitments need attention first.", steps: ["understand-household-cash-flow", "emergency-fund-planning", "prioritize-debt-financial-commitments"], calculator: "/calculators/inflation", action: "Estimate future household costs" },
  { title: "Prepare to buy a home", description: "Work out an affordable purchase before comparing repayment options.", steps: ["how-much-house-can-i-afford", "home-loan-down-payment", "home-loan-guide", "home-loan-prepayment"], calculator: "/calculators/home-affordability", action: "Estimate home affordability" },
  { title: "Plan regular investments", description: "Understand risk and time horizon before exploring contribution patterns.", steps: ["risk-return-time-horizon", "sip-explained", "fixed-sip-vs-step-up-sip"], calculator: "/calculators/sip", action: "Explore a SIP scenario" },
  { title: "Choose and manage bank deposits", description: "Compare access to savings, deposit choices and maturity before committing money.", steps: ["choosing-bank-deposit", "fd-vs-rd", "deposit-insurance-explained", "fd-maturity-and-renewal"], calculator: "/calculators/fd", action: "Estimate fixed deposit maturity" },
  { title: "Understand your salary and tax", description: "Separate gross income from taxable income, compare regimes and understand take-home pay.", steps: ["gross-income-vs-taxable-income", "old-vs-new-tax-regime-salary", "understanding-take-home-salary"], calculator: "/calculators/income-tax", action: "Explore an income tax estimate" },
  { title: "Plan for retirement", description: "Understand retirement benefits, contributions and the assumptions behind long-term projections.", steps: ["epf-explained", "gratuity-explained", "nps-explained", "nps-lump-sum-and-annuity"], calculator: "/calculators/nps", action: "Explore a retirement corpus estimate" },
] as const satisfies readonly { title: string; description: string; steps: readonly ArticleSlug[]; calculator: string; action: string }[];

export default function LearnPage() {
  const featuredArticles = getFeaturedArticles();
  return (
    <main className="learn-editorial flex-1 bg-[var(--as-surface-page)] px-4 text-[var(--as-text-primary)] sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <section className="max-w-3xl py-9 sm:py-12">
          <p className="text-xs font-semibold tracking-[0.16em] text-[var(--as-brand-copper)] uppercase">ArthaSiddhi Learn</p>
          <h1 className="learn-display mt-4 text-4xl leading-tight tracking-tight sm:text-5xl">Learn how to manage your money</h1>
          <p className="mt-5 text-lg leading-8 text-[var(--as-text-secondary)]">Explore practical explanations of personal finance, borrowing, investing, savings, tax and retirement, with worked examples and clear calculator assumptions.</p>
        </section>
        <div className="mb-8 flex flex-wrap gap-4 text-sm font-semibold text-[var(--as-brand-teal)]"><Link href="/search" className="inline-flex min-h-11 items-center underline underline-offset-4">Find a guide or calculator</Link><Link href="/calculators" className="inline-flex min-h-11 items-center underline underline-offset-4">Explore financial calculators</Link></div>
        <section aria-labelledby="journeys-heading" className="mb-10 border-b border-[var(--as-border-subtle)] pb-8">
          <h2 id="journeys-heading" className="learn-display text-3xl leading-tight tracking-tight">Choose a learning path</h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--as-text-secondary)]">Follow a practical decision from the basics to a calculator exercise, or jump straight to the step you need.</p>
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {learningJourneys.map((journey) => <article key={journey.title} className="learn-card flex flex-col rounded-xl border border-[var(--as-border-subtle)] bg-[var(--as-surface-card)] p-5">
              <h3 className="text-lg font-semibold">{journey.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--as-text-secondary)]">{journey.description}</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-6">
                {journey.steps.map((slug) => { const article = getArticleBySlug(slug); return article ? <li key={slug}><Link href={getArticlePath(article)} className="inline-flex min-h-11 items-center text-[var(--as-brand-teal)] underline underline-offset-4">{article.title}</Link></li> : null; })}
              </ol>
              <Link href={journey.calculator} className="mt-auto inline-flex min-h-11 items-center pt-4 text-sm font-semibold text-[var(--as-brand-teal)] underline underline-offset-4">{journey.action}</Link>
            </article>)}
          </div>
        </section>
        <section aria-labelledby="categories-heading">
          <h2 id="categories-heading" className="learn-display text-3xl leading-tight tracking-tight">Topics</h2>
          <div className="learn-topic-grid mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {publishedCategories.map((category) => <Link key={category} href={`/learn/${category}`} className="learn-card learn-topic-card flex min-w-0 flex-col overflow-hidden rounded-xl border border-[var(--as-border-subtle)] bg-[var(--as-surface-card)]">
              <div className="learn-art flex h-44 items-center justify-center bg-[var(--as-surface-page)] sm:h-40 lg:h-44">
                <Image src={`/images/editorial/learn-${category}.webp`} alt="" width={1200} height={800}
                  sizes="(min-width: 1024px) 264px, (min-width: 640px) 240px, 264px"
                  loading="lazy" className="h-full w-auto max-w-full object-contain" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="learn-display text-2xl leading-tight">{categoryLabels[category]}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--as-text-secondary)]">{categoryDescriptions[category]}</p>
                <p className="mt-3 text-sm leading-6 text-[var(--as-text-secondary)]">{learnCategoryHubs[category].topicPreview.join(" · ")}</p>
                <span className="mt-auto pt-5 text-sm font-semibold text-[var(--as-brand-teal)]">Explore topics <span aria-hidden="true">→</span></span>
              </div>
            </Link>)}
          </div>
        </section>
        <section aria-labelledby="latest-heading" className="mt-10 border-t border-[var(--as-border-subtle)] pb-12 pt-8 sm:mt-12 sm:pb-16 sm:pt-10">
          <h2 id="latest-heading" className="learn-display text-3xl leading-tight tracking-tight">Start with these foundations</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {featuredArticles.map((article) => <Link key={article.slug} href={getArticlePath(article)} className="learn-card rounded-xl border border-[var(--as-border-subtle)] bg-[var(--as-surface-card)] p-5"><p className="text-xs font-semibold tracking-wide text-[var(--as-brand-teal)] uppercase">{categoryLabels[article.category]}</p><h3 className="mt-2 text-lg font-semibold text-[var(--as-text-primary)]">{article.title}</h3><p className="mt-2 text-sm leading-6 text-[var(--as-text-secondary)]">{article.description}</p><p className="mt-4 text-sm text-[var(--as-text-secondary)]">{article.readingTime}</p></Link>)}
          </div>
        </section>
      </div>
    </main>
  );
}
