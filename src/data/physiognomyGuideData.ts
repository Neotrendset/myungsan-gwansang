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

export interface HandShapeSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export const HAND_SHAPE_TITLE = '손 모양과 손님 성격, 크기와 살과 손끝';

export const HAND_SHAPE_INTRO: string[] = [
  '크기와 살과 손가락 모양으로 그 사람의 성격을 짚을 수 있습니다.',
  '손이 크고 작은 것은 그 사람의 체격과 비교해서 정합니다.',
];

export const HAND_SHAPES: HandShapeSection[] = [
  {
    id: 'size',
    title: '큰 손과 작은 손',
    paragraphs: [
      '손이 큰 사람은 섬세하고 손재간이 있습니다. 모든 일에 세심하고 일을 할 때도 꼼꼼하며 생각이 깊습니다.',
      '손이 작은 사람은 의외로 큰 것을 좋아합니다. 자질구레한 일에는 별로 흥미를 보이지 않지요.',
    ],
  },
  {
    id: 'reach',
    title: '손 내미는 모양',
    paragraphs: [
      '손을 크게 벌려 내미는 사람은 적극적이고 행동이 앞섭니다. 오므리면서 내미는 사람은 소심하고 내성적입니다.',
    ],
  },
  {
    id: 'flesh',
    title: '손의 살과 탄력',
    paragraphs: [
      '살이 두텁고 손바닥이 고무공처럼 탄력 있는 사람은 노력가입니다. 역경에도 지지 않고 인생을 이겨 나갑니다. 몸이 튼튼하고 애정도 풍부하고요.',
      '살이 두터워도 탄력이 없으면 계획성과 인내심이 부족하다고 봅니다. 한때 성공해도 오래 이어 가기 어렵습니다. 사람이 좋아서 남에게 속기도 쉽습니다.',
      '살이 엷고 부드러움이 없는 손은 행동력이 부족한 손입니다. 앞에 나서기보다 단체의 일원으로 일하는 편이 좋습니다.',
    ],
  },
  {
    id: 'pointed-conic',
    title: '첨두형과 원추형',
    paragraphs: [
      '첨두형은 손가락이 끝으로 갈수록 가늘어지는 손입니다. 직감이 뛰어나고 상상력이 풍부한데 마음이 늘 흔들립니다. 규칙적으로 정해진 생활을 싫어해서 서비스업이나 물장사를 하는 사람이 많습니다.',
      '이 손에는 색채 감각이 좋고 영감이 뛰어난 사람도 나옵니다.',
      '원추형은 손끝이 가늘지만 손가락 전체가 둥글게 보이는 손입니다. 사교에 능해서 모임에서 인기가 있습니다. 동정심이 있어 친구나 친지를 아낌없이 돕는 사람도 있고요. 남녀 모두 자유로운 생활을 하고 싶어 합니다.',
    ],
  },
  {
    id: 'thinker-glove',
    title: '사고형과 글러브형',
    paragraphs: [
      '사고형은 뼈가 많이 보이고 손가락 관절이 굵어 딱딱한 느낌을 주는 손입니다. 학자나 연구가에게 맞습니다. 이론으로 생각하고 성격이 까다로운 편이라 남의 어깨에 떨어진 머리칼에도 신경을 씁니다.',
      '글러브형은 전체가 네모진 느낌을 주는 손입니다. 방침과 행동을 이론으로 정하고 꾸준히 실행하는 노력가입니다. 직장에서는 실무를 처리하는 능력이 뛰어납니다. 상상력은 부족해도 견실하고 금전운도 좋은 상입니다.',
    ],
  },
  {
    id: 'spatula-simple-mixed',
    title: '주걱형과 소박형과 혼성형',
    paragraphs: [
      '주걱형은 손끝이 약을 짓는 주걱처럼 생긴 손입니다. 생각보다 행동을 앞세우고 그 행동력으로 성공을 얻습니다. 혼자서 일을 결정해 윗사람의 미움을 사기도 하지요. 손바닥까지 부드러우면 생각이 깊지 않다고 봅니다.',
      '소박형은 손가락이 짧고 울퉁불퉁하며 딱딱한 느낌을 주는 손입니다. 단순하고 소박하며 야성적인 면이 있습니다. 금전에 집착하는 편이고요.',
      '혼성형은 여러 모양의 손가락이 한 손에 섞인 손입니다. 중지나 약지는 주걱형인데 검지와 소지는 원추형인 식입니다. 이런 손을 가진 사람은 재주가 많습니다.',
    ],
  },
];
