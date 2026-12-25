"use client";

import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { X } from "lucide-react";
import { EmptyState } from "@/lib/components/ui/empty-state";
import { storefrontText as text } from "@/lib/ui-text";
import { useCatalog } from "@/services/app/state/catalog";
import { ProductList } from "./product-list";
import { ProductListSkeleton } from "./skeleton";

type Key = "category" | "line" | "texture" | "search";

export function Catalog({ params }: { params: URLSearchParams }) {
  const home = useCatalog((s) => s.home.suspend());
  if (home.isError) return <p role="alert">{home.error}</p>;
  const { categories = [], lines = [], textures = [] } = home.data ?? {};
  const categoryId = params.get("category") ?? "";
  const line = params.get("line") ?? "";
  const texture = params.get("texture") ?? "";
  const search = params.get("search") ?? "";
  const selected = categories.find((c) => c.id === categoryId);

  function hrefFor(key: Key, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete("page");
    return next.size ? "/products?" + next.toString() : "/products";
  }
  const link = (
    key: Key,
    value: string,
    label: string,
    mark?: { image?: string; color?: string },
  ) => (
    <li key={value}>
      <Link
        scroll={false}
        href={hrefFor(key, value && params.get(key) === value ? "" : value)}
        aria-current={(params.get(key) ?? "") === value ? "true" : undefined}
      >
        {mark?.image && <img src={mark.image} alt="" width={24} height={24} />}
        {mark?.color && <i style={{ background: mark.color }} />}
        {label}
      </Link>
    </li>
  );

  return (
    <>
      <h1 className="shop-page-title">
        {search
          ? `“${search}”`
          : [line, selected?.name].filter(Boolean).join(" ") ||
            text.allProducts}
        {search && (
          <Link href={hrefFor("search", "")} aria-label="검색 지우기">
            <X />
          </Link>
        )}
      </h1>
      <div className="shop-filters">
        {categories.length > 0 && (
          <Filter label="종류">
            {link("category", "", text.allCategories)}
            {categories.map((c) => link("category", c.id, c.name))}
          </Filter>
        )}
        {lines.length > 0 && (
          <Filter label="색과 향">
            {lines.map((l) => link("line", l.name, l.name, { color: l.color }))}
          </Filter>
        )}
        {textures.length > 0 && (
          <Filter label="제형">
            {textures.map((t) =>
              link("texture", t.name, t.name, {
                image: t.image.thumb ?? t.image.url,
              }),
            )}
          </Filter>
        )}
      </div>
      {(categoryId && !selected) ||
      (line && !lines.some((l) => l.name === line)) ||
      (texture && !textures.some((t) => t.name === texture)) ? (
        <EmptyState title={text.empty} />
      ) : (
        <Suspense key={"list?" + params} fallback={<ProductListSkeleton />}>
          <ProductList params={params} />
        </Suspense>
      )}
    </>
  );
}

function Filter({ label, children }: { label: string; children: ReactNode }) {
  return (
    <nav aria-label={`${label} 거르기`}>
      <span aria-hidden="true">{label}</span>
      <ul>{children}</ul>
    </nav>
  );
}
