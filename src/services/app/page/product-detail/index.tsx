"use client";

import Link from "next/link";
import { Suspense, useRef, useState } from "react";
import { keepPreviousKey } from "@/lib/state";
import { useCatalog } from "@/services/app/state/catalog";
import { useMobile } from "@comwit/ui";
import { toneOf } from "@/services/app/_components/shot";
import { ShopFooter } from "@/services/app/_components/shop-footer";
import { ProductPair } from "./product-pair";
import { LineRow } from "./line-row";
import { Purchase } from "./purchase";
import { Story } from "./story";
import { ProductNotFound } from "./not-found";

export { ProductDetailSkeleton } from "./skeleton";
export { ProductNotFound } from "./not-found";

// 상품 상세. 디자인은 섹션 파일로 나눠 바꾼다(page.ai.md). 담기는 useCart.actions.
//
// 진입 셋이 같은 `.suspend(id)` 한 줄을 탄다(state.ai.md → Detail seed).
//   - 직접 진입·새로고침·공유·봇: suspend → 같은 요청에서 SSR(SEO), 결과는 클라 캐시로 스트리밍.
//   - 목록에서 소프트 내비: detail 모델의 `seed` 가 list 캐시의 항목을 찾아 바로 그린다(`isPartial: true`, 스켈레톤 없음).
//     커밋 뒤 백그라운드로 전체 상세를 다시 받아 최신 재고로 올라간다.
//   - 목록 캐시가 없는 소프트 내비(장바구니 → 상품): 클라에서 기다리는 동안 스켈레톤.
// 짝과 같은 색 상품은 다른 상품이 필요해 ProductPair 와 LineRow 가 자기 Suspense 경계 안에서 따로 조회한다.
export default function ProductDetail({
  productId,
}: {
  productId: string | undefined;
}) {
  const { isMobile } = useMobile();
  const catalog = useCatalog((state) => ({
    // 뒤로 가는 동안 라우터에서 ID가 사라져도 이 화면의 마지막 조회를 유지한다.
    detail: state.detail.suspend(productId ?? keepPreviousKey),
    actions: state.actions,
  }));
  const gallery = useRef<HTMLDivElement>(null);
  // 옵션을 고르면 관리자에서 연결한 사진을 맨 앞에 둔다.
  const [chosen, setChosen] = useState<string>();
  const product = catalog.detail.data;
  if (productId == null && !product && !catalog.detail.isSuccess) return null;

  // 없는 상품은 queryFn 이 null 을 돌려준다(목록 캐시에 남은 삭제 상품도 재조회가 null). 오류는 not-found 가 아니다:
  // seed 위에서 재조회가 실패하면 `isError` 와 함께 목록 항목이 그대로 남는다.
  if (!product) return <ProductNotFound />;

  // 이 템플릿의 목록 항목은 곧 상세(같은 presentProduct)라 `isPartial` 동안에도 모든 필드가 있다.
  // 상세에만 있는 필드를 더하면 `catalog.detail.isPartial ? <SectionBones /> : <Section data={product.x} />` 로 가른다.
  const purchase = (
    <Purchase
      key={product.id}
      product={product}
      mobile={isMobile}
      onSelect={(sku) => {
        const photo = product.detail.swatches.find(
          ({ value, image }) =>
            image && sku.options.some((option) => option.value === value),
        )?.image;
        if (!photo) return;
        setChosen(photo);
        gallery.current?.scrollTo({ left: 0 });
      }}
    />
  );
  const images = product.images.toSorted(
    (a, b) => Number(b.url === chosen) - Number(a.url === chosen),
  );
  const { label, line, tone, texture } = product.detail;
  const tags = Object.entries({ line, texture }).filter(([, value]) => value);
  return (
    <>
      <main
        aria-busy={catalog.detail.isPartial}
        className="shop-detail"
        data-mobile={isMobile || undefined}
        style={toneOf(tone)}
      >
        <div className="shop-gallery" ref={gallery}>
          {images.map((image, index) => (
            <img
              key={image.url}
              src={image.url}
              width={image.width}
              height={image.height}
              alt={`${product.name} ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>
        <section className="shop-product-info">
          {label && (
            <p className="lr-label" aria-hidden="true">
              {label}
            </p>
          )}
          <h1>{product.name}</h1>
          <p className="shop-description">{product.description}</p>
          {tags.length > 0 && (
            <ul className="lr-tags">
              {tags.map(([key, value]) => (
                <li key={key + value}>
                  <Link
                    href={`/products?${new URLSearchParams({ [key]: value })}`}
                  >
                    {value}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          {!isMobile && purchase}
        </section>
        <Story
          detail={product.detail}
          pair={
            <Suspense>
              <ProductPair product={product} />
            </Suspense>
          }
        />
        <Suspense>
          <LineRow product={product} />
        </Suspense>
        {isMobile && purchase}
      </main>
      {!isMobile && <ShopFooter />}
    </>
  );
}
