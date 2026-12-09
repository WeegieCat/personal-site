import { CODE_FRAGMENTS } from "@/components/ui/CodeRise";
import { pseudoRandom } from "@/lib/pseudo-random";

// カードの背景で、コード片が左から右へ流れる演出。
// CodeRise（下から上）の横向き版で、同じコード片を使い回している。
// 親要素に relative と overflow-hidden を付け、本文は relative で手前に出す前提。
//
// hooks を持たない純粋な描画のみなので "use client" は付けない。

interface CodeFlowProps {
    /** 流す行数。カードの高さを行数で等分して配置する */
    rows?: number;
    /**
     * 同じカードが複数並んだときに流れ方が揃わないよう、
     * 疑似乱数の種をずらすためのオフセット
     */
    seed?: number;
}

export default function CodeFlow({ rows = 5, seed = 0 }: CodeFlowProps) {
    return (
        // 装飾なので読み上げ対象から外す。本文を邪魔しないよう全体を薄くする
        <div
            aria-hidden='true'
            className='pointer-events-none absolute inset-0 overflow-hidden opacity-40'>
            {Array.from({ length: rows }, (_, i) => {
                const n = i + seed * rows;
                const fragment = CODE_FRAGMENTS[n % CODE_FRAGMENTS.length];
                const duration = 6 + pseudoRandom(n * 1.7) * 4;
                // 負のdelayで、表示した時点から既に流れている状態にする
                const delay = -(pseudoRandom(n * 3.1) * duration);
                const top = ((i + 0.5) / rows) * 100;
                return (
                    <span
                        key={i}
                        style={{
                            top: `${top.toFixed(2)}%`,
                            animationDuration: `${duration.toFixed(2)}s`,
                            animationDelay: `${delay.toFixed(2)}s`,
                        }}
                        className={`animate-code-flow absolute -translate-y-1/2 font-mono text-xs whitespace-nowrap motion-reduce:hidden ${
                            n % 4 === 3 ? "text-accent" : "text-primary"
                        }`}>
                        {fragment}
                    </span>
                );
            })}
        </div>
    );
}
