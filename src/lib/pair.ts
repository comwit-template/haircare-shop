import type { ProductView, SkuView } from "@/lib/commerce";
import type { StorefrontView } from "@/lib/storefront";

/** 짝을 만들 때 쓰는 전체 상품. 홈, 목록, 상세, 짝짓기 화면이 같은 캐시를 쓴다. */
export const ALL_PRODUCTS = {
  filter: { search: "", status: "" },
  pageable: { page: 1, limit: 100 },
};

export type PairView = StorefrontView["pair"];
export type PairPick = { scalp: string; ends: string };
/** 바꾼 상품의 id. 비어 있으면 규칙대로 나온다. */
export type PairSwaps = Partial<Record<PairRole, string>>;
export type PairRole = "shampoo" | "treatment";
export const PAIR_ROLES = ["shampoo", "treatment"] as const;

export const pairHref = ({ scalp, ends }: PairPick) =>
  `/pair?${new URLSearchParams({ scalp, ends })}`;

/** 가장 작은 용량부터, 지금 살 수 있는 것을 고른다. */
export const buyableSku = (product: ProductView): SkuView | undefined =>
  product.skus.find((sku) => sku.active && sku.available > 0);

export type PairSide = {
  product: ProductView;
  sku: SkuView;
  /** 이 자리에서 바꿀 수 있는 상품. 규칙이 고른 것이 앞에 온다. */
  choices: ProductView[];
};

/** 주소나 관리자에서 지운 이름이 들어와도 늘 있는 것을 고른다. */
export const resolvePick = (
  pair: PairView,
  { scalp, ends }: Partial<PairPick>,
): PairPick => ({
  scalp: (pair.scalps.find((s) => s.name === scalp) ?? pair.scalps[0])?.name,
  ends: (pair.ends.find((e) => e.name === ends) ?? pair.ends[0])?.name,
});

const ruleFor = (pair: PairView, { scalp, ends }: PairPick) =>
  pair.rules.find((rule) => rule.scalp === scalp && rule.ends === ends);

/**
 * 두피와 머리끝으로 샴푸 하나와 트리트먼트 하나를 짝짓는다. 규칙이 고른 상품이 품절이거나 없으면
 * 같은 카테고리에서 지금 살 수 있는 첫 상품을 놓는다. 살 것이 하나도 없으면 그 자리는 비운다.
 */
export function buildPair(
  pair: PairView,
  products: ProductView[],
  pick: PairPick,
  swaps: PairSwaps = {},
): { shampoo?: PairSide; treatment?: PairSide; text: string } {
  const rule = ruleFor(pair, pick);
  const side = (
    categoryId: string,
    ruleId: string | undefined,
    swapId: string | undefined,
  ): PairSide | undefined => {
    const choices = products
      .filter((p) => p.categoryId === categoryId && buyableSku(p))
      .sort((a, b) => Number(b.id === ruleId) - Number(a.id === ruleId));
    const product = choices.find((p) => p.id === swapId) ?? choices[0];
    const sku = product && buyableSku(product);
    return sku && { product, sku, choices };
  };
  const shampoo = side(pair.shampooCategoryId, rule?.shampooId, swaps.shampoo);
  const treatment = side(
    pair.treatmentCategoryId,
    rule?.treatmentId,
    swaps.treatment,
  );
  return {
    shampoo,
    treatment,
    text:
      rule &&
      shampoo?.product.id === rule.shampooId &&
      treatment?.product.id === rule.treatmentId
        ? rule.text
        : "",
  };
}

/** 이 상품이 들어가는 첫 번째 짝. 상세에서 같이 쓰는 상품을 보여 줄 때 쓴다. */
export function pickWith(pair: PairView, productId: string) {
  const rule = pair.rules.find(
    (r) => r.shampooId === productId || r.treatmentId === productId,
  );
  return rule && { scalp: rule.scalp, ends: rule.ends };
}
