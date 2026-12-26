/** 가게 이름과 정보. 화면 제목, 앱 이름, 공유 문구, 하단 정보가 모두 여기서 나온다. 판매를 시작하기 전에 실제 정보로 바꾼다. */
export const shopInfo = {
  name: "라스트린스",
  /** 머리글, 첫 화면, 하단에 글자 그대로 나오는 로고. 영어 소문자 12자까지 첫 화면에 한 줄로 들어간다. */
  wordmark: "last rinse",
  /** 검색 결과와 공유 미리보기에 나오는 한 문장. */
  description:
    "두피 상태에 맞는 샴푸와 모발에 맞는 트리트먼트 또는 헤어팩을 추천합니다.",
  company: "라스트린스",
  owner: "",
  businessNumber: "",
  mailOrderNumber: "",
  address: "",
  /** 하단에 나온다. 비우면 나오지 않는다. */
  hours: "평일 10:00–17:00",
  /** 배송 안내. 상품 상세의 구매 버튼 아래에 나온다. 비우면 나오지 않는다. */
  delivery: "",
  phone: "",
  email: "",
} as const;
