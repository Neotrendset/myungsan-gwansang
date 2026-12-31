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

export interface GuideSection {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface GuideArticle {
  id: 'hand' | 'teeth';
  label: string;
  /** 제목과 도입글. 검색에서도 하나의 항목으로 다룬다. */
  intro: GuideSection;
  sections: GuideSection[];
}

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'hand',
    label: '손 모양',
    intro: {
      id: 'hand-intro',
      title: '손 모양과 손님 성격, 크기와 살과 손끝',
      paragraphs: [
        '크기와 살과 손가락 모양으로 그 사람의 성격을 짚을 수 있습니다.',
        '손이 크고 작은 것은 그 사람의 체격과 비교해서 정합니다.',
      ],
    },
    sections: [
    {
      id: 'hand-size',
      title: '큰 손과 작은 손',
      paragraphs: [
        '손이 큰 사람은 섬세하고 손재간이 있습니다. 모든 일에 세심하고 일을 할 때도 꼼꼼하며 생각이 깊습니다.',
        '손이 작은 사람은 의외로 큰 것을 좋아합니다. 자질구레한 일에는 별로 흥미를 보이지 않지요.',
      ],
    },
    {
      id: 'hand-reach',
      title: '손 내미는 모양',
      paragraphs: [
        '손을 크게 벌려 내미는 사람은 적극적이고 행동이 앞섭니다. 오므리면서 내미는 사람은 소심하고 내성적입니다.',
      ],
    },
    {
      id: 'hand-flesh',
      title: '손의 살과 탄력',
      paragraphs: [
        '살이 두텁고 손바닥이 고무공처럼 탄력 있는 사람은 노력가입니다. 역경에도 지지 않고 인생을 이겨 나갑니다. 몸이 튼튼하고 애정도 풍부하고요.',
        '살이 두터워도 탄력이 없으면 계획성과 인내심이 부족하다고 봅니다. 한때 성공해도 오래 이어 가기 어렵습니다. 사람이 좋아서 남에게 속기도 쉽습니다.',
        '살이 엷고 부드러움이 없는 손은 행동력이 부족한 손입니다. 앞에 나서기보다 단체의 일원으로 일하는 편이 좋습니다.',
      ],
    },
    {
      id: 'hand-pointed-conic',
      title: '첨두형과 원추형',
      paragraphs: [
        '첨두형은 손가락이 끝으로 갈수록 가늘어지는 손입니다. 직감이 뛰어나고 상상력이 풍부한데 마음이 늘 흔들립니다. 규칙적으로 정해진 생활을 싫어해서 서비스업이나 물장사를 하는 사람이 많습니다.',
        '이 손에는 색채 감각이 좋고 영감이 뛰어난 사람도 나옵니다.',
        '원추형은 손끝이 가늘지만 손가락 전체가 둥글게 보이는 손입니다. 사교에 능해서 모임에서 인기가 있습니다. 동정심이 있어 친구나 친지를 아낌없이 돕는 사람도 있고요. 남녀 모두 자유로운 생활을 하고 싶어 합니다.',
      ],
    },
    {
      id: 'hand-thinker-glove',
      title: '사고형과 글러브형',
      paragraphs: [
        '사고형은 뼈가 많이 보이고 손가락 관절이 굵어 딱딱한 느낌을 주는 손입니다. 학자나 연구가에게 맞습니다. 이론으로 생각하고 성격이 까다로운 편이라 남의 어깨에 떨어진 머리칼에도 신경을 씁니다.',
        '글러브형은 전체가 네모진 느낌을 주는 손입니다. 방침과 행동을 이론으로 정하고 꾸준히 실행하는 노력가입니다. 직장에서는 실무를 처리하는 능력이 뛰어납니다. 상상력은 부족해도 견실하고 금전운도 좋은 상입니다.',
      ],
    },
    {
      id: 'hand-spatula-simple-mixed',
      title: '주걱형과 소박형과 혼성형',
      paragraphs: [
        '주걱형은 손끝이 약을 짓는 주걱처럼 생긴 손입니다. 생각보다 행동을 앞세우고 그 행동력으로 성공을 얻습니다. 혼자서 일을 결정해 윗사람의 미움을 사기도 하지요. 손바닥까지 부드러우면 생각이 깊지 않다고 봅니다.',
        '소박형은 손가락이 짧고 울퉁불퉁하며 딱딱한 느낌을 주는 손입니다. 단순하고 소박하며 야성적인 면이 있습니다. 금전에 집착하는 편이고요.',
        '혼성형은 여러 모양의 손가락이 한 손에 섞인 손입니다. 중지나 약지는 주걱형인데 검지와 소지는 원추형인 식입니다. 이런 손을 가진 사람은 재주가 많습니다.',
      ],
    },
    ],
  },
  {
    id: 'teeth',
    label: '치아',
    intro: {
      id: 'teeth-intro',
      title: '치아 관상, 희고 고른 이부터 뻐드렁니까지',
      paragraphs: [
        '관상에서는 이를 몸의 모든 뼈의 정(精)이 모인 곳으로 봅니다. 손님의 이를 보고 타고난 성격과 건강을 짚고 부모와의 관계와 애정 운도 함께 읽지요.',
        '기혈(氣血)이 왕성한 사람은 이가 튼튼합니다. 기혈이 허약하면 이가 흔들리거나 빠진다고 하고요.',
      ],
    },
    sections: [
      {
        id: 'teeth-good',
        title: '길한 치아',
        paragraphs: [
          '희고 단단하며 틈새 없이 빽빽한 이를 길하게 봅니다. 길고 곧으며 개수가 많으면 더 좋고요. 이런 이를 가진 사람은 의식이 풍족하고 건강하게 오래 산다고 합니다.',
          '관상에서는 이를 입을 지키는 창날에 견줍니다. 이가 긴 사람은 노력한 만큼 대가를 얻고 어려움을 만나도 피할 길이 생긴다고 하지요.',
          '이가 윤택하면 모든 일이 순조롭습니다. 백옥같이 흰 이에는 부귀가 따른다고 하고요. 이가 누르면 일이 뜻대로 잘 풀리지 않고 거무칙칙하면 운세가 약해져 행운을 놓친다고 봅니다.',
        ],
      },
      {
        id: 'teeth-front',
        title: '앞니의 크기와 모양',
        paragraphs: [
          '앞니가 크고 두꺼우며 위아래로 2개씩 난 사람은 매사에 정열적이고 운수도 길합니다. 다만 앞니가 유별나게 크면 손윗사람의 덕이 없고 발전이 더디다고 하지요.',
          '이가 작고 빽빽한 사람은 애정 표현이 섬세하고 꼼꼼합니다. 상냥해서 주변 사람에게 호감을 많이 받고요.',
          '앞니 2개 가운데 1개가 뾰족한 사람은 처자와 인연이 엷고 떠돌며 사는 수가 많다고 봅니다.',
        ],
      },
      {
        id: 'teeth-gap',
        title: '벌어진 이',
        paragraphs: [
          '이가 툭 불거지거나 틈새가 있으면 재물이 새어 나간다고 봅니다. 이 사이가 모두 벌어진 사람은 끈기가 부족하고 화를 잘 내며 친족과 불화가 많다고 하지요.',
          '앞니 사이만 벌어진 사람은 다정다감합니다. 참을성이 적고 부모 덕이 약하며 뜻과 이상이 달라 고민이 많다고 하고요.',
          '벌어진 이는 운세에서도 복을 줄인다고 보아 교정을 권합니다.',
        ],
      },
      {
        id: 'teeth-uneven',
        title: '고르지 못한 이와 뻐드렁니',
        paragraphs: [
          '크기가 제각각이고 들쑥날쑥한 이를 난항치(亂杭齒)라고 부릅니다. 난항치를 가진 사람은 말과 행동이 다르고 고집이 세며 부모 덕이 적다고 봅니다. 애정 운도 약해서 배우자와 헤어지거나 여러 번 혼인한다고 하지요.',
          '앞니가 입술 밖으로 보이는 뻐드렁니는 수단과 언변이 좋은 상입니다. 악의는 없지만 입이 빨라 비밀을 지키지 못하고요. 남녀 모두 늦은 혼인이 길하다고 합니다.',
          '뻐드렁니를 가진 사람은 투쟁력이 강합니다. 큰 풍파를 만나도 굽히지 않고 이겨 내어 성공하는 이가 많다고 하지요.',
        ],
      },
      {
        id: 'teeth-count',
        title: '마의상법의 치아 개수',
        paragraphs: [
          '관상의 고전 마의상법(麻衣相法)에서는 이의 개수로 신분을 나누었습니다. 위아래를 합쳐 38개면 왕후의 상이고 36개면 귀하게 되거나 큰 부자가 될 상이라고 적었지요. 32개는 상류 생활을 하고 30개는 평범하게 산다고 했고요.',
          '요즘 사람의 이는 20개에서 30개 사이라 이 숫자를 그대로 대입하면 맞지 않습니다. 이가 빠지거나 결함이 있으면 운세에 불리하고 온전하고 튼튼하면 운세가 밝다고 풀이하면 됩니다.',
        ],
      },
    ],
  },
];
