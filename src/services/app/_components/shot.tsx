"use client";
import type { CSSProperties } from "react";
import type { ProductView } from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";
import { ALL_PRODUCTS } from "@/lib/pair";
import { cn } from "@/lib/utils/cn";
import { useCatalog } from "@/services/app/state/catalog";

/** 상품이 속한 줄의 색을 `--tone` 으로 넘긴다. 색이 없으면 바깥의 색을 그대로 쓴다. */
export const toneOf = (tone: string | undefined) =>
  tone ? ({ "--tone": tone } as CSSProperties) : undefined;

/**
 * 바탕을 지운 상품 사진. 뒤에 그 상품의 색을 깐다. `bare` 는 바탕 없이 물건만 놓는다.
 * 자리는 늘 4:5 이고 물건의 바닥은 위에서 88% 높이에 있다.
 */
export function Shot({
  image,
  tone,
  bare,
  eager,
  className,
}: {
  image: ImageAsset | undefined;
  tone?: string;
  bare?: boolean;
  eager?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn("lr-shot", className)}
      data-bare={bare || undefined}
      style={toneOf(tone)}
      aria-hidden="true"
    >
      {image && (
        <img
          src={image.thumb ?? image.url}
          width={image.width}
          height={image.height}
          alt=""
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      )}
    </span>
  );
}

/** 장바구니와 주문처럼 상품 id 만 아는 곳의 작은 사진. 색은 상품 목록에서 찾는다. */
export function Thumb({
  productId,
  image,
}: {
  productId?: string;
  image: ProductView["images"][number] | null | undefined;
}) {
  const products = useCatalog((s) => s.list.load(ALL_PRODUCTS)).data?.items;
  const found = products?.find(
    (product) =>
      product.id === productId ||
      (!productId && product.images.some(({ url }) => url === image?.url)),
  );
  return (
    <Shot
      image={image ?? undefined}
      tone={found?.detail.tone}
      className="lr-thumb"
    />
  );
}
