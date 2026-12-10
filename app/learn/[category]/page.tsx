import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { salaryTaxDrafts, salaryTaxDraftReferences } from "@/lib/content/articles/tax-salary-drafts";
import { categoryDescriptions, categoryLabels, getArticleBySlug, getArticlesByCategory } from "@/lib/content/articles";
import { getLearnCategoryHub } from "@/lib/content/discovery";
import { pageMetadata } from "@/lib/content/seo";
import { Breadcrumbs } from "@/components/article/Breadcrumbs";
import type { Article, ArticleSlug, ContentCategory } from "@/lib/content/types";
import { GuideCollection, LearnTopicGroup } from "@/components/learn/LearnTopicGroup";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() { return (Object.keys(categoryLabels) as ContentCategory[]).filter((category) => getArticlesByCategory(category).length > 0).map((category) => ({ category })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  if (!(category in categoryLabels) || !getArticlesByCategory(category).length) return {};
  const label = categoryLabels[category as ContentCategory];
  if (category === "tax") return pageMetadata({ title: "Income Tax and Salary TDS Guides | ArthaSiddhi", description: "Understand Indian income tax slabs, taxable income, rebates, cess and salary TDS. Explore practical guides and estimate ordinary income tax.", path: "/learn/tax" });
  return pageMetadata({ title: `${label} Guides | ArthaSiddhi`, description: categoryDescriptions[category as ContentCategory], path: `/learn/${category}` });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  if (!(category in categoryLabels)) notFound();
  const contentCategory = category as ContentCategory;
  const articles = getArticlesByCategory(contentCategory);
  if (!articles.length) notFound();
  const hub = getLearnCategoryHub(contentCategory);
  const resolve = (slugs: readonly ArticleSlug[]) => slugs.map((slug) => getArticleBySlug(slug)).filter((article): article is Article => Boolean(article));

  return (
    <main className="learn-editorial flex-1 bg-[var(--as-surface-page)] px-4 py-9 text-[var(--as-text-primary)] sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Learn", href: "/learn" }, { label: categoryLabels[contentCategory] }]} />
        <header className="mt-7 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--as-brand-copper)]">ArthaSiddhi Learn · Explore a topic</p><h1 className="learn-display mt-4 text-4xl leading-tight tracking-tight sm:text-5xl">{categoryLabels[contentCategory]}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[var(--as-text-secondary)]">{categoryDescriptions[contentCategory]}</p></header>
        {contentCategory === "tax" && <section aria-labelledby="tax-start" className="mt-8 rounded-xl border border-[var(--as-border-subtle)] p-5 sm:p-7">
          <h2 id="tax-start" className="text-2xl font-semibold">Start with your income tax</h2>
          <p className="mt-2 leading-7 text-[var(--as-text-secondary)]">Understand the difference between gross earnings and taxable income, estimate tax on ordinary taxable income, and learn why employer TDS may differ from your annual tax estimate.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <Link className="rounded-lg border border-[var(--as-border-subtle)] p-4 underline underline-offset-4" href="/calculators/income-tax">Estimate income tax</Link>
            <Link className="rounded-lg border border-[var(--as-border-subtle)] p-4 underline underline-offset-4" href="/learn/tax/gross-income-vs-taxable-income">Understand taxable income</Link>
            <Link className="rounded-lg border border-[var(--as-border-subtle)] p-4 underline underline-offset-4" href="/learn/tax/new-tax-regime-slab-calculation">Understand tax slabs</Link>
            <Link className="rounded-lg border border-[var(--as-border-subtle)] p-4 underline underline-offset-4" href="/learn/tax/income-tax-calculator-vs-payroll-tds">Understand salary TDS</Link>
          </div>
        </section>}
        {contentCategory === "tax" && process.env.ARTHASIDDHI_TAX_REVIEW === "1" && <section aria-labelledby="salary-tax-drafts" className="mt-8 space-y-5">
          <h2 id="salary-tax-drafts" className="text-2xl font-semibold">Salary tax guides — editorial review</h2>
          <p>Unpublished drafts. Statutory verification pending. Not for filing or payroll decisions.</p>
          {salaryTaxDrafts.map(draft => <details key={draft.slug} className="rounded-xl border border-[var(--as-border-subtle)] p-4 sm:p-6">
            <summary className="cursor-pointer font-semibold">{draft.title}</summary>
            <p className="mt-3">{draft.description}</p>
            {draft.sections.map(section => <div key={section.heading} className="mt-5 space-y-2"><h3 className="font-semibold">{section.heading}</h3>{section.paragraphs.map(paragraph => <p key={paragraph} className="leading-7">{paragraph}</p>)}</div>)}
            <div className="mt-5 flex flex-col gap-2"><Link href="/calculators/income-tax" className="underline">Income tax calculator</Link>{draft.relatedArticles.map(slug => <Link key={slug} href={`/learn/tax/${slug}`} className="underline">{slug.replaceAll("-", " ")}</Link>)}</div>
          </details>)}
          <div className="space-y-3 rounded-xl border border-[var(--as-border-subtle)] p-4 sm:p-6">
            <h3 className="font-semibold">Primary sources for editorial verification</h3>
            <p>Reference destinations and statutory interpretations must be checked before publication.</p>
            <ul className="space-y-2 break-words">{salaryTaxDraftReferences.map(source => <li key={source.url}><a href={source.url} className="underline underline-offset-4">{source.title}</a> — {source.publisher}</li>)}</ul>
          </div>
        </section>}
        <div className="mt-10 space-y-12 border-t border-[var(--as-border-subtle)] pt-9 sm:mt-12 sm:pt-11">
          {hub.groups.map((group) => {
            const core = getArticleBySlug(group.coreArticle);
            if (!core) return null;
            return <LearnTopicGroup key={group.id} group={group} core={core} supporting={resolve(group.supportingArticles)} />;
          })}
          {hub.comparisons && <GuideCollection id="comparisons" title="Compare approaches" articles={resolve(hub.comparisons)} />}
          {hub.broaderGuides && <GuideCollection id="foundations" title="Broader foundations" articles={resolve(hub.broaderGuides)} />}
        </div>
      </div>
    </main>
  );
}
