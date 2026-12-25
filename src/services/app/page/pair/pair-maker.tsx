"use client";
import { ALL_PRODUCTS, pairHref, resolvePick } from "@/lib/pair";
import { storefrontText as text } from "@/lib/ui-text";
import { usePageParams } from "@/lib/use-page-params";
import { PairBoard } from "@/services/app/_components/pair-board";
import { useCatalog } from "@/services/app/state/catalog";

export function PairMaker() {
  const params = usePageParams("/pair");
  const { home, products } = useCatalog((s) => ({
    home: s.home.suspend(),
    products: s.list.suspend(ALL_PRODUCTS),
  }));
  const pair = home.data?.pair;
  return (
    <>
      <h1 className="shop-page-title">{text.pages.pair}</h1>
      {pair?.scalps.length && pair.ends.length ? (
        <PairBoard
          pair={pair}
          products={products.data.items}
          pick={resolvePick(pair, {
            scalp: params.get("scalp") ?? "",
            ends: params.get("ends") ?? "",
          })}
          // 서버를 기다리지 않고 바로 바꾼다. 주소는 그대로 공유할 수 있다.
          onPick={(pick) =>
            window.history.replaceState(null, "", pairHref(pick))
          }
        />
      ) : (
        <p className="shop-empty">{text.empty}</p>
      )}
    </>
  );
}
