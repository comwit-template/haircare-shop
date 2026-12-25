/**
 * 견본 상점의 내용. 연결하기 전에는 이 파일을 고치면 화면이 바뀌고, `pnpm seed:catalog` 가 그대로 DB 로 옮긴다.
 * 사진은 `public/sample/` 에 두고 확장자까지 적는다. 카테고리와 상품의 `id` 는 주소로도 쓰므로 영문 소문자, 숫자, 하이픈만 쓴다.
 * 상품의 첫 사진은 바탕을 지운 4:5 사진이다. 화면이 뒤에 그 줄의 색을 깐다.
 */
type Option = { name: string; values: string[] };
export type SampleItem = {
  id: string;
  name: string;
  /** 상품명 위에 굵게 나오는 영어 이름. */
  label?: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  /** 옵션마다 값을 모두 곱해 SKU 를 만든다. 비우면 옵션 없는 상품 하나다. */
  options?: Option[];
  /** 옵션 조합마다 값이 다를 때. 값을 `/` 로 잇고, 싼 것부터 적는다. */
  prices?: Record<string, number>;
  /** 품절로 보일 옵션 조합. 값을 `/` 로 잇는다. */
  soldOut?: string[];
  /** 옵션 값에 붙이는 색과 사진. */
  swatches?: { value: string; color?: string; image?: string }[];
  /** 아래 `lines` 의 이름. 배너 아래 끝에 걸치는 다섯 개와 사진 뒤 바탕색이 여기서 나온다. */
  line?: string;
  /** 아래 `textures` 의 이름. */
  texture?: string;
  ingredients?: [name: string, text: string][];
  howto?: string[];
  scenes?: { image: string; title: string; text: string }[];
  facts?: [name: string, value: string][];
  table?: { title: string; columns: string[]; rows: string[][] };
};

/** 견본 사진의 크기. 종류는 파일 이름의 앞과 끝으로 안다. */
export function pictureSize(file: string): [width: number, height: number] {
  if (/^banner.+-m\./.test(file)) return [1080, 1350];
  if (file.startsWith("banner")) return [2100, 900];
  if (file.startsWith("texture")) return [900, 900];
  if (file === "zone-m.webp") return [800, 1600];
  return [1000, 1250];
}

export const categories: { id: string; name: string; image?: string }[] = [
  { id: "shampoo", name: "샴푸" },
  { id: "treatment", name: "트리트먼트" },
  { id: "scalp", name: "두피" },
  { id: "finish", name: "마무리" },
  { id: "towel", name: "타월" },
];

/** 색 한 줄. 배너 사진의 벽 색과 같아야 상품과 벽이 이어져 보인다. */
export const lines = [
  {
    id: "pistachio",
    name: "피스타치오",
    color: "#b9c795",
    text: "피스타치오와 무화과 잎 향",
  },
  {
    id: "apricot",
    name: "살구",
    color: "#f0b48d",
    text: "살구와 캐모마일 향",
  },
  {
    id: "linen",
    name: "리넨",
    color: "#bcd2df",
    text: "흰 비누와 마른 리넨 향",
  },
  {
    id: "tomato",
    name: "토마토",
    color: "#dd6a50",
    text: "토마토 잎과 자몽 향",
  },
];

export const textures = [
  { name: "젤", image: "texture-gel.webp" },
  { name: "크림", image: "texture-cream.webp" },
  { name: "워터", image: "texture-water.webp" },
  { name: "오일", image: "texture-oil.webp" },
  { name: "스크럽", image: "texture-scrub.webp" },
];

/**
 * 두피와 모발 짝짓기. 두피와 머리끝마다 샴푸 하나, 트리트먼트 하나를 정한다.
 * 규칙이 없는 조합은 카테고리의 첫 상품이 나온다.
 */
export const pair = {
  shampooCategory: "shampoo",
  treatmentCategory: "treatment",
  image: "zone.webp",
  mobileImage: "zone-m.webp",
  scalps: [
    { name: "기름진", text: "저녁이면 뿌리가 눌려요" },
    { name: "보통", text: "하루 한 번 감으면 괜찮아요" },
    { name: "건조한", text: "감고 나면 당겨요" },
  ],
  ends: [
    { name: "가는", text: "금방 가라앉아요" },
    { name: "상한", text: "빗으면 걸려요" },
    { name: "염색한", text: "색을 낸 머리예요" },
  ],
  rules: [
    [
      "기름진",
      "가는",
      "pistachio-shampoo",
      "linen-treatment",
      "두피는 산뜻하게 씻고, 끝은 가볍게 덮어요.",
    ],
    [
      "기름진",
      "상한",
      "pistachio-shampoo",
      "apricot-treatment",
      "두피는 산뜻하게 씻고, 되직한 크림은 끝에만 발라요.",
    ],
    [
      "기름진",
      "염색한",
      "pistachio-shampoo",
      "tomato-treatment",
      "거품은 두피에만 두고, 끝은 약산성 크림으로 감싸요.",
    ],
    [
      "보통",
      "가는",
      "linen-shampoo",
      "pistachio-treatment",
      "매일 쓰는 샴푸에 얇게 펴지는 트리트먼트를 더해요.",
    ],
    [
      "보통",
      "상한",
      "linen-shampoo",
      "apricot-pack",
      "샴푸는 가볍게, 일주일에 두 번은 팩으로 바꿔요.",
    ],
    [
      "보통",
      "염색한",
      "tomato-shampoo",
      "linen-treatment",
      "색을 낸 머리는 샴푸부터 약산성으로 골라요.",
    ],
    [
      "건조한",
      "가는",
      "apricot-shampoo",
      "linen-treatment",
      "두피는 크림 거품으로, 끝은 무겁지 않게 마무리해요.",
    ],
    [
      "건조한",
      "상한",
      "apricot-shampoo",
      "tomato-pack",
      "두피도 끝도 되직하게. 헹구는 시간을 넉넉히 잡아요.",
    ],
    [
      "건조한",
      "염색한",
      "apricot-shampoo",
      "tomato-treatment",
      "크림 거품으로 천천히 감고, 끝은 약산성으로 닫아요.",
    ],
  ] as [
    scalp: string,
    ends: string,
    shampoo: string,
    treatment: string,
    text: string,
  ][],
};

/** 판매자만 아는 정보. 견본에는 지어 적지 않는다. */
const TO_FILL = "포장에 적힌 그대로 채울 자리예요";
export const cosmeticFacts: [name: string, value: string][] = [
  ["전성분", TO_FILL],
  ["사용기한", TO_FILL],
  ["화장품책임판매업자", TO_FILL],
  ["만든 곳", TO_FILL],
  ["기능성화장품", "심사받거나 보고한 제품만 그 내용을 적을 자리예요"],
  ["사용할 때 주의할 점", TO_FILL],
];
const towelFacts: [name: string, value: string][] = [
  ["크기", "26 × 65cm"],
  ["소재", "판매자가 확인해 적을 자리예요"],
  ["세탁", "판매자가 확인해 적을 자리예요"],
  ["만든 곳", "판매자가 확인해 적을 자리예요"],
];

export const detailNotice = "사진은 AI로 만들었고 가격, 용량, 재고는 예시예요.";

const shots = (id: string, line: string) => [
  `${id}.webp`,
  `still-${line}.webp`,
];
const sizes = (prices: Record<string, number>) => ({
  price: Object.values(prices)[0],
  options: [{ name: "용량", values: Object.keys(prices) }],
  prices,
});
const wash = {
  image: "use-scalp.webp",
  title: "거품은 두피에만",
  text: "손끝으로 두피를 문지르고, 머리끝은 흘러내리는 거품으로 충분해요.",
};
const coat = {
  image: "use-ends.webp",
  title: "귀 아래부터 끝까지",
  text: "두피는 비워 두고 머리끝부터 쥐듯이 발라요.",
};
const after = {
  image: "use-drop.webp",
  title: "감고 나서 바로",
  text: "수건으로 물기를 눌러 낸 다음, 마르기 전에 써요.",
};

export const items: SampleItem[] = [
  {
    id: "pistachio-shampoo",
    label: "pistachio shampoo",
    name: "피스타치오 샴푸",
    category: "shampoo",
    ...sizes({ "300ml": 19000, "500ml": 28000 }),
    description:
      "저녁이면 뿌리가 눌리는 두피를 위한 투명한 젤 샴푸예요. 거품이 빨리 나고 깨끗하게 헹궈져요.",
    images: shots("pistachio-shampoo", "pistachio"),
    line: "피스타치오",
    texture: "젤",
    ingredients: [
      ["코코글루코사이드", "코코넛에서 얻은 세정 성분이에요."],
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "두피까지 충분히 적신 다음 손에서 거품을 내요.",
      "손끝으로 두피를 2분쯤 문질러요.",
      "미지근한 물로 뒷머리까지 꼼꼼히 헹궈요.",
    ],
    scenes: [wash],
    facts: cosmeticFacts,
  },
  {
    id: "pistachio-treatment",
    label: "pistachio treatment",
    name: "피스타치오 트리트먼트",
    category: "treatment",
    ...sizes({ "200ml": 22000 }),
    description:
      "얇게 펴지는 가벼운 크림이에요. 머리카락이 가늘어 금방 가라앉는 분도 무겁지 않게 써요.",
    images: shots("pistachio-treatment", "pistachio"),
    line: "피스타치오",
    texture: "크림",
    ingredients: [
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "수건으로 물기를 한 번 눌러 내요.",
      "귀 아래부터 머리끝까지 쥐듯이 발라요.",
      "3분 뒤 미끄러운 느낌이 조금 남을 때까지 헹궈요.",
    ],
    scenes: [coat],
    facts: cosmeticFacts,
  },
  {
    id: "pistachio-tonic",
    label: "pistachio tonic",
    name: "피스타치오 두피 토닉",
    category: "scalp",
    ...sizes({ "100ml": 24000 }),
    description:
      "감고 난 두피에 바로 떨어뜨리는 묽은 토닉이에요. 끈적임 없이 말라요.",
    images: shots("pistachio-tonic", "pistachio"),
    line: "피스타치오",
    texture: "워터",
    ingredients: [
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "수건으로 두피의 물기를 눌러 내요.",
      "가르마를 나눠 두피에 서너 번 떨어뜨려요.",
      "손끝으로 눌러 펴고 헹구지 않아요.",
    ],
    scenes: [after],
    facts: cosmeticFacts,
  },
  {
    id: "pistachio-mist",
    label: "pistachio mist",
    name: "피스타치오 헤어 미스트",
    category: "finish",
    ...sizes({ "120ml": 18000 }),
    description:
      "눌린 뿌리에 뿌리고 손으로 빗으면 모양이 다시 살아나는 가벼운 미스트예요.",
    images: shots("pistachio-mist", "pistachio"),
    line: "피스타치오",
    texture: "워터",
    ingredients: [
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "젖은 머리나 마른 머리에 한 뼘 떨어져 뿌려요.",
      "손가락으로 빗어 모양을 잡아요.",
    ],
    scenes: [after],
    facts: cosmeticFacts,
  },
  {
    id: "pistachio-scrub",
    label: "pistachio scrub",
    name: "피스타치오 두피 스크럽",
    category: "scalp",
    ...sizes({ "200g": 26000 }),
    description:
      "샴푸 전에 쓰는 고운 소금 스크럽이에요. 두피에 남은 스타일링 제품을 문질러 씻어 내요.",
    images: shots("pistachio-scrub", "pistachio"),
    line: "피스타치오",
    texture: "스크럽",
    ingredients: [
      ["천일염", "물에 닿으면 녹는 고운 알갱이예요."],
      ["카올린", "남은 피지와 스타일링 제품을 붙잡는 흰 점토예요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "샴푸 전에 두피를 적셔요.",
      "한 스푼을 덜어 손끝으로 둥글게 문질러요.",
      "알갱이가 녹으면 헹구고 샴푸로 이어 가요.",
    ],
    scenes: [wash],
    facts: cosmeticFacts,
  },
  {
    id: "pistachio-towel",
    label: "pistachio towel",
    name: "피스타치오 헤어 타월",
    category: "towel",
    price: 24000,
    description:
      "도톰한 올이 물기를 빨리 먹는 머리 수건이에요. 뒤에 단추가 있어 감은 채로 움직여도 풀리지 않아요.",
    images: shots("pistachio-towel", "pistachio"),
    line: "피스타치오",
    howto: [
      "머리를 숙이고 수건으로 뒤에서 앞으로 감싸요.",
      "끝을 비틀어 올려 뒤쪽 단추에 걸어요.",
      "10분쯤 두었다가 풀고 말려요.",
    ],
    facts: towelFacts,
  },
  {
    id: "apricot-shampoo",
    label: "apricot shampoo",
    name: "살구 샴푸",
    category: "shampoo",
    ...sizes({ "300ml": 21000, "500ml": 31000 }),
    description:
      "감고 나면 당기는 두피를 위한 크림 샴푸예요. 거품이 조밀하고 천천히 헹궈져요.",
    images: shots("apricot-shampoo", "apricot"),
    line: "살구",
    texture: "크림",
    ingredients: [
      ["살구씨오일", "가볍게 스며드는 식물 오일이에요."],
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "두피까지 충분히 적신 다음 손에서 거품을 내요.",
      "손끝으로 두피를 2분쯤 문질러요.",
      "미지근한 물로 뒷머리까지 꼼꼼히 헹궈요.",
    ],
    scenes: [wash],
    facts: cosmeticFacts,
  },
  {
    id: "apricot-treatment",
    label: "apricot treatment",
    name: "살구 트리트먼트",
    category: "treatment",
    ...sizes({ "200ml": 24000 }),
    description:
      "빗으면 걸리는 머리끝에 바르는 되직한 크림이에요. 헹군 뒤에도 끝이 촉촉해요.",
    images: shots("apricot-treatment", "apricot"),
    line: "살구",
    texture: "크림",
    ingredients: [
      ["살구씨오일", "가볍게 스며드는 식물 오일이에요."],
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "수건으로 물기를 한 번 눌러 내요.",
      "귀 아래부터 머리끝까지 쥐듯이 발라요.",
      "3분 뒤 미끄러운 느낌이 조금 남을 때까지 헹궈요.",
    ],
    scenes: [coat],
    facts: cosmeticFacts,
  },
  {
    id: "apricot-tonic",
    label: "apricot tonic",
    name: "살구 두피 에센스",
    category: "scalp",
    ...sizes({ "100ml": 26000 }),
    description:
      "건조한 두피에 눌러 바르는 에센스예요. 물처럼 떨어지고 촉촉하게 남아요.",
    images: shots("apricot-tonic", "apricot"),
    line: "살구",
    texture: "워터",
    ingredients: [
      ["캐모마일꽃수", "물 대신 넣은 꽃수예요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
    ],
    howto: [
      "수건으로 두피의 물기를 눌러 내요.",
      "가르마를 나눠 두피에 서너 번 떨어뜨려요.",
      "손끝으로 눌러 펴고 헹구지 않아요.",
    ],
    scenes: [after],
    facts: cosmeticFacts,
  },
  {
    id: "apricot-oil",
    label: "apricot oil",
    name: "살구 헤어 오일",
    category: "finish",
    ...sizes({ "80ml": 26000 }),
    description: "말리기 전 머리끝에 두 방울이면 되는 가벼운 오일이에요.",
    images: shots("apricot-oil", "apricot"),
    line: "살구",
    texture: "오일",
    ingredients: [
      ["살구씨오일", "가볍게 스며드는 식물 오일이에요."],
      ["동백오일", "끝에 윤기를 남겨요."],
    ],
    howto: [
      "손바닥에 한두 방울을 펴요.",
      "젖은 머리끝을 쥐듯이 바르고 말려요.",
    ],
    scenes: [after],
    facts: cosmeticFacts,
  },
  {
    id: "apricot-pack",
    label: "apricot pack",
    name: "살구 헤어팩",
    category: "treatment",
    ...sizes({ "200g": 32000 }),
    description:
      "수건으로 감싸고 10분 두는 되직한 팩이에요. 트리트먼트 대신 일주일에 두 번 써요.",
    images: shots("apricot-pack", "apricot"),
    line: "살구",
    texture: "크림",
    ingredients: [
      ["살구씨오일", "가볍게 스며드는 식물 오일이에요."],
      ["동백오일", "끝에 윤기를 남겨요."],
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
    ],
    howto: [
      "샴푸 뒤 물기를 꼭 짜요.",
      "머리끝에 넉넉히 바르고 수건으로 감싸요.",
      "10분 뒤 헹궈요. 일주일에 두 번이면 충분해요.",
    ],
    scenes: [coat],
    facts: cosmeticFacts,
  },
  {
    id: "apricot-towel",
    label: "apricot towel",
    name: "살구 헤어 타월",
    category: "towel",
    price: 24000,
    description:
      "도톰한 올이 물기를 빨리 먹는 머리 수건이에요. 뒤에 단추가 있어 감은 채로 움직여도 풀리지 않아요.",
    images: shots("apricot-towel", "apricot"),
    line: "살구",
    howto: [
      "머리를 숙이고 수건으로 뒤에서 앞으로 감싸요.",
      "끝을 비틀어 올려 뒤쪽 단추에 걸어요.",
      "10분쯤 두었다가 풀고 말려요.",
    ],
    facts: towelFacts,
  },
  {
    id: "linen-shampoo",
    label: "linen shampoo",
    name: "리넨 샴푸",
    category: "shampoo",
    ...sizes({ "300ml": 18000, "500ml": 26000 }),
    description:
      "하루 한 번 감는 분을 위한 기본 샴푸예요. 묽은 젤이 금방 거품으로 바뀌어요.",
    images: shots("linen-shampoo", "linen"),
    line: "리넨",
    texture: "젤",
    ingredients: [
      ["코코글루코사이드", "코코넛에서 얻은 세정 성분이에요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
    ],
    howto: [
      "두피까지 충분히 적신 다음 손에서 거품을 내요.",
      "손끝으로 두피를 2분쯤 문질러요.",
      "미지근한 물로 뒷머리까지 꼼꼼히 헹궈요.",
    ],
    scenes: [wash],
    facts: cosmeticFacts,
  },
  {
    id: "linen-treatment",
    label: "linen treatment",
    name: "리넨 트리트먼트",
    category: "treatment",
    ...sizes({ "200ml": 21000 }),
    description:
      "가는 머리끝을 가볍게 덮는 트리트먼트예요. 말리고 나면 손가락이 끝까지 지나가요.",
    images: shots("linen-treatment", "linen"),
    line: "리넨",
    texture: "크림",
    ingredients: [
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "수건으로 물기를 한 번 눌러 내요.",
      "귀 아래부터 머리끝까지 쥐듯이 발라요.",
      "3분 뒤 미끄러운 느낌이 조금 남을 때까지 헹궈요.",
    ],
    scenes: [coat],
    facts: cosmeticFacts,
  },
  {
    id: "linen-tonic",
    label: "linen tonic",
    name: "리넨 두피 토닉",
    category: "scalp",
    ...sizes({ "100ml": 23000 }),
    description:
      "아침저녁으로 쓰기 좋은 맑은 토닉이에요. 두피에 떨어뜨리고 손끝으로 눌러요.",
    images: shots("linen-tonic", "linen"),
    line: "리넨",
    texture: "워터",
    ingredients: [
      ["글리세린", "물기를 머금는 보습 성분이에요."],
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
    ],
    howto: [
      "수건으로 두피의 물기를 눌러 내요.",
      "가르마를 나눠 두피에 서너 번 떨어뜨려요.",
      "손끝으로 눌러 펴고 헹구지 않아요.",
    ],
    scenes: [after],
    facts: cosmeticFacts,
  },
  {
    id: "linen-mist",
    label: "linen mist",
    name: "리넨 헤어 미스트",
    category: "finish",
    ...sizes({ "120ml": 17000 }),
    description:
      "마른 머리에 뿌리는 물 같은 미스트예요. 갓 마른 리넨 향이 옅게 남아요.",
    images: shots("linen-mist", "linen"),
    line: "리넨",
    texture: "워터",
    ingredients: [
      ["글리세린", "물기를 머금는 보습 성분이에요."],
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
    ],
    howto: [
      "젖은 머리나 마른 머리에 한 뼘 떨어져 뿌려요.",
      "손가락으로 빗어 모양을 잡아요.",
    ],
    scenes: [after],
    facts: cosmeticFacts,
  },
  {
    id: "linen-scrub",
    label: "linen scrub",
    name: "리넨 두피 스크럽",
    category: "scalp",
    ...sizes({ "200g": 25000 }),
    description:
      "일주일에 한 번, 샴푸 전에 두피를 문질러 씻는 고운 스크럽이에요.",
    images: shots("linen-scrub", "linen"),
    line: "리넨",
    texture: "스크럽",
    ingredients: [
      ["천일염", "물에 닿으면 녹는 고운 알갱이예요."],
      ["카올린", "남은 피지와 스타일링 제품을 붙잡는 흰 점토예요."],
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
    ],
    howto: [
      "샴푸 전에 두피를 적셔요.",
      "한 스푼을 덜어 손끝으로 둥글게 문질러요.",
      "알갱이가 녹으면 헹구고 샴푸로 이어 가요.",
    ],
    scenes: [wash],
    facts: cosmeticFacts,
  },
  {
    id: "linen-towel",
    label: "linen towel",
    name: "리넨 헤어 타월",
    category: "towel",
    price: 24000,
    description:
      "도톰한 올이 물기를 빨리 먹는 머리 수건이에요. 뒤에 단추가 있어 감은 채로 움직여도 풀리지 않아요.",
    images: shots("linen-towel", "linen"),
    line: "리넨",
    howto: [
      "머리를 숙이고 수건으로 뒤에서 앞으로 감싸요.",
      "끝을 비틀어 올려 뒤쪽 단추에 걸어요.",
      "10분쯤 두었다가 풀고 말려요.",
    ],
    facts: towelFacts,
  },
  {
    id: "tomato-shampoo",
    label: "tomato shampoo",
    name: "토마토 샴푸",
    category: "shampoo",
    ...sizes({ "300ml": 22000, "500ml": 32000 }),
    soldOut: ["500ml"],
    description:
      "색을 낸 머리를 위한 약산성 크림 샴푸예요. 거품이 적고 미끄럽게 헹궈져요.",
    images: shots("tomato-shampoo", "tomato"),
    line: "토마토",
    texture: "크림",
    ingredients: [
      ["시트릭애씨드", "약산성으로 맞추는 데 써요."],
      ["코코글루코사이드", "코코넛에서 얻은 세정 성분이에요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "두피까지 충분히 적신 다음 손에서 거품을 내요.",
      "손끝으로 두피를 2분쯤 문질러요.",
      "미지근한 물로 뒷머리까지 꼼꼼히 헹궈요.",
    ],
    scenes: [wash],
    facts: cosmeticFacts,
  },
  {
    id: "tomato-treatment",
    label: "tomato treatment",
    name: "토마토 트리트먼트",
    category: "treatment",
    ...sizes({ "200ml": 25000 }),
    description:
      "염색하고 뻣뻣해진 끝에 바르는 약산성 크림이에요. 헹구는 동안 엉킨 끝이 풀려요.",
    images: shots("tomato-treatment", "tomato"),
    line: "토마토",
    texture: "크림",
    ingredients: [
      ["시트릭애씨드", "약산성으로 맞추는 데 써요."],
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
      ["동백오일", "끝에 윤기를 남겨요."],
    ],
    howto: [
      "수건으로 물기를 한 번 눌러 내요.",
      "귀 아래부터 머리끝까지 쥐듯이 발라요.",
      "3분 뒤 미끄러운 느낌이 조금 남을 때까지 헹궈요.",
    ],
    scenes: [coat],
    facts: cosmeticFacts,
  },
  {
    id: "tomato-tonic",
    label: "tomato tonic",
    name: "토마토 두피 토닉",
    category: "scalp",
    ...sizes({ "100ml": 25000 }),
    description:
      "풋풋한 토마토 잎 향이 먼저 나는 두피 토닉이에요. 바르고 바로 말려도 돼요.",
    images: shots("tomato-tonic", "tomato"),
    line: "토마토",
    texture: "워터",
    ingredients: [
      ["베타인", "사탕무에서 얻은 보습 성분이에요."],
      ["글리세린", "물기를 머금는 보습 성분이에요."],
    ],
    howto: [
      "수건으로 두피의 물기를 눌러 내요.",
      "가르마를 나눠 두피에 서너 번 떨어뜨려요.",
      "손끝으로 눌러 펴고 헹구지 않아요.",
    ],
    scenes: [after],
    facts: cosmeticFacts,
  },
  {
    id: "tomato-oil",
    label: "tomato oil",
    name: "토마토 헤어 오일",
    category: "finish",
    ...sizes({ "80ml": 27000 }),
    description:
      "색을 낸 머리끝에 윤기를 더하는 오일이에요. 말리기 전과 외출 전에 한 방울씩 써요.",
    images: shots("tomato-oil", "tomato"),
    line: "토마토",
    texture: "오일",
    ingredients: [
      ["동백오일", "끝에 윤기를 남겨요."],
      ["살구씨오일", "가볍게 스며드는 식물 오일이에요."],
    ],
    howto: [
      "손바닥에 한두 방울을 펴요.",
      "젖은 머리끝을 쥐듯이 바르고 말려요.",
    ],
    scenes: [after],
    facts: cosmeticFacts,
  },
  {
    id: "tomato-pack",
    label: "tomato pack",
    name: "토마토 헤어팩",
    category: "treatment",
    ...sizes({ "200g": 34000 }),
    description:
      "염색한 주에 쓰는 약산성 팩이에요. 끝에 두껍게 바르고 수건으로 감싸요.",
    images: shots("tomato-pack", "tomato"),
    line: "토마토",
    texture: "크림",
    ingredients: [
      ["시트릭애씨드", "약산성으로 맞추는 데 써요."],
      ["동백오일", "끝에 윤기를 남겨요."],
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
    ],
    howto: [
      "샴푸 뒤 물기를 꼭 짜요.",
      "머리끝에 넉넉히 바르고 수건으로 감싸요.",
      "10분 뒤 헹궈요. 일주일에 두 번이면 충분해요.",
    ],
    scenes: [coat],
    facts: cosmeticFacts,
  },
  {
    id: "tomato-towel",
    label: "tomato towel",
    name: "토마토 헤어 타월",
    category: "towel",
    price: 24000,
    description:
      "도톰한 올이 물기를 빨리 먹는 머리 수건이에요. 뒤에 단추가 있어 감은 채로 움직여도 풀리지 않아요.",
    images: shots("tomato-towel", "tomato"),
    line: "토마토",
    howto: [
      "머리를 숙이고 수건으로 뒤에서 앞으로 감싸요.",
      "끝을 비틀어 올려 뒤쪽 단추에 걸어요.",
      "10분쯤 두었다가 풀고 말려요.",
    ],
    facts: towelFacts,
  },
];

/** 첫 화면 배너. 줄마다 PC 용 21:9 와 휴대폰용 4:5 를 따로 둔다. */
export const banners: {
  image: string;
  mobileImage?: string;
  alt: string;
  line?: string;
  title?: string;
  text?: string;
  href?: string;
}[] = lines.map(({ id, name, text }) => ({
  image: `banner-${id}.webp`,
  mobileImage: `banner-${id}-m.webp`,
  alt: `${name}색 벽 앞에서 같은 색 수건을 머리에 높이 감은 사람`,
  line: name,
  title: name,
  text,
}));

export const sections: { title: string; image?: string; items: string[] }[] = [
  {
    title: "두피부터",
    items: [
      "pistachio-shampoo",
      "apricot-shampoo",
      "linen-shampoo",
      "tomato-shampoo",
      "pistachio-scrub",
      "linen-scrub",
    ],
  },
  {
    title: "머리끝까지",
    items: [
      "pistachio-treatment",
      "apricot-treatment",
      "linen-treatment",
      "tomato-treatment",
      "apricot-pack",
      "tomato-pack",
    ],
  },
  {
    title: "감아 두는 10분",
    image: "section-towel.webp",
    items: ["pistachio-towel", "apricot-towel", "linen-towel", "tomato-towel"],
  },
  {
    title: "헹군 다음에",
    items: [
      "pistachio-tonic",
      "apricot-tonic",
      "linen-tonic",
      "tomato-tonic",
      "apricot-oil",
      "tomato-oil",
    ],
  },
];
