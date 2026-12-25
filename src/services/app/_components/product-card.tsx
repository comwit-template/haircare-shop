"use client";

import Link from "next/link";
import type { ProductView } from "@/lib/commerce";
import { Skeleton } from "@/lib/components/ui/skeleton";
import { Shot } from "./shot";

/**
 * 상품 카드(목록·홈 공용). `bare` 는 배너 아래 끝에 걸치는 줄이라 바탕 없이 병만 놓는다.
 * 정식 상세 주소로 가는 평범한 `<Link>` 다 — 클릭 액션이 없다. 상세는 detail 모델의 `seed` 가 list 캐시에서 이 항목을 찾아
 * 바로 그린다(state.ai.md → Detail seed).
 */
export function ProductCard({
  product,
  bare,
  eager,
}: {
  product: ProductView;
  bare?: boolean;
  eager?: boolean;
}) {
  const [sku] = product.skus;
  const size = sku?.options[0]?.value;
  const soldOut = product.skus.every((item) => !item.active || !item.available);
  return (
    <Link href={`/products/${product.id}`} className="lr-card">
      <Shot
        image={product.images[0]}
        tone={product.detail.tone}
        bare={bare}
        eager={eager}
      />
      <span className="lr-card-text">
        <b>{product.name}</b>
        <span>
          {sku?.priceLabel ?? product.priceLabel}
          {(soldOut || size) && <small>{soldOut ? "품절" : size}</small>}
        </span>
      </span>
    </Link>
  );
}

/** ProductCard 와 같은 자리·크기의 뼈대. 목록·홈 Suspense fallback 이 쓴다. */
export function ProductCardBones() {
  return (
    <div aria-hidden className="lr-card">
      <Skeleton className="aspect-[4/5] w-full rounded-none" />
      <span className="lr-card-text">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="mt-2 h-4 w-16" />
      </span>
    </div>
  );
}
