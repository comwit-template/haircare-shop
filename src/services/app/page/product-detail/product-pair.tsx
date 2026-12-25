"use client";
import Link from "next/link";
import type { ProductView } from "@/lib/commerce";
import { ALL_PRODUCTS, buildPair, pairHref, pickWith } from "@/lib/pair";
import { ProductCard } from "@/services/app/_components/product-card";
import { useCatalog } from "@/services/app/state/catalog";

/** 이 샴푸나 트리트먼트가 들어가는 짝. 어느 짝에도 없으면 나오지 않는다. */
export function ProductPair({ product }: { product: ProductView }) {
  const { home, list } = useCatalog((s) => ({
    home: s.home.suspend(),
    list: s.list.suspend(ALL_PRODUCTS),
  }));
  const pair = home.data?.pair;
  const pick = pair && pickWith(pair, product.id);
  if (!pick) return null;
  const { shampoo, treatment, text } = buildPair(pair, list.data.items, pick, {
    shampoo: product.id,
    treatment: product.id,
  });
  if (!shampoo || !treatment) return null;
  return (
    <section className="lr-duo">
      <div>
        <h2>
          {pick.scalp} 두피,
          <br />
          {pick.ends} 머리끝
        </h2>
        <p>{text}</p>
        <Link href={pairHref(pick)} className="lr-more">
          이 짝으로 담기
        </Link>
      </div>
      <ul className="lr-band">
        {[shampoo, treatment].map((side) => (
          <li key={side.product.id}>
            <ProductCard product={side.product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
