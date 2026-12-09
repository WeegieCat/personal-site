import Link from "next/link";
import Container from "@/components/ui/Container";
import CodeRise, { PAGE_CODE_RISE } from "@/components/ui/CodeRise";
import type { QiitaArticle } from "@/lib/qiita";

/** 1ページに並べる記事数。これを超えたら /blog/page/2 以降へ送る */
export const ARTICLES_PER_PAGE = 20;

export function getPageCount(articleCount: number): number {
    return Math.max(1, Math.ceil(articleCount / ARTICLES_PER_PAGE));
}

/** 1ページ目だけは /blog に置き、2ページ目以降を /blog/page/N にする */
export function blogPageHref(page: number): string {
    return page === 1 ? "/blog" : `/blog/page/${page}`;
}

interface BlogPageProps {
    articles: QiitaArticle[];
    /** 1始まりのページ番号 */
    page: number;
}

export default function BlogPage({ articles, page }: BlogPageProps) {
    const pageCount = getPageCount(articles.length);
    const start = (page - 1) * ARTICLES_PER_PAGE;
    const pageArticles = articles.slice(start, start + ARTICLES_PER_PAGE);

    return (
        <>
            {/* Works と同じ、通常ページ向けに落としたコード上昇の演出 */}
            <CodeRise className='fixed inset-0 -z-10' {...PAGE_CODE_RISE} />

            <Container className='py-16'>
                <header className='mb-12'>
                    <h1 className='mb-4 text-4xl font-bold sm:text-5xl'>
                        Blog
                    </h1>
                    <p className='text-lg text-muted'></p>
                </header>

                {pageArticles.length === 0 ? (
                    <p className='text-muted'>まだ記事がありません。</p>
                ) : (
                    <ul className='space-y-8'>
                        {pageArticles.map((article) => (
                            <li
                                key={article.url}
                                className='border-b border-border pb-8 last:border-0'>
                                <article>
                                    <div className='flex items-center gap-3'>
                                        <time
                                            dateTime={article.date}
                                            className='text-sm text-muted'>
                                            {article.date}
                                        </time>
                                        <span className='inline-flex items-center rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-muted'>
                                            Qiita
                                        </span>
                                    </div>
                                    <h2 className='mt-2 mb-2 text-2xl font-bold'>
                                        <a
                                            href={article.url}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='hv-underline'>
                                            {article.title} ↗
                                        </a>
                                    </h2>
                                    <div className='flex flex-wrap gap-2'>
                                        {article.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className='inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-medium text-muted'>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </article>
                            </li>
                        ))}
                    </ul>
                )}

                {pageCount > 1 && (
                    <nav
                        aria-label='ページ送り'
                        className='mt-12 flex items-center justify-center gap-6 font-bold'>
                        {page > 1 ? (
                            <Link
                                href={blogPageHref(page - 1)}
                                className='hv-underline'>
                                ← Prev
                            </Link>
                        ) : (
                            <span className='text-muted'>← Prev</span>
                        )}
                        <span className='text-muted'>
                            {page} / {pageCount}
                        </span>
                        {page < pageCount ? (
                            <Link
                                href={blogPageHref(page + 1)}
                                className='hv-underline'>
                                Next →
                            </Link>
                        ) : (
                            <span className='text-muted'>Next →</span>
                        )}
                    </nav>
                )}
            </Container>
        </>
    );
}
