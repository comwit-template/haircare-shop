"use client";
import Link from "next/link";
import { useState } from "react";
import type { ProductView } from "@/lib/commerce";
import { pairHref, resolvePick, type PairView } from "@/lib/pair";
import { PairBoard } from "@/services/app/_components/pair-board";

/** 홈에서 바로 해 보는 짝짓기. 고른 것은 이 화면에만 남고, 짝짓기 화면으로 이어 갈 수 있다. */
export function HomePair({
  pair,
  products,
}: {
  pair: PairView;
  products: ProductView[];
}) {
  const [pick, setPick] = useState(() => resolvePick(pair, {}));
  return (
    <section className="lr-home-pair" aria-label="두피와 머리끝 따로 고르기">
      <h2>
        <Link href={pairHref(pick)}>
          두피 따로,
          <br />
          머리끝 따로
        </Link>
      </h2>
      <PairBoard pair={pair} products={products} pick={pick} onPick={setPick} />
    </section>
  );
}
