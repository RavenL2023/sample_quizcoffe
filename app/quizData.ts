export type PersonalityType = "bold" | "cozy" | "sweet";

export interface PersonalityInfo {
  name: string;
  coffee: string;
  tagline: string;
}

export const personalities: Record<PersonalityType, PersonalityInfo> = {
  bold: {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "강렬함을 사는 당신",
  },
  cozy: {
    name: "Cozy Classic",
    coffee: "Medium Roast Drip",
    tagline: "한 잔의 편안함",
  },
  sweet: {
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "인생은 쓴맛 보기엔 너무 짧아",
  },
};

export interface Answer {
  text: string;
  type: PersonalityType;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export const questions: Question[] = [
  {
    question: "호그와트 기숙사를 고른다면?",
    answers: [
      { text: "그리핀도르 - 용기와 모험!", type: "bold" },
      { text: "허플퍼프 - 따뜻하고 충실한 친구", type: "cozy" },
      { text: "디저트 뷔페가 더 좋아", type: "sweet" },
    ],
  },
  {
    question: "넷플릭스 켰을 때 뭘 볼까?",
    answers: [
      { text: "액션 스릴러", type: "bold" },
      { text: "편안한 로맨스나 힐링 드라마", type: "cozy" },
      { text: "요리/베이킹 서바이벌", type: "sweet" },
    ],
  },
  {
    question: "마블 히어로 중 누구랑 점심 먹고 싶어?",
    answers: [
      { text: "토르 - 모험 얘기 듣고 싶어", type: "bold" },
      { text: "스파이더맨 - 편하고 재밌을 것 같아", type: "cozy" },
      { text: "완다 - 같이 디저트 카페 가고 싶어", type: "sweet" },
    ],
  },
  {
    question: "무인도에 하나만 가져간다면?",
    answers: [
      { text: "서바이벌 나이프", type: "bold" },
      { text: "세상에서 제일 푹신한 담요", type: "cozy" },
      { text: "무한 초콜릿 상자", type: "sweet" },
    ],
  },
  {
    question: "게임 캐릭터를 고른다면?",
    answers: [
      { text: "전사 - 앞장서서 싸운다", type: "bold" },
      { text: "힐러 - 팀을 든든하게 지킨다", type: "cozy" },
      { text: "셰프/크래프터 - 맛있는 걸 만든다", type: "sweet" },
    ],
  },
];
