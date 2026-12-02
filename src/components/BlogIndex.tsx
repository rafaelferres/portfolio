import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { formatDate, getPosts } from "@/lib/blog";
import { POSTS_PER_PAGE, blogPagePath } from "@/lib/blog-pages";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import Effects from "@/components/Effects";
import SiteFooter from "@/components/SiteFooter";

export default function BlogIndex({ t, locale, page }: { t: Dictionary; locale: Locale; page: number }) {
  const posts = getPosts(locale);
  const total = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const start = (page - 1) * POSTS_PER_PAGE;
  const slice = posts.slice(start, start + POSTS_PER_PAGE);
  const b = t.blog;

  // Compact window: 1 … p-1 p p+1 … last
  const nums: (number | "gap")[] = [];
  for (let n = 1; n <= total; n++) {
    if (n === 1 || n === total || Math.abs(n - page) <= 1) nums.push(n);
    else if (nums[nums.length - 1] !== "gap") nums.push("gap");
  }

  return (
    <>
      <Nav dict={t.nav} locale={locale} />
      <ScrollProgress />
      <Effects />
      <main id="main">
        <section id="top" className="section container blog-hero">
          <div className="section-header">
            <div className="section-header__meta mono">
              <span className="section-header__index" data-scramble>§ {b.label}</span>
              <span className="section-header__rule" aria-hidden="true" />
              <span>
                {posts.length} posts{total > 1 && ` · ${b.page} ${page}/${total}`}
              </span>
            </div>
            <h1 className="section-header__title blog-hero__title" data-split data-accent>{b.title}</h1>
            {page === 1 && <p className="blog-hero__intro">{b.intro}</p>}
          </div>
          {posts.length === 0 ? (
            <p className="blog-empty">{b.empty}</p>
          ) : (
            <ol className="post-list" start={start + 1}>
              {slice.map((p, i) => (
                <li key={p.slug}>
                  <a href={`/${locale}/blog/${p.slug}`} className="post-row tilt-none">
                    <span className="mono post-row__n" data-scramble>
                      B/{String(posts.length - start - i).padStart(3, "0")}
                    </span>
                    <span className="mono post-row__date">{formatDate(p.date, locale)}</span>
                    <span className="post-row__main">
                      <span className="post-row__title">{p.title}</span>
                      <span className="post-row__desc">{p.description}</span>
                    </span>
                    <span className="mono post-row__meta">{p.readingMinutes} {b.read} →</span>
                  </a>
                </li>
              ))}
            </ol>
          )}
          {total > 1 && (
            <nav className="pager mono" aria-label={b.pagination}>
              {page > 1 ? (
                <a className="pager__step" href={blogPagePath(locale, page - 1)} rel="prev">← {b.newer}</a>
              ) : (
                <span className="pager__step is-off" aria-hidden="true">← {b.newer}</span>
              )}
              <ol className="pager__nums">
                {nums.map((n, i) =>
                  n === "gap" ? (
                    <li key={`g${i}`} className="pager__gap" aria-hidden="true">…</li>
                  ) : (
                    <li key={n}>
                      <a
                        href={blogPagePath(locale, n)}
                        className={n === page ? "is-current" : undefined}
                        aria-current={n === page ? "page" : undefined}
                        aria-label={`${b.page} ${n} ${b.of} ${total}`}
                      >
                        {String(n).padStart(2, "0")}
                      </a>
                    </li>
                  ),
                )}
              </ol>
              {page < total ? (
                <a className="pager__step" href={blogPagePath(locale, page + 1)} rel="next">{b.older} →</a>
              ) : (
                <span className="pager__step is-off" aria-hidden="true">{b.older} →</span>
              )}
            </nav>
          )}
        </section>
      </main>
      <SiteFooter t={t} locale={locale} />
    </>
  );
}
