import type { Metadata } from "next";
import { htmlLang, locales, type Locale } from "@/i18n/config";
import { getPosts } from "@/lib/blog";

export const POSTS_PER_PAGE = 12;

export function pageCount(locale: Locale): number {
  return Math.max(1, Math.ceil(getPosts(locale).length / POSTS_PER_PAGE));
}

/** URL of a listing page: page 1 lives at /blog, the rest at /blog/page/N. */
export function blogPagePath(locale: string, page: number): string {
  return page <= 1 ? `/${locale}/blog` : `/${locale}/blog/page/${page}`;
}

export function blogIndexMetadata(
  locale: Locale,
  page: number,
  t: { label: string; intro: string; page: string },
): Metadata {
  const suffix = page > 1 ? ` · ${t.page} ${page}` : "";
  const title = `${t.label}${suffix} — Rafael Ferrés`;
  const url = blogPagePath(locale, page);
  return {
    title,
    description: t.intro,
    alternates: {
      canonical: url,
      // Pages can hold different posts per language, so only page 1 declares translations.
      ...(page === 1 && {
        languages: { ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}/blog`])), "x-default": "/pt/blog" },
      }),
      types: { "application/rss+xml": `/${locale}/rss.xml` },
    },
    openGraph: { title, description: t.intro, url, type: "website" },
  };
}
