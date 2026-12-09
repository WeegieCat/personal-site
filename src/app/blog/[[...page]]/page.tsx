import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPage, { getPageCount } from "@/components/blog/BlogPage";
import { getQiitaArticles } from "@/lib/qiita";

// /blog（1ページ目）と /blog/page/N（2ページ目以降）を1つのルートで受ける。
// output: "export" は generateStaticParams が空配列だとビルドを落とすため、
// 記事が1ページに収まる間も /blog の分が必ず1件残るよう、オプショナルcatch-allにしている
interface Params {
    params: Promise<{ page?: string[] }>;
}

/** params からページ番号を取り出す。想定外のURLなら null */
function parsePage(segments: string[] | undefined): number | null {
    if (!segments) return 1;
    if (segments.length !== 2 || segments[0] !== "page") return null;
    const page = Number(segments[1]);
    return Number.isInteger(page) && page >= 2 ? page : null;
}

// output: "export" のビルド時に一度だけ Qiita API を叩き、結果を静的HTMLへ焼き込む
export async function generateStaticParams() {
    const pageCount = getPageCount((await getQiitaArticles()).length);
    return [
        { page: undefined },
        ...Array.from({ length: pageCount - 1 }, (_, i) => ({
            page: ["page", String(i + 2)],
        })),
    ];
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
    const page = parsePage((await params).page);
    return {
        title: page && page > 1 ? `Blog (${page})` : "Blog",
        description: "Web開発や技術についての記事",
    };
}

export default async function BlogRoute({ params }: Params) {
    const page = parsePage((await params).page);
    const articles = await getQiitaArticles();

    if (page === null || page > getPageCount(articles.length)) notFound();

    return <BlogPage articles={articles} page={page} />;
}
