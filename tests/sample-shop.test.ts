import { existsSync, readFileSync } from "node:fs";
import sharp from "sharp";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { productDetailSchema } from "@/lib/commerce";
import {
  sampleCart,
  sampleCatalog,
  sampleData,
  sampleOrders,
} from "@/lib/sample-shop";
import { buildPair, pickWith, resolvePick } from "@/lib/pair";
import { SETUP_PROMPT } from "@/lib/setup-prompt";
import { samplePhotos } from "../scripts/seed/catalog";

vi.mock("@/server/repository", () => ({}));

function browser(blocked = false) {
  const saved = new Map<string, string>();
  const localStorage = {
    getItem: (key: string) => saved.get(key) ?? null,
    setItem(key: string, value: string) {
      if (blocked) throw new Error("storage is blocked");
      saved.set(key, value);
    },
  };
  vi.stubGlobal("window", { localStorage });
  vi.stubGlobal("localStorage", localStorage);
}
beforeEach(() => browser());
afterEach(() => vi.unstubAllGlobals());

const { products, categories, home } = sampleData;

it("links every banner, section, category and swatch to something that exists", async () => {
  const links = [
    "/products",
    "/pair",
    ...home.lines.map(
      ({ name }) => "/products?line=" + encodeURIComponent(name),
    ),
    ...categories.map((category) => "/products?category=" + category.id),
    ...products.map((product) => "/products/" + product.id),
  ];
  for (const banner of home.banners) expect(links).toContain(banner.href);
  for (const section of home.collections)
    expect(section.products.length).toBeGreaterThan(0);
  for (const category of categories)
    expect(products.some((p) => p.categoryId === category.id)).toBe(true);
  for (const product of products) {
    const values = product.skus.flatMap((sku) =>
      sku.options.map((option) => option.value),
    );
    for (const { value, image } of product.detail.swatches) {
      expect(values).toContain(value);
      if (image) expect(product.images.map((i) => i.url)).toContain(image);
    }
  }
  expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
});

it("has every picture file and stays inside the limits of the admin form", () => {
  for (const file of Object.values(samplePhotos()))
    expect(existsSync(file), file).toBe(true);
  const absolute = JSON.stringify(products.map((p) => p.detail)).replaceAll(
    '"/sample/',
    '"https://assets.invalid/',
  );
  for (const detail of JSON.parse(absolute))
    expect(productDetailSchema.parse(detail)).toEqual(detail);
});

it("ties every line, banner and texture to products that can be bought", async () => {
  const { lines, textures, banners } = home;
  for (const product of products) {
    const { line, tone, texture } = product.detail;
    if (line)
      expect(lines, product.name).toContainEqual(
        expect.objectContaining({ name: line, color: tone }),
      );
    if (texture) expect(textures.map(({ name }) => name)).toContain(texture);
  }
  // 배너의 벽 색은 그 줄의 색과 같고, 배너 아래에 걸칠 상품이 있다.
  for (const { line, color } of banners)
    if (line) {
      expect(lines.find(({ name }) => name === line)?.color).toBe(color);
      expect(
        products.some((p) => p.detail.line === line),
        line,
      ).toBe(true);
    }
  for (const { name } of textures) {
    const { items } = await sampleCatalog.findAll(
      { search: "", status: "", texture: name },
      { page: 1, limit: 50 },
    );
    expect(items.length, name).toBeGreaterThan(0);
  }
});

it("gives exactly the pair each rule names, and something to buy for every combination", () => {
  const { pair } = home;
  const names = (kinds: { name: string }[]) => kinds.map(({ name }) => name);
  for (const { scalp, ends, shampooId, treatmentId, text } of pair.rules) {
    expect(names(pair.scalps)).toContain(scalp);
    expect(names(pair.ends)).toContain(ends);
    const made = buildPair(pair, products, { scalp, ends });
    expect(made.shampoo?.product.id, `${scalp} ${ends}`).toBe(shampooId);
    expect(made.treatment?.product.id, `${scalp} ${ends}`).toBe(treatmentId);
    expect(made.text).toBe(text);
  }
  for (const scalp of names(pair.scalps))
    for (const ends of names(pair.ends)) {
      const made = buildPair(pair, products, { scalp, ends });
      expect(made.shampoo && made.treatment, `${scalp} ${ends}`).toBeTruthy();
    }
  const [{ shampooId, scalp, ends }] = pair.rules;
  expect(pickWith(pair, shampooId)).toEqual({ scalp, ends });
  expect(resolvePick(pair, { scalp: "없는 두피" })).toEqual({
    scalp: pair.scalps[0].name,
    ends: pair.ends[0].name,
  });
});

it("changes only the swapped side and replaces a sold-out product", () => {
  const { pair } = home;
  const pick = resolvePick(pair, {});
  const before = buildPair(pair, products, pick);
  const id = before.shampoo!.product.id;
  // 샴푸가 하나뿐인 가게에서도 바꾸기를 확인하도록 하나 더 둔다.
  const other = { ...before.shampoo!.product, id: "other" };
  const all = [...products, other];
  const after = buildPair(pair, all, pick, { shampoo: "other" });
  expect(after.text).toBe("");
  expect(after.shampoo!.product.id).toBe("other");
  expect(after.treatment!.product.id).toBe(before.treatment!.product.id);
  const empty = (product: (typeof products)[number]) => ({
    ...product,
    skus: product.skus.map((sku) => ({ ...sku, available: 0 })),
  });
  const soldOut = buildPair(
    pair,
    all.map((p) => (p.id === id ? empty(p) : p)),
    pick,
  );
  expect(soldOut.text).toBe("");
  expect(soldOut.shampoo!.product.id).not.toBe(id);
  expect(soldOut.shampoo!.product.categoryId).toBe(pair.shampooCategoryId);
  expect(buildPair(pair, all.map(empty), pick).shampoo).toBeUndefined();
});

it("makes no medical claim about hair outside the reviewed functional-cosmetic row", () => {
  // 심사·보고한 문구는 상품 정보의 「기능성화장품」 줄에만 적는다.
  const copy = JSON.stringify(sampleData, (_key, value) =>
    value?.name === "기능성화장품" ? undefined : value,
  );
  expect(copy).not.toMatch(/탈모|발모|육모|양모|모발 성장|치료|재생/);
});

it("uses each photo at the ratio of its place", async () => {
  for (const [url, file] of Object.entries(samplePhotos())) {
    const { width, height } = await sharp(file).metadata();
    const ratio = url.includes("banner")
      ? url.includes("-m.")
        ? 4 / 5
        : 21 / 9
      : url.includes("texture")
        ? 1
        : url.includes("zone-m")
          ? 1 / 2
          : 4 / 5;
    expect(width! / height!, url).toBeCloseTo(ratio, 1);
  }
});

it("filters by category and searches names without spaces", async () => {
  const find = async (search: string, categoryId?: string) =>
    (
      await sampleCatalog.findAll(
        { search, categoryId, status: "" },
        { page: 1, limit: 50 },
      )
    ).items;
  const [first] = products;
  expect(
    (await find(first.name.replaceAll(" ", ""))).map((p) => p.id),
  ).toContain(first.id);
  expect(await find("", first.categoryId!)).toEqual(
    products.filter((p) => p.categoryId === first.categoryId),
  );
  expect(await sampleCatalog.find("없는 상품")).toBeNull();
});

it.each([
  ["saved", false],
  ["blocked", true],
])(
  "keeps the cart and orders in the browser when storage is %s",
  async (_name, blocked) => {
    browser(blocked);
    await sampleCart.setQuantity(products[0].skus[0].id, 2);
    const cart = await sampleCart.find();
    expect(cart.items).toMatchObject([
      { productId: products[0].id, quantity: 2, purchasable: true },
    ]);
    expect(cart.total).toBe(cart.subtotal + cart.shippingFee);
    await expect(
      sampleCart.setQuantity(products[0].skus[0].id, 1000),
    ).rejects.toThrow("까지 담을 수 있어요");

    const id = await sampleOrders.place();
    expect((await sampleCart.find()).items).toEqual([]);
    expect(await sampleOrders.find(id)).toMatchObject({
      total: cart.total,
      paymentLabel: "결제 없음",
      items: [{ name: products[0].name, quantity: 2 }],
    });
    await expect(sampleOrders.place()).rejects.toThrow("장바구니");
  },
);

it("shows the same setup message in the admin guide, README and AGENTS", () => {
  for (const file of ["README.md", "AGENTS.md"]) {
    // 인용 표시와 들여쓰기만 떼고 줄까지 비교한다.
    const text = readFileSync(file, "utf8").replaceAll(/^ *> ?/gm, "");
    expect(text, file).toContain(SETUP_PROMPT);
  }
  // 작업 화면의 입력칸에 그대로 들어간다. 채울 빈칸이 줄마다 하나씩 있어야 한다.
  expect(SETUP_PROMPT.length).toBeLessThanOrEqual(1000);
  const blanks = SETUP_PROMPT.split("\n").filter((line) => line.endsWith(":"));
  expect(blanks.length).toBeGreaterThanOrEqual(5);
  expect(blanks.length).toBeLessThanOrEqual(8);
});
