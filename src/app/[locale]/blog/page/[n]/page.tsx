import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { blogIndexMetadata, pageCount } from "@/lib/blog-pages";
import BlogIndex from "@/components/BlogIndex";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    Array.from({ length: pageCount(locale) }, (_, i) => ({ locale, n: String(i + 1) })),
  );
}

function parse(locale: string, n: string) {
  if (!isLocale(locale) || !/^\d+$/.test(n)) return null;
  const page = Number(n);
  return page >= 1 && page <= pageCount(locale) ? { locale, page } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; n: string }> }): Promise<Metadata> {
  const { locale, n } = await params;
  const p = parse(locale, n);
  if (!p) return {};
  const t = await getDictionary(p.locale);
  return blogIndexMetadata(p.locale, p.page, t.blog);
}

export default async function BlogListPage({ params }: { params: Promise<{ locale: string; n: string }> }) {
  const { locale, n } = await params;
  const p = parse(locale, n);
  if (!p) notFound();
  if (p.page === 1) permanentRedirect(`/${p.locale}/blog`);
  const t = await getDictionary(p.locale);
  return <BlogIndex t={t} locale={p.locale} page={p.page} />;
}
