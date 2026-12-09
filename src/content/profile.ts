export const affiliation =
    "九州工業大学 情報工学部 知能情報工学科 メディア情報学コース 3年（2028年3月 卒業見込み）";

export const bio = "楽しい開発をモットーにエンジニアリングを学んでいます";

export interface Activity {
    title: string;
    description: string;
    link?: { label: string; href: string };
}

/** トップの About Me 直下に並べる、継続している発信活動 */
export const activities: Activity[] = [
    {
        title: "毎週LT",
        description:
            "学んだことや作ったものを、毎週ライトニングトークで発表しています。",
    },
    {
        title: "2026年 1人Qiitaアドベントカレンダー",
        description:
            "12月の25日間、1人で毎日Qiitaに技術記事を投稿しています。",
        link: {
            label: "カレンダーを見る",
            href: "https://qiita.com/advent-calendar/2026/feynman-advent-calendar-2026",
        },
    },
];
