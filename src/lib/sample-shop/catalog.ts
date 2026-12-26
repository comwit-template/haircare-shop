import {
  formatMoney,
  formatOptions,
  formatPriceRange,
  type CategoryView,
  type ProductView,
  type SkuOption,
} from "@/lib/commerce";
import type { ImageAsset } from "@/lib/image";
import { shopInfo } from "@/lib/shop-info";
import type { StorefrontView } from "@/lib/storefront";
import type { CatalogAPI } from "@/services/app/api/catalog";
import type { StorefrontAPI } from "@/services/app/api/storefront";
import {
  banners,
  categories as groups,
  detailNotice,
  items,
  lines,
  pair,
  pictureSize,
  sections,
  textures,
  type SampleItem,
} from "./items";

const STOCK = 20;
const address = (file: string) => `/sample/${file}`;
function picture(file: string): ImageAsset {
  const [width, height] = pictureSize(file);
  return { url: address(file), width, height };
}

/** 상품 사진에는 목록에서 쓰는 480px 사진(`-s.webp`)이 함께 있다. */
const productPicture = (file: string): ImageAsset => ({
  ...picture(file),
  thumb: address(file.replace(/\.webp$/, "-s.webp")),
});

const categories: CategoryView[] = groups.map(({ id, name, image }) => ({
  id,
  slug: id,
  name,
  image: image ? picture(image) : null,
}));

/** 옵션마다 값을 모두 곱한다. 옵션이 없으면 빈 조합 하나다. */
const combine = (options: SampleItem["options"] = []) =>
  options.reduce<SkuOption[][]>(
    (rows, { name, values }) =>
      rows.flatMap((row) => values.map((value) => [...row, { name, value }])),
    [[]],
  );

const products: ProductView[] = items.map((item) => {
  const line = lines.find(({ name }) => name === item.line);
  const skus = combine(item.options).map((options, index) => {
    const key = options.map((option) => option.value).join("/");
    const price = item.prices?.[key] ?? item.price;
    const available = item.soldOut?.includes(key) ? 0 : STOCK;
    return {
      id: `${item.id}-${index + 1}`,
      code: `${item.id}-${index + 1}`,
      options,
      optionLabel: formatOptions(options),
      price,
      priceLabel: formatMoney(price),
      onHand: available,
      reserved: 0,
      available,
      active: true,
    };
  });
  return {
    id: item.id,
    slug: item.id,
    name: item.name,
    description: item.description,
    categoryId: item.category,
    status: "active",
    statusLabel: "판매 중",
    images: item.images.map(productPicture),
    detail: {
      label: item.label ?? "",
      line: item.line ?? "",
      tone: line?.color ?? "",
      texture: item.texture ?? "",
      ingredients: (item.ingredients ?? []).map(([name, text]) => ({
        name,
        text,
      })),
      howto: item.howto ?? [],
      scenes: (item.scenes ?? []).map((scene) => ({
        ...scene,
        image: picture(scene.image),
      })),
      swatches: (item.swatches ?? []).map(({ image, ...swatch }) => ({
        ...swatch,
        ...(image ? { image: address(image) } : {}),
      })),
      facts: [
        ...(item.texture
          ? [
              ["제형", item.texture],
              ["향", line?.text],
            ]
          : []),
        ...(item.facts ?? []),
      ].flatMap(([name, value]) => (name && value ? [{ name, value }] : [])),
      table: item.table ?? { title: "", columns: [], rows: [] },
      notice: detailNotice,
    },
    skus,
    priceLabel: formatPriceRange(skus.map((sku) => sku.price)),
    createdLabel: "",
  };
});
const productById = new Map(products.map((product) => [product.id, product]));

const home: StorefrontView = {
  name: shopInfo.name,
  categories,
  banners: banners.map(
    ({ image, mobileImage, alt, line, title, text, href }) => ({
      image: picture(image),
      ...(mobileImage ? { mobileImage: picture(mobileImage) } : {}),
      alt,
      title,
      text,
      line,
      color: lines.find(({ name }) => name === line)?.color,
      href:
        href ??
        (line ? `/products?line=${encodeURIComponent(line)}` : "/products"),
      enabled: true,
    }),
  ),
  collections: sections.map(({ title, image, items }) => ({
    title,
    ...(image ? { image: picture(image) } : {}),
    products: items.flatMap((id) => productById.get(id) ?? []),
  })),
  lines: lines.map(({ name, color, text }) => ({ name, color, text })),
  textures: textures.map(({ name, image }) => ({
    name,
    image: picture(image),
  })),
  pair: {
    shampooCategoryId: pair.shampooCategory,
    treatmentCategoryId: pair.treatmentCategory,
    scalps: pair.scalps,
    ends: pair.ends,
    rules: pair.rules.map(([scalp, ends, shampooId, treatmentId, text]) => ({
      scalp,
      ends,
      shampooId,
      treatmentId,
      text,
    })),
    image: picture(pair.image),
    mobileImage: picture(pair.mobileImage),
  },
};

/** 화면, 테스트, 스토리, `pnpm seed:catalog` 가 함께 쓰는 견본 내용. */
export const sampleData = { products, categories, home };

export const sampleStorefront: StorefrontAPI = {
  find: async () => structuredClone(home),
};

const compact = (text: string) =>
  text.normalize("NFC").replaceAll(/\s/g, "").toLowerCase();

export const sampleCatalog: CatalogAPI = {
  find: async (id) => structuredClone(productById.get(id) ?? null),
  categories: async () => structuredClone(categories),
  async findAll(filter, { page, limit }) {
    const search = compact(filter.search);
    const found = products.filter(
      (product) =>
        (!filter.categoryId || product.categoryId === filter.categoryId) &&
        (!filter.line || product.detail.line === filter.line) &&
        (!filter.texture || product.detail.texture === filter.texture) &&
        compact(product.name + product.detail.label).includes(search),
    );
    return {
      items: structuredClone(found.slice((page - 1) * limit, page * limit)),
      page,
      limit,
      total: found.length,
      totalPages: Math.ceil(found.length / limit),
    };
  },
};
