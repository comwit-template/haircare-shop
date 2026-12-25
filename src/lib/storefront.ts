import { z } from "zod";
import type { ImageAsset } from "@/lib/image";
import {
  imageSchema,
  entityId,
  type ProductView,
  type CategoryView,
} from "@/lib/commerce";
// Keep links inside this shop; reject protocol-relative and script URLs.
export const storefrontHref = z
  .string()
  .trim()
  .max(500)
  .refine(
    (value) => /^\/(?!\/)/.test(value) && !/[\\\u0000-\u0020]/.test(value),
    "쇼핑몰 내부 주소를 입력해주세요.",
  );
const hexColor = z.string().regex(/^#[0-9a-f]{6}$/i);
const kinds = z
  .array(
    z.object({
      name: z.string().trim().min(1).max(20),
      text: z.string().trim().max(60).default(""),
    }),
  )
  .max(5)
  .default([]);
const optionalId = entityId.or(z.literal("")).default("");
const pairSchema = z.object({
  shampooCategoryId: optionalId,
  treatmentCategoryId: optionalId,
  scalps: kinds,
  ends: kinds,
  rules: z
    .array(
      z.object({
        scalp: z.string(),
        ends: z.string(),
        shampooId: optionalId,
        treatmentId: optionalId,
        /** 왜 이렇게 짝지었는지 한 문장. */
        text: z.string().trim().max(80).default(""),
      }),
    )
    .max(25)
    .default([]),
  /** 바르는 자리를 보여 주는 뒷모습 사진. 흰 바탕이어야 위아래가 상품 색으로 물든다. */
  image: imageSchema.optional(),
  mobileImage: imageSchema.optional(),
});
const emptyPair = () => pairSchema.parse({});
export const storefrontSchema = z.object({
  banners: z
    .array(
      z.object({
        image: imageSchema,
        /** 휴대폰에서 보여 줄 세로 사진(4:5). 비우면 가로 사진을 쓴다. */
        mobileImage: imageSchema.optional(),
        alt: z.string().trim().min(1).max(160),
        href: storefrontHref,
        enabled: z.boolean(),
        /** 사진 위에 얹는 문구. 제목을 비우면 사진만 나온다(글자가 들어간 사진). */
        title: z.string().trim().max(60).optional(),
        text: z.string().trim().max(120).optional(),
        /** 색 한 줄의 이름. 고르면 그 줄의 상품 다섯 개가 배너 아래 끝에 걸친다. */
        line: z.string().trim().max(20).optional(),
        /** 사진 배경색. 문구 자리의 바탕을 여기에 맞춘다. */
        color: hexColor.optional(),
      }),
    )
    .max(12)
    .default([]),
  collections: z
    .array(
      z.object({
        title: z.string().trim().min(1).max(80),
        productIds: z.array(entityId).max(24),
        /** 상품과 함께 놓는 큰 사진. 비우면 상품만 나온다. */
        image: imageSchema.optional(),
      }),
    )
    .max(24)
    .default([]),
  /** 색 한 줄. 상품과 배너를 이름으로 잇는다. `text` 는 향처럼 짧은 설명이다. */
  lines: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(20),
        color: hexColor,
        text: z.string().trim().max(60).default(""),
      }),
    )
    .max(8)
    .default([]),
  /** 제형 이름과 가까이서 찍은 사진. 상품의 제형과 이름으로 잇는다. */
  textures: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(20),
        image: imageSchema,
      }),
    )
    .max(12)
    .default([]),
  /** 두피와 머리끝을 따로 고르면 나오는 샴푸와 트리트먼트의 짝. */
  pair: pairSchema.default(emptyPair),
});
export type StorefrontInput = z.infer<typeof storefrontSchema>;
export type StorefrontView = {
  name: string;
  banners: StorefrontInput["banners"];
  collections: {
    title: string;
    image?: ImageAsset;
    products: ProductView[];
  }[];
  categories: CategoryView[];
  lines: StorefrontInput["lines"];
  textures: StorefrontInput["textures"];
  pair: StorefrontInput["pair"];
};
export const emptyStorefront = (): StorefrontInput => ({
  banners: [],
  collections: [],
  lines: [],
  textures: [],
  pair: emptyPair(),
});
