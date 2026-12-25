"use client";
import Link from "next/link";
import type { ProductView } from "@/lib/commerce";
import { ALL_PRODUCTS } from "@/lib/pair";
import { ProductCard } from "@/services/app/_components/product-card";
import { useCatalog } from "@/services/app/state/catalog";

/** 같은 색 한 줄의 다른 상품. 색 면이 이어져 한 벽처럼 보인다. */
export function LineRow({ product }: { product: ProductView }) {
  const items = useCatalog((s) => s.list.suspend(ALL_PRODUCTS)).data.items;
  const { line } = product.detail;
  const others = items.filter(
    (item) => line && item.detail.line === line && item.id !== product.id,
  );
  if (!others.length) return null;
  return (
    <section className="lr-line">
      <h2>
        <Link href={`/products?line=${encodeURIComponent(line)}`}>
          {line}색 한 줄
        </Link>
      </h2>
      <ul>
        {others.map((item) => (
          <li key={item.id}>
            <ProductCard product={item} bare />
          </li>
        ))}
      </ul>
    </section>
  );
}
