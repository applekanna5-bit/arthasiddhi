import type { Metadata } from "next";
import Link from "next/link";
import { salaryTaxDrafts, salaryTaxDraftReferences } from "@/lib/content/articles/tax-salary-drafts";
import { notFound } from "next/navigation";
import { ArticleLayout } from "@/components/article/ArticleLayout";
import { articles, getArticle } from "@/lib/content/articles";
import { articleJsonLd, articleMetadata, breadcrumbJsonLd, faqJsonLd } from "@/lib/content/seo";

type Props = { params: Promise<{ category: string; slug: string }> };

const reviewEnabled = process.env.ARTHASIDDHI_TAX_REVIEW === "1";
const findDraft = (category: string, slug: string) => reviewEnabled && category === "tax" ? salaryTaxDrafts.find(draft => draft.slug === slug) : undefined;
export function generateStaticParams() { return [...articles.map((article) => ({ category: article.category, slug: article.slug })), ...(reviewEnabled ? salaryTaxDrafts.map(draft => ({category:"tax",slug:draft.slug})) : [])]; }

export async function generateMetadata({ params }: Props): Promise<Metadata> { const { category, slug } = await params; const article = getArticle(category, slug); const draft = findDraft(category, slug); return article ? articleMetadata(article) : draft ? {title: draft.title, description: draft.description, robots: {index:false,follow:false}} : {}; }

export default async function ArticlePage({ params }: Props) { const { category, slug } = await params; const article = getArticle(category, slug); if (!article) { const draft = findDraft(category, slug); if (!draft) notFound(); return <main className="learn-editorial mx-auto w-full max-w-3xl px-4 py-10 sm:px-6"><Link href="/learn/tax" className="underline">Back to Tax Centre</Link><p className="mt-5 text-sm font-semibold">Editorial review — not for filing or payroll decisions</p><h1 className="learn-display mt-4 text-3xl sm:text-4xl">{draft.title}</h1><p className="mt-4 leading-7">{draft.description}</p>{draft.sections.map(section => <section key={section.heading} className="mt-8 space-y-3"><h2 className="text-xl font-semibold">{section.heading}</h2>{section.paragraphs.map(paragraph => <p key={paragraph} className="leading-7">{paragraph}</p>)}</section>)}<section className="mt-8 space-y-3"><h2 className="text-xl font-semibold">Related guides and calculator</h2><Link href="/calculators/income-tax" className="block underline">Income tax calculator</Link>{draft.relatedArticles.map(slug => <Link key={slug} href={`/learn/tax/${slug}`} className="block underline">{slug.replaceAll("-", " ")}</Link>)}</section><section className="mt-8 space-y-3 break-words"><h2 className="text-xl font-semibold">References pending final verification</h2>{salaryTaxDraftReferences.map(source => <a key={source.url} href={source.url} className="block underline">{source.title}</a>)}</section></main>; } const schema = [articleJsonLd(article), breadcrumbJsonLd(article), faqJsonLd(article)].filter(Boolean); return <><ArticleLayout article={article} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} /></>; }
