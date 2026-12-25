"use client";
import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import type { CategoryView, ProductView } from "@/lib/commerce";
import { ALL_PRODUCTS } from "@/lib/pair";
import type { StorefrontInput } from "@/lib/storefront";
import { Button } from "@/lib/components/ui/button";
import { Input } from "@/lib/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/lib/components/ui/select";
import { ImageField } from "@/services/admin/_components";
import { useAdminCatalog } from "@/services/admin/state/catalog";

type Fields = Pick<StorefrontInput, "lines" | "textures" | "pair">;
type Pair = Fields["pair"];
type Rule = Pair["rules"][number];
const without = <T,>(items: T[], index: number) =>
  items.filter((_, i) => i !== index);
const replace = <T,>(items: T[], index: number, patch: Partial<T>) =>
  items.map((item, i) => (i === index ? { ...item, ...patch } : item));
function up<T>(items: T[], index: number) {
  const next = [...items];
  [next[index - 1], next[index]] = [next[index], next[index - 1]];
  return next;
}

/** 색 한 줄, 제형, 두피와 모발 짝짓기 규칙. 상품은 줄과 제형을 이름으로 잇는다. */
export function PairFields({
  draft,
  categories,
  onChange,
}: {
  draft: Fields;
  categories: CategoryView[];
  onChange(patch: Partial<Fields>): void;
}) {
  const { lines, textures, pair } = draft;
  const products = useAdminCatalog((s) => s.list.load(ALL_PRODUCTS)).data.items;
  const setPair = (patch: Partial<Pair>) =>
    onChange({ pair: { ...pair, ...patch } });

  /** 두피나 머리끝의 이름을 바꾸면 규칙에 적힌 이름도 같이 바꾼다. */
  function setKind(
    key: "scalps" | "ends",
    index: number,
    patch: Partial<Pair["scalps"][number]>,
  ) {
    const part = key === "scalps" ? "scalp" : "ends";
    const old = pair[key][index].name;
    const { name } = patch;
    setPair({
      [key]: replace(pair[key], index, patch),
      ...(name === undefined
        ? {}
        : {
            rules: pair.rules.map((rule) =>
              rule[part] === old ? { ...rule, [part]: name } : rule,
            ),
          }),
    });
  }
  function setRule(scalp: string, ends: string, patch: Partial<Rule>) {
    const found = pair.rules.findIndex(
      (rule) => rule.scalp === scalp && rule.ends === ends,
    );
    setPair({
      rules:
        found < 0
          ? [
              ...pair.rules,
              {
                scalp,
                ends,
                shampooId: "",
                treatmentId: "",
                text: "",
                ...patch,
              },
            ]
          : replace(pair.rules, found, patch),
    });
  }

  return (
    <>
      <Group
        title="색 한 줄"
        help="배너에서 줄을 고르면 그 줄의 상품 다섯 개가 배너 아래 끝에 걸칩니다. 배너 사진의 벽 색과 같게 맞추세요. 이름을 바꾸면 배너와 상품에서도 새 이름을 골라 주세요."
      >
        {lines.map((line, index) => (
          <Row
            key={index}
            label={`줄 ${index + 1}`}
            first={index === 0}
            last={index === lines.length - 1}
            onUp={() => onChange({ lines: up(lines, index) })}
            onDown={() => onChange({ lines: up(lines, index + 1) })}
            onRemove={() => onChange({ lines: without(lines, index) })}
          >
            <Input
              bare
              type="color"
              aria-label={`줄 ${index + 1} 색`}
              className="size-9 shrink-0 cursor-pointer rounded-control"
              value={line.color}
              onChange={(event) =>
                onChange({
                  lines: replace(lines, index, { color: event.target.value }),
                })
              }
            />
            <Input
              aria-label={`줄 ${index + 1} 이름`}
              placeholder="피스타치오"
              className="max-w-40"
              maxLength={20}
              value={line.name}
              onChange={(event) =>
                onChange({
                  lines: replace(lines, index, { name: event.target.value }),
                })
              }
            />
            <Input
              aria-label={`줄 ${index + 1} 설명`}
              placeholder="어떤 향인지 짧게"
              maxLength={60}
              value={line.text}
              onChange={(event) =>
                onChange({
                  lines: replace(lines, index, { text: event.target.value }),
                })
              }
            />
          </Row>
        ))}
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={lines.length >= 8}
          onClick={() =>
            onChange({
              lines: [...lines, { name: "", color: "#cfcabd", text: "" }],
            })
          }
        >
          줄 추가
        </Button>
      </Group>

      <Group
        title="두피와 모발 짝짓기"
        help="두피와 머리끝을 하나씩 고르면 아래 표에서 정한 샴푸와 트리트먼트가 나옵니다. 비운 칸은 카테고리의 첫 상품이, 품절이면 살 수 있는 다음 상품이 나옵니다."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <Pick
            shown
            label="샴푸 카테고리"
            value={pair.shampooCategoryId}
            options={categories}
            onChange={(shampooCategoryId) => setPair({ shampooCategoryId })}
          />
          <Pick
            shown
            label="트리트먼트 카테고리"
            value={pair.treatmentCategoryId}
            options={categories}
            onChange={(treatmentCategoryId) => setPair({ treatmentCategoryId })}
          />
        </div>
        {(["scalps", "ends"] as const).map((key) => {
          const title = key === "scalps" ? "두피" : "머리끝";
          return (
            <div key={key} className="space-y-3">
              <h4 className="text-body font-semibold">{title}</h4>
              {pair[key].map((kind, index) => (
                <Row
                  key={index}
                  label={`${title} ${index + 1}`}
                  first={index === 0}
                  last={index === pair[key].length - 1}
                  onUp={() => setPair({ [key]: up(pair[key], index) })}
                  onDown={() => setPair({ [key]: up(pair[key], index + 1) })}
                  onRemove={() => setPair({ [key]: without(pair[key], index) })}
                >
                  <Input
                    aria-label={`${title} ${index + 1} 이름`}
                    className="max-w-32"
                    maxLength={20}
                    value={kind.name}
                    onChange={(event) =>
                      setKind(key, index, { name: event.target.value })
                    }
                  />
                  <Input
                    aria-label={`${title} ${index + 1} 설명`}
                    placeholder="어떤 상태인지 짧게"
                    maxLength={60}
                    value={kind.text}
                    onChange={(event) =>
                      setKind(key, index, { text: event.target.value })
                    }
                  />
                </Row>
              ))}
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={pair[key].length >= 5}
                onClick={() =>
                  setPair({ [key]: [...pair[key], { name: "", text: "" }] })
                }
              >
                {title} 추가
              </Button>
            </div>
          );
        })}
        {pair.scalps.flatMap((scalp) =>
          pair.ends.map((ends) => {
            const rule = pair.rules.find(
              (r) => r.scalp === scalp.name && r.ends === ends.name,
            );
            const name = `${scalp.name} 두피, ${ends.name} 머리끝`;
            const inCategory = (id: string): ProductView[] =>
              products.filter((product) => product.categoryId === id);
            return (
              <div key={name} className="space-y-2 border-t border-border pt-3">
                <p className="text-body font-semibold">{name}</p>
                <div className="grid gap-2 sm:grid-cols-2">
                  <Pick
                    label={`${name} 샴푸`}
                    value={rule?.shampooId ?? ""}
                    options={inCategory(pair.shampooCategoryId)}
                    onChange={(shampooId) =>
                      setRule(scalp.name, ends.name, { shampooId })
                    }
                  />
                  <Pick
                    label={`${name} 트리트먼트`}
                    value={rule?.treatmentId ?? ""}
                    options={inCategory(pair.treatmentCategoryId)}
                    onChange={(treatmentId) =>
                      setRule(scalp.name, ends.name, { treatmentId })
                    }
                  />
                </div>
                <Input
                  aria-label={`${name} 설명`}
                  placeholder="왜 이렇게 짝지었는지 한 문장"
                  maxLength={80}
                  value={rule?.text ?? ""}
                  onChange={(event) =>
                    setRule(scalp.name, ends.name, { text: event.target.value })
                  }
                />
              </div>
            );
          }),
        )}
        {(["image", "mobileImage"] as const).map((key) => {
          const phone = key === "mobileImage";
          const name = phone ? "휴대폰 뒷모습 사진" : "뒷모습 사진";
          const image = pair[key];
          return (
            <div key={key} className="flex flex-wrap items-end gap-3">
              {image && (
                <img
                  src={image.thumb ?? image.url}
                  width={image.width}
                  height={image.height}
                  alt={name}
                  className="h-28 w-auto rounded-control"
                />
              )}
              <ImageField
                label={image ? `${name} 바꾸기` : name}
                helperText={
                  phone
                    ? "세로 1:2, 흰 바탕. 비우면 위 사진을 씁니다."
                    : "세로 4:5, 흰 바탕. 위 절반에 두피, 아래 절반에 머리끝이 오게 찍으세요."
                }
                onImage={(next) => setPair({ [key]: next })}
              />
            </div>
          );
        })}
      </Group>

      <Group
        title="제형"
        help="홈과 목록에 나옵니다. 사진은 정사각형이 좋습니다."
      >
        {textures.map((texture, index) => (
          <Row
            key={texture.image.url}
            label={`제형 ${index + 1}`}
            first={index === 0}
            last={index === textures.length - 1}
            onUp={() => onChange({ textures: up(textures, index) })}
            onDown={() => onChange({ textures: up(textures, index + 1) })}
            onRemove={() => onChange({ textures: without(textures, index) })}
          >
            <img
              src={texture.image.thumb ?? texture.image.url}
              width={texture.image.width}
              height={texture.image.height}
              alt=""
              className="size-14 rounded-control object-cover"
            />
            <Input
              aria-label={`제형 ${index + 1} 이름`}
              maxLength={20}
              value={texture.name}
              onChange={(event) =>
                onChange({
                  textures: replace(textures, index, {
                    name: event.target.value,
                  }),
                })
              }
            />
          </Row>
        ))}
        <ImageField
          label="제형 사진 추가"
          disabled={textures.length >= 12}
          onImage={(image) =>
            onChange({ textures: [...textures, { name: "", image }] })
          }
        />
      </Group>
    </>
  );
}

const NONE = "none";
/** 카테고리나 상품 하나를 고른다. 고르지 않은 칸은 빈 값으로 저장한다. */
function Pick({
  shown,
  label,
  value,
  options,
  onChange,
}: {
  /** 이름을 칸 위에도 적는다. */
  shown?: boolean;
  label: string;
  value: string;
  options: { id: string; name: string }[];
  onChange(id: string): void;
}) {
  return (
    <div className="space-y-1">
      {shown && (
        <p className="text-body-sm text-soft-foreground" aria-hidden="true">
          {label}
        </p>
      )}
      <Select
        value={options.some(({ id }) => id === value) ? value : NONE}
        onValueChange={(next) => onChange(next === NONE ? "" : next)}
      >
        <SelectTrigger aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={NONE}>고르지 않음</SelectItem>
          {options.map(({ id, name }) => (
            <SelectItem key={id} value={id}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function Group({
  title,
  help,
  children,
}: {
  title: string;
  help: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3 rounded-card border border-border p-4">
      <h3 className="text-title-md">{title}</h3>
      <p className="text-body-sm text-muted-foreground">{help}</p>
      {children}
    </section>
  );
}

function Row({
  label,
  first,
  last,
  onUp,
  onDown,
  onRemove,
  children,
}: {
  label: string;
  first: boolean;
  last: boolean;
  onUp(): void;
  onDown(): void;
  onRemove(): void;
  children: ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      {children}
      <div className="ml-auto flex shrink-0">
        <Button
          type="button"
          size="icon"
          variant="ghost"
          aria-label={`${label} 위로`}
          disabled={first}
          onClick={onUp}
        >
          <ArrowUp />
        </Button>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          aria-label={`${label} 아래로`}
          disabled={last}
          onClick={onDown}
        >
          <ArrowDown />
        </Button>
        <Button
          type="button"
          size="icon"
          variant="ghost"
          aria-label={`${label} 제거`}
          onClick={onRemove}
        >
          <Trash2 />
        </Button>
      </div>
    </div>
  );
}
