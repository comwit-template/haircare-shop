import { buildMetadata } from "@/lib/seo";
import { storefrontText as text } from "@/lib/ui-text";
import Pair from "@/services/app/page/pair";

export const metadata = buildMetadata({
  title: text.pages.pair,
  description:
    "두피와 머리끝을 따로 고르면 샴푸 하나와 트리트먼트 하나를 짝지어 드려요.",
  path: "/pair",
});

export default function Page() {
  return <Pair />;
}
