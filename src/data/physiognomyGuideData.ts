export interface FiveElementType {
  id: 'wood' | 'fire' | 'earth' | 'metal' | 'water';
  name: string;
  hanja: string;
  faceShape: string;
  bodyAndAura: string;
  personality: string;
  caution: string;
  colorClass: string;
}

export interface ThreeJungItem {
  id: string;
  name: string;
  hanja: string;
  area: string;
  age: string;
  meaning: string;
  good: string;
  bad: string;
}

export interface FourDokItem {
  name: string;
  hanja: string;
  feature: string;
  effect: string;
}

export const FIVE_ELEMENTS: FiveElementType[] = [
  {
    id: 'wood',
    name: '목형 (木形)',
    hanja: '木',
    faceShape: '얼굴이 길고 곧은 편',
    bodyAndAura: '몸집이 가느다랗고 자태가 늘씬하며 늠름함',
    personality: '행동력과 추진력이 강하고 학문·기획·성장의 기운이 강함',
    caution: '금(金)형 사람을 상대하기 어려움 (쇠가 나무를 다치게 함)',
    colorClass: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  },
  {
    id: 'fire',
    name: '화형 (火形)',
    hanja: '火',
    faceShape: '이마보다 턱이 넓은 삼각형',
    bodyAndAura: '살빛이 붉은 편이고 모든 것이 격렬하며 에너지가 넘침',
    personality: '인정미가 있고 열정적이나 성질이 조급할 수 있음',
    caution: '수(水)형 사람을 상대하기 어려움 (물이 불을 꺼버림)',
    colorClass: 'bg-rose-50 border-rose-200 text-rose-900',
  },
  {
    id: 'earth',
    name: '토형 (土形)',
    hanja: '土',
    faceShape: '두텁고 무게감 있는 넉넉한 얼굴',
    bodyAndAura: '몸에 살이 많고 수족이 짧은 편이며 아담하고 묵직함',
    personality: '신의가 두텁고 포용력이 있으며 중심을 잘 잡음',
    caution: '목(木)형 사람을 상대하기 어려움 (나무가 흙의 양분을 빼앗음)',
    colorClass: 'bg-amber-50 border-amber-200 text-amber-900',
  },
  {
    id: 'metal',
    name: '금형 (金形)',
    hanja: '金',
    faceShape: '모가 나고 사각형이며 살결이 희고 맑음',
    bodyAndAura: '뼈대가 견실하고 귀가 단단하며 정갈한 인상',
    personality: '조리가 정연하고 결단력과 원칙·의지가 강함',
    caution: '화(火)형 사람을 상대하기 어려움 (불이 쇠를 녹여버림)',
    colorClass: 'bg-slate-50 border-slate-300 text-slate-900',
  },
  {
    id: 'water',
    name: '수형 (水形)',
    hanja: '水',
    faceShape: '둥글고 살이 탐스럽게 많으며 몽실몽실함',
    bodyAndAura: '몸이 풍만하고 피부가 다소 짙거나 윤기가 흐름',
    personality: '감수성이 예민하고 유연하며 지혜와 적응력이 뛰어남',
    caution: '토(土)형 사람을 상대하기 어려움 (흙이 물의 흐름을 막음)',
    colorClass: 'bg-sky-50 border-sky-200 text-sky-900',
  },
];

export const THREE_JUNG: ThreeJungItem[] = [
  {
    id: 'upper',
    name: '상정 (上停)',
    hanja: '上停',
    area: '이마 ~ 눈썹',
    age: '15세 ~ 30세 (초년운)',
    meaning: '지능, 조상운, 상상력, 학문운, 윗사람과의 인연',
    good: '이마가 넓고 높으며 둥글고 매끄러움',
    bad: '이마가 좁고 낮거나 울퉁불퉁하고 주름·흉터가 많음',
  },
  {
    id: 'middle',
    name: '중정 (中停)',
    hanja: '中停',
    area: '눈썹 ~ 코끝',
    age: '31세 ~ 50세 (중년운)',
    meaning: '사회운, 능력, 실행력, 재물운, 인간관계',
    good: '눈이 맑고 또렷하며 코가 반듯하고 광대가 적당함',
    bad: '눈이 흐리고 코가 휘거나 낮으며 광대가 과도하게 돌출됨',
  },
  {
    id: 'lower',
    name: '하정 (下停)',
    hanja: '下停',
    area: '코끝 ~ 턱끝',
    age: '51세 이후 (말년운)',
    meaning: '말년운, 재물운, 건강, 부하운, 생활력',
    good: '입이 단정하고 입술이 두툼하며 턱이 넓고 두꺼움',
    bad: '입이 비뚤거나 얇고 턱이 좁고 뾰족하며 볼에 살이 없음',
  },
];

export const FOUR_DOK: FourDokItem[] = [
  {
    name: '악독 (惡毒)',
    hanja: '惡毒',
    feature: '인중이 짧고 좁으며 얕거나 끊어진 상',
    effect: '인정이 부족해 보이기 쉽고 인복이 약할 수 있으므로 너그러운 마음가짐이 중요합니다.',
  },
  {
    name: '관독 (官毒)',
    hanja: '官毒',
    feature: '눈빛이 흐리고 눈동자가 위아래로 흔들리는 상',
    effect: '정신이 산만해 판단력이 흐려지고 구설·시비가 따르기 쉬우니 집중과 신중함이 필요합니다.',
  },
  {
    name: '업독 (業毒)',
    hanja: '業毒',
    feature: '코가 삐뚤어지고 콧구멍이 들여다보이는 상',
    effect: '재물이 모이지 않고 직업·사업에 파란이 잦을 수 있어 계획적인 재무 관리가 좋습니다.',
  },
  {
    name: '사독 (死毒)',
    hanja: '死毒',
    feature: '입이 삐뚤어지고 입꼬리가 처지며 색이 탁한 상',
    effect: '말로 인한 화와 인연운 약화가 따르기 쉬우니 구덕(좋은 말버릇)을 쌓는 것이 좋습니다.',
  },
];
