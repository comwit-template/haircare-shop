"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { ProductView } from "@/lib/commerce";
import { Button } from "@/lib/components/ui/button";
import { shopInfo } from "@/lib/shop-info";
import type { StorefrontView } from "@/lib/storefront";
import { storefrontText as text } from "@/lib/ui-text";
import { ProductCard } from "@/services/app/_components/product-card";
import { toneOf } from "@/services/app/_components/shot";

const AUTO_MS = 7000;
/** 배너 아래 끝에 걸쳐 놓는 병의 수. */
const ROW = 5;

/**
 * 벽, 수건, 병이 한 색인 첫 화면. 색 띠를 누르거나 옆으로 밀면 사진과 병 다섯 개가 통째로 다음 색으로 바뀐다.
 * 손대지 않으면 저절로 넘어가고, 움직임을 줄인 기기에서는 넘어가지 않는다.
 */
export function ToneStage({
  banners,
  products,
}: {
  banners: StorefrontView["banners"];
  products: ProductView[];
}) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const current = Math.min(index, banners.length - 1);
  const banner = banners[current];
  const row = banner.line
    ? products.filter((p) => p.detail.line === banner.line).slice(0, ROW)
    : [];

  const choose = (next: number) => {
    setAuto(false);
    setIndex((next + banners.length) % banners.length);
  };
  useEffect(() => {
    if (
      !auto ||
      banners.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setTimeout(() => {
      if (!document.hidden) setIndex((current + 1) % banners.length);
    }, AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [auto, banners.length, current]);

  return (
    <section
      aria-label={text.banners}
      className="lr-stage"
      style={toneOf(banner.color)}
      onFocus={() => setAuto(false)}
    >
      <div
        className="lr-wall"
        onTouchStart={({ touches }) => {
          start.current = { x: touches[0].clientX, y: touches[0].clientY };
        }}
        onTouchEnd={({ changedTouches }) => {
          if (!start.current || banners.length < 2) return;
          const x = changedTouches[0].clientX - start.current.x;
          const y = changedTouches[0].clientY - start.current.y;
          if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y) * 1.5)
            choose(current + (x < 0 ? 1 : -1));
        }}
      >
        {banners.map((item, i) => (
          <Link
            key={item.image.url + i}
            href={item.href}
            className="shop-banner"
            data-current={i === current || undefined}
            aria-hidden={i === current ? undefined : true}
            tabIndex={i === current ? undefined : -1}
            style={{ background: item.color }}
          >
            <picture>
              {item.mobileImage && (
                <source
                  media="(max-width: 768px)"
                  srcSet={item.mobileImage.url}
                  width={item.mobileImage.width}
                  height={item.mobileImage.height}
                />
              )}
              <img
                src={item.image.url}
                width={item.image.width}
                height={item.image.height}
                alt={item.alt}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
              />
            </picture>
          </Link>
        ))}
        <div className="lr-mark">
          {banner.text && <p>{banner.text}</p>}
          <h1>{shopInfo.wordmark}</h1>
        </div>
        {banners.length > 1 && (
          <div className="lr-tones" role="group" aria-label="색 고르기">
            {banners.map((item, i) => (
              <Button
                key={item.image.url + i}
                variant="plain"
                size="none"
                aria-label={item.title || item.alt}
                aria-pressed={i === current}
                style={toneOf(item.color)}
                onClick={() => choose(i)}
              />
            ))}
          </div>
        )}
      </div>
      {row.length > 0 && (
        <ul
          className="lr-row"
          key={banner.line}
          aria-label={`${banner.line} 상품`}
        >
          {row.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} bare eager />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
