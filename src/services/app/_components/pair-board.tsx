"use client";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { formatMoney, type ProductView } from "@/lib/commerce";
import { Alert } from "@/lib/components/ui/alert";
import { Button } from "@/lib/components/ui/button";
import {
  buildPair,
  PAIR_ROLES,
  type PairPick,
  type PairRole,
  type PairSide,
  type PairSwaps,
  type PairView,
} from "@/lib/pair";
import { storefrontText as text } from "@/lib/ui-text";
import { useCart } from "@/services/app/state/cart";
import { useUser } from "@/services/app/state/user";
import { Shot } from "./shot";
import { SwapPanel } from "./swap-panel";

/**
 * 두피와 머리끝을 따로 고르면 샴푸와 트리트먼트가 짝으로 나온다. 위 절반은 두피와 샴푸, 아래 절반은 머리끝과 트리트먼트다.
 * 사진은 흰 바탕의 뒷모습이고 곱하기로 섞여, 바르는 자리가 그 상품의 색으로 물든다.
 */
export function PairBoard({
  pair,
  products,
  pick,
  onPick,
}: {
  pair: PairView;
  products: ProductView[];
  pick: PairPick;
  onPick(pick: PairPick): void;
}) {
  const cart = useCart((s) => ({
    busy: s.isSaving,
    error: s.error,
    actions: s.actions,
  }));
  const me = useUser((s) => s.me.data);
  // 두피나 머리끝을 다시 고르면 바꿔 둔 상품도 처음으로 돌아간다.
  const [swaps, setSwaps] = useState<PairSwaps>({});
  const [swapping, setSwapping] = useState<PairRole | null>(null);
  const [added, setAdded] = useState("");

  const select = (next: PairPick) => {
    if (next.scalp !== pick.scalp || next.ends !== pick.ends) {
      setSwaps({});
      setAdded("");
    }
    onPick(next);
  };
  const made = buildPair(pair, products, pick, swaps);
  const sides = PAIR_ROLES.flatMap((role) => made[role] ?? []);
  const skuIds = sides.map((side) => side.sku.id);
  const total = sides.reduce((sum, side) => sum + side.sku.price, 0);
  const photo = pair.mobileImage ?? pair.image;

  return (
    <div className="lr-pair">
      <div
        className="lr-pair-field"
        style={
          {
            "--a": made.shampoo?.product.detail.tone || undefined,
            "--b": made.treatment?.product.detail.tone || undefined,
          } as CSSProperties
        }
      >
        <Choices
          part="scalp"
          title={text.scalp}
          items={pair.scalps}
          value={pick.scalp}
          onPick={(scalp) => select({ ...pick, scalp })}
        />
        <Choices
          part="ends"
          title={text.ends}
          items={pair.ends}
          value={pick.ends}
          onPick={(ends) => select({ ...pick, ends })}
        />
        <figure className="lr-pair-photo">
          {photo && (
            <picture>
              {pair.image && (
                <source
                  media="(min-width: 769px)"
                  srcSet={pair.image.url}
                  width={pair.image.width}
                  height={pair.image.height}
                />
              )}
              <img
                src={photo.url}
                width={photo.width}
                height={photo.height}
                alt="두피와 머리끝의 자리를 보여 주는 뒷모습"
                loading="lazy"
              />
            </picture>
          )}
          <figcaption>
            <span>{text.shampooSpot}</span>
            <span>{text.treatmentSpot}</span>
          </figcaption>
        </figure>
        <Side
          part="scalp"
          name="샴푸"
          side={made.shampoo}
          onSwap={() => setSwapping("shampoo")}
        />
        <Side
          part="ends"
          name="트리트먼트"
          side={made.treatment}
          onSwap={() => setSwapping("treatment")}
        />
      </div>
      <div className="lr-pair-buy">
        {/* 규칙의 한 줄은 규칙대로 놓였을 때만 맞는 말이다. */}
        <p>{made.text}</p>
        <strong>
          <small>상품 합계</small>
          {formatMoney(total)}
        </strong>
        {!me ? (
          <Button size="lg" asChild>
            <Link href="/login">로그인하고 담기</Link>
          </Button>
        ) : added && added === skuIds.join() ? (
          <Button size="lg" asChild>
            <Link href="/cart">장바구니 보기</Link>
          </Button>
        ) : (
          <Button
            size="lg"
            disabled={cart.busy || !skuIds.length}
            onClick={async () => {
              if (await cart.actions.addAll(skuIds)) setAdded(skuIds.join());
            }}
          >
            {skuIds.length === 2 ? "둘 다 담기" : "담기"}
          </Button>
        )}
        {cart.error && <Alert tone="destructive">{cart.error}</Alert>}
      </div>
      <SwapPanel
        title={
          swapping === "treatment" ? "트리트먼트·헤어팩 바꾸기" : "샴푸 바꾸기"
        }
        side={swapping ? made[swapping] : undefined}
        onClose={() => setSwapping(null)}
        onPick={(productId) => {
          if (swapping) setSwaps({ ...swaps, [swapping]: productId });
          setSwapping(null);
        }}
      />
    </div>
  );
}

function Choices({
  part,
  title,
  items,
  value,
  onPick,
}: {
  part: "scalp" | "ends";
  title: string;
  items: PairView["scalps"];
  value: string;
  onPick(name: string): void;
}) {
  return (
    <div className="lr-pair-choices" data-part={part}>
      <h3>{title}</h3>
      <div role="group" aria-label={title}>
        {items.map((item) => (
          <Button
            key={item.name}
            variant="plain"
            size="none"
            aria-pressed={item.name === value}
            onClick={() => onPick(item.name)}
          >
            {item.name}
          </Button>
        ))}
      </div>
      <p>{items.find((item) => item.name === value)?.text}</p>
    </div>
  );
}

function Side({
  part,
  name,
  side,
  onSwap,
}: {
  part: "scalp" | "ends";
  name: string;
  side: PairSide | undefined;
  onSwap(): void;
}) {
  return (
    <div className="lr-pair-side" data-part={part}>
      {side ? (
        <>
          <Link href={`/products/${side.product.id}`} key={side.product.id}>
            <Shot image={side.product.images[0]} bare eager />
            <span>
              <b>{side.product.name}</b>
              <span>
                {side.sku.priceLabel} <small>{side.sku.optionLabel}</small>
              </span>
            </span>
          </Link>
          {side.choices.length > 1 && (
            <Button
              variant="plain"
              size="none"
              aria-label={`${name} 바꾸기`}
              onClick={onSwap}
            >
              바꾸기
            </Button>
          )}
        </>
      ) : (
        <p>{name} 품절</p>
      )}
    </div>
  );
}
