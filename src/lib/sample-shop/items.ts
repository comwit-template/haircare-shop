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
    { name: "기름진", text: "저녁이면 뿌리에 기름기가 돌아요" },
    { name: "보통", text: "하루 한 번 감으면 산뜻해요" },
    { name: "건조한", text: "샴푸 후 두피가 당겨요" },
  ],
  ends: [
    { name: "가는", text: "모발이 가늘고 쉽게 처져요" },
    { name: "상한", text: "머리끝이 빗에 자주 걸려요" },
    { name: "염색한", text: "염색 후 머리끝이 뻣뻣해요" },
  ],
  rules: [
    [
      "기름진",
      "가는",
      "pistachio-shampoo",
      "linen-treatment",
      "지성 두피에는 젤 샴푸, 가는 모발에는 가벼운 크림을 추천합니다.",
    ],
    [
      "기름진",
      "상한",
      "pistachio-shampoo",
      "apricot-treatment",
      "젤 샴푸로 두피를 씻고, 엉키는 머리끝에 되직한 크림을 발라 주세요.",
    ],
    [
      "기름진",
      "염색한",
      "pistachio-shampoo",
      "tomato-treatment",
      "샴푸로 두피를 씻고, 염색한 머리끝에 약산성 트리트먼트를 발라 주세요.",
    ],
    [
      "보통",
      "가는",
      "linen-shampoo",
      "pistachio-treatment",
      "매일 쓰는 젤 샴푸와 가는 모발에 가볍게 펴 바르는 트리트먼트입니다.",
    ],
    [
      "보통",
      "상한",
      "linen-shampoo",
      "apricot-pack",
      "일주일에 두 번은 샴푸 후 머리끝에 헤어팩을 바르고 10분 뒤 헹궈 주세요.",
    ],
    [
      "보통",
      "염색한",
      "tomato-shampoo",
      "linen-treatment",
      "염색 모발용 약산성 샴푸와 가벼운 크림 트리트먼트를 추천합니다.",
    ],
    [
      "건조한",
      "가는",
      "apricot-shampoo",
      "linen-treatment",
      "건조한 두피에는 크림 샴푸, 가는 모발에는 가벼운 트리트먼트를 추천합니다.",
    ],
    [
      "건조한",
      "상한",
      "apricot-shampoo",
      "tomato-pack",
      "크림 샴푸로 두피를 씻고, 손상된 머리끝에 헤어팩을 바른 뒤 10분 후 헹궈 주세요.",
    ],
    [
      "건조한",
      "염색한",
      "apricot-shampoo",
      "tomato-treatment",
      "크림 샴푸로 두피를 씻고, 염색한 머리끝에 약산성 트리트먼트를 발라 주세요.",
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
const TO_FILL = "";
export const cosmeticFacts: [name: string, value: string][] = [
  ["전성분", TO_FILL],
  ["사용기한", TO_FILL],
  ["화장품책임판매업자", TO_FILL],
  ["만든 곳", TO_FILL],
  ["기능성화장품", TO_FILL],
  ["사용할 때 주의할 점", TO_FILL],
];
const towelFacts: [name: string, value: string][] = [
  ["크기", "26 × 65cm"],
  ["소재", TO_FILL],
  ["세탁", TO_FILL],
  ["만든 곳", TO_FILL],
];

export const detailNotice = "";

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
  text: "손끝으로 두피를 문지르고, 머리끝은 흘러내리는 거품으로 씻어 주세요.",
};
const scrub = {
  image: "use-scalp.webp",
  title: "샴푸 전 젖은 두피에",
  text: "손끝으로 가볍게 원을 그리며 문지른 뒤 알갱이가 녹으면 헹궈 주세요.",
};
const coat = {
  image: "use-ends.webp",
  title: "귀 아래부터 끝까지",
  text: "두피를 피해 머리끝부터 가볍게 쥐듯이 발라 주세요.",
};
const after = {
  image: "use-drop.webp",
  title: "머리를 감은 뒤",
  text: "수건으로 물기를 가볍게 눌러 낸 뒤 사용합니다.",
};

export const items: SampleItem[] = [
  {
    id: "pistachio-shampoo",
    label: "pistachio shampoo",
    name: "피스타치오 샴푸",
    category: "shampoo",
    ...sizes({ "300ml": 19000, "500ml": 28000 }),
    description:
      "저녁이면 모근에 기름기가 도는 분께 추천하는 투명한 젤 샴푸입니다. 거품이 빨리 나고 산뜻하게 헹궈집니다.",
    images: shots("pistachio-shampoo", "pistachio"),
    line: "피스타치오",
    texture: "젤",
    ingredients: [
      ["코코글루코사이드", "코코넛 유래 세정 성분"],
      ["베타인", "사탕무 유래 보습 성분"],
      ["글리세린", "수분을 머금는 보습 성분"],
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
    description: "가늘고 쉽게 처지는 모발에 얇게 펴 바르는 가벼운 크림입니다.",
    images: shots("pistachio-treatment", "pistachio"),
    line: "피스타치오",
    texture: "크림",
    ingredients: [
      ["베타인", "사탕무 유래 보습 성분"],
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
      ["글리세린", "수분을 머금는 보습 성분"],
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
      "샴푸 후 젖은 두피에 쓰는 묽은 토닉입니다. 끈적임 없이 마릅니다.",
    images: shots("pistachio-tonic", "pistachio"),
    line: "피스타치오",
    texture: "워터",
    ingredients: [
      ["베타인", "사탕무 유래 보습 성분"],
      ["글리세린", "수분을 머금는 보습 성분"],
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
    description: "눌린 뿌리에 뿌려 손으로 모양을 잡는 가벼운 미스트입니다.",
    images: shots("pistachio-mist", "pistachio"),
    line: "피스타치오",
    texture: "워터",
    ingredients: [
      ["베타인", "사탕무 유래 보습 성분"],
      ["글리세린", "수분을 머금는 보습 성분"],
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
      ["천일염", "물에 녹는 고운 소금 알갱이"],
      ["카올린", "피지와 스타일링 잔여물을 흡착하는 흰 점토"],
      ["글리세린", "수분을 머금는 보습 성분"],
    ],
    howto: [
      "샴푸 전에 두피를 적셔요.",
      "한 스푼을 덜어 손끝으로 둥글게 문질러요.",
      "알갱이가 녹으면 물로 헹군 뒤 샴푸로 씻어 주세요.",
    ],
    scenes: [scrub],
    facts: cosmeticFacts,
  },
  {
    id: "pistachio-towel",
    label: "pistachio towel",
    name: "피스타치오 헤어 타월",
    category: "towel",
    price: 24000,
    description:
      "머리카락을 감싸 물기를 흡수하는 도톰한 헤어 타월입니다. 끝을 비틀어 뒤쪽 단추에 고정하면 두 손이 자유롭습니다.",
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
      "샴푸 후 두피가 당기는 분께 추천하는 크림 샴푸입니다. 조밀한 거품이 남지 않도록 충분히 헹궈 주세요.",
    images: shots("apricot-shampoo", "apricot"),
    line: "살구",
    texture: "크림",
    ingredients: [
      ["살구씨오일", "가볍게 스며드는 식물 오일이에요."],
      ["베타인", "사탕무 유래 보습 성분"],
      ["글리세린", "수분을 머금는 보습 성분"],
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
      "빗에 자주 걸리는 머리끝에 바르는 되직한 크림입니다. 살구씨오일과 케라틴을 담았습니다.",
    images: shots("apricot-treatment", "apricot"),
    line: "살구",
    texture: "크림",
    ingredients: [
      ["살구씨오일", "가볍게 스며드는 식물 오일이에요."],
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
      ["글리세린", "수분을 머금는 보습 성분"],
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
    description: "건조한 두피에 손끝으로 눌러 바르는 워터 타입 에센스입니다.",
    images: shots("apricot-tonic", "apricot"),
    line: "살구",
    texture: "워터",
    ingredients: [
      ["캐모마일꽃수", "물 대신 넣은 꽃수예요."],
      ["글리세린", "수분을 머금는 보습 성분"],
      ["베타인", "사탕무 유래 보습 성분"],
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
    description:
      "머리를 말리기 전 젖은 머리끝에 한두 방울 바르는 가벼운 오일입니다.",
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
      "일주일에 두 번 트리트먼트 대신 쓰는 헤어팩입니다. 머리끝에 바르고 수건으로 10분간 감싸 주세요.",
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
      "머리카락을 감싸 물기를 흡수하는 도톰한 헤어 타월입니다. 끝을 비틀어 뒤쪽 단추에 고정하면 두 손이 자유롭습니다.",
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
      "매일 머리를 감는 분께 추천하는 젤 샴푸입니다. 묽은 제형으로 거품이 빨리 납니다.",
    images: shots("linen-shampoo", "linen"),
    line: "리넨",
    texture: "젤",
    ingredients: [
      ["코코글루코사이드", "코코넛 유래 세정 성분"],
      ["글리세린", "수분을 머금는 보습 성분"],
      ["베타인", "사탕무 유래 보습 성분"],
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
      "가는 모발에 쓰는 가벼운 크림 트리트먼트입니다. 귀 아래부터 머리끝까지 펴 발라 주세요.",
    images: shots("linen-treatment", "linen"),
    line: "리넨",
    texture: "크림",
    ingredients: [
      ["하이드롤라이즈드케라틴", "머리카락 겉을 감싸 빗질이 매끄러워요."],
      ["베타인", "사탕무 유래 보습 성분"],
      ["글리세린", "수분을 머금는 보습 성분"],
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
      ["글리세린", "수분을 머금는 보습 성분"],
      ["베타인", "사탕무 유래 보습 성분"],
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
      "마른 모발에도 뿌릴 수 있는 워터 미스트입니다. 리넨 향이 은은하게 남습니다.",
    images: shots("linen-mist", "linen"),
    line: "리넨",
    texture: "워터",
    ingredients: [
      ["글리세린", "수분을 머금는 보습 성분"],
      ["베타인", "사탕무 유래 보습 성분"],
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
      ["천일염", "물에 녹는 고운 소금 알갱이"],
      ["카올린", "피지와 스타일링 잔여물을 흡착하는 흰 점토"],
      ["베타인", "사탕무 유래 보습 성분"],
    ],
    howto: [
      "샴푸 전에 두피를 적셔요.",
      "한 스푼을 덜어 손끝으로 둥글게 문질러요.",
      "알갱이가 녹으면 물로 헹군 뒤 샴푸로 씻어 주세요.",
    ],
    scenes: [scrub],
    facts: cosmeticFacts,
  },
  {
    id: "linen-towel",
    label: "linen towel",
    name: "리넨 헤어 타월",
    category: "towel",
    price: 24000,
    description:
      "머리카락을 감싸 물기를 흡수하는 도톰한 헤어 타월입니다. 끝을 비틀어 뒤쪽 단추에 고정하면 두 손이 자유롭습니다.",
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
      "염색한 모발을 위한 약산성 크림 샴푸입니다. 거품이 적고 헹굴 때 부드럽습니다.",
    images: shots("tomato-shampoo", "tomato"),
    line: "토마토",
    texture: "크림",
    ingredients: [
      ["시트릭애씨드", "산도 조절 성분"],
      ["코코글루코사이드", "코코넛 유래 세정 성분"],
      ["글리세린", "수분을 머금는 보습 성분"],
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
      "염색 후 뻣뻣하고 엉키기 쉬운 머리끝에 바르는 약산성 크림입니다.",
    images: shots("tomato-treatment", "tomato"),
    line: "토마토",
    texture: "크림",
    ingredients: [
      ["시트릭애씨드", "산도 조절 성분"],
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
      ["베타인", "사탕무 유래 보습 성분"],
      ["글리세린", "수분을 머금는 보습 성분"],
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
      "염색한 머리끝에 윤기를 더하는 오일입니다. 머리를 말리기 전과 외출 전에 한 방울씩 발라 주세요.",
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
      "염색한 주에 쓰는 약산성 헤어팩입니다. 머리끝에 넉넉히 바르고 수건으로 10분간 감싸 주세요.",
    images: shots("tomato-pack", "tomato"),
    line: "토마토",
    texture: "크림",
    ingredients: [
      ["시트릭애씨드", "산도 조절 성분"],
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
      "머리카락을 감싸 물기를 흡수하는 도톰한 헤어 타월입니다. 끝을 비틀어 뒤쪽 단추에 고정하면 두 손이 자유롭습니다.",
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
    title: "샴푸와 두피 스크럽",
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
    title: "트리트먼트와 헤어팩",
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
    title: "단추로 고정하는 헤어 타월",
    image: "section-towel.webp",
    items: ["pistachio-towel", "apricot-towel", "linen-towel", "tomato-towel"],
  },
  {
    title: "두피 에센스·토닉과 헤어 오일",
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
