"use client";
import { Suspense } from "react";
import { AppScreen } from "@/lib/components/ui/app-screen";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { PairMaker } from "./pair-maker";

export default function Pair() {
  return (
    <AppScreen>
      <main className="lr-pair-page">
        <Suspense
          fallback={
            <div className="shop-loading" role="status">
              추천 조합을 찾는 중…
            </div>
          }
        >
          <PairMaker />
        </Suspense>
      </main>
      <ShopFooter />
    </AppScreen>
  );
}
