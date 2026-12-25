"use client";
import type { CSSProperties } from "react";
import type { StorefrontView } from "@/lib/storefront";
import { ProductCard } from "@/services/app/_components/product-card";

/** 색 면이 맞붙은 상품 진열. 사진이 있으면 사진 옆에 두 칸씩 붙는다. */
export function Collection({
  collection: { title, image, products },
}: {
  collection: StorefrontView["collections"][number];
}) {
  return (
    <section className="lr-collection" data-photo={image ? true : undefined}>
      <h2>{title}</h2>
      {image && (
        <img
          className="lr-collection-photo"
          src={image.url}
          width={image.width}
          height={image.height}
          alt=""
          loading="lazy"
        />
      )}
      <ul
        className="lr-band"
        style={
          {
            "--columns": image ? 2 : Math.min(6, products.length),
          } as CSSProperties
        }
      >
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
