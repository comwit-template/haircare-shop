/* oxlint-disable custom/kebab-case-filename -- Storybook CSF convention. */
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import TopLevelLayout from "@/app/(app)/(top-level)/layout";
import { buildPair, resolvePick } from "@/lib/pair";
import { sampleData } from "@/lib/sample-shop";
import Pair from "@/services/app/page/pair";
import { sampleStore } from "../fixtures";

const { pair } = sampleData.home;
const pick = resolvePick(pair, {});
// 상품을 줄여도 바꾸기를 볼 수 있게 샴푸를 하나 더 둔다.
const first = sampleData.products.find(
  (product) => product.categoryId === pair.shampooCategoryId,
)!;
const other = { ...first, id: "pair-other", name: "바꿔 볼 상품" };
const products = [...sampleStore.products, other];
const meta = {
  title: "쇼핑몰/두피와 모발 짝짓기",
  parameters: {
    nextjs: { navigation: { pathname: "/pair", query: pick } },
    apiMock: { data: sampleStore },
  },
  render: () => (
    <TopLevelLayout>
      <Pair />
    </TopLevelLayout>
  ),
} satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = { name: "견본 상점" };
export const Swap: Story = {
  name: "샴푸만 바꾸기",
  parameters: { apiMock: { data: { ...sampleStore, products } } },
  play: async ({ canvasElement }) => {
    const made = buildPair(pair, products, pick);
    const canvas = within(canvasElement);
    await userEvent.click(
      await canvas.findByRole("button", { name: "샴푸 바꾸기" }),
    );
    const dialog = within(
      await within(canvasElement.ownerDocument.body).findByRole("dialog"),
    );
    await userEvent.click(
      dialog.getByRole("button", { name: new RegExp(other.name) }),
    );
    await expect(await canvas.findByText(other.name)).toBeVisible();
    await expect(canvas.queryByText(made.shampoo!.product.name)).toBeNull();
    await expect(canvas.getByText(made.treatment!.product.name)).toBeVisible();
  },
};
export const Empty: Story = {
  name: "등록 콘텐츠 없음",
  parameters: { apiMock: { mode: "empty" } },
};
