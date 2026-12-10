import { FaceRegion } from '../types/face';

export const HEALTH_REGIONS: FaceRegion[] = [
  {
    id: 'forehead_top_bladder',
    numberBadge: '1',
    name: '이마 윗쪽',
    subName: '방광 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 196, rx: 110, ry: 28 }],
    healthOrgans: ['방광'],
    healthSummary: '염분·지방·유제품 과다 섭취 시 방광에 부담이 생겨 뾰루지가 나타날 수 있습니다.',
    healthSymptoms: [
      {
        condition: '이마 윗쪽 뾰루지·여드름',
        meaning: '염분, 지방, 유제품 과다 섭취로 방광에 부담이 생긴 신호',
        advice: '짠 음식과 유제품·기름진 음식 섭취를 줄이고 수분을 충분히 섭취하세요.',
        source: '얼굴부위와 내장기관의 관계.png #1',
      },
      {
        condition: '이마에 여드름·뾰루지 또는 붉은 반점',
        meaning: '폐·심장 기능이 약해지고 체내 열이 많으며 염증이 생긴 상태',
        advice: '자극적인 음식과 당분을 줄이고 충분한 휴식을 취하세요.',
        source: '혀와 이마.png (이마 4)',
      },
    ],
    palace: '천정학당 · 관록궁(상단)',
    fiveElements: '화(火)',
    ageRange: '15~30세 (초년운 · 상정)',
    physiognomySummary: '타고난 복과 조상운, 윗사람과의 인연을 살피는 부위입니다.',
    physiognomyTraits: [
      {
        feature: '넓고 둥글며 손가락 세 개 이상 · 매끈하고 윤기 있음',
        interpretation: '타고난 복과 관운이 좋고 머리가 밝으며 배우려는 마음이 강합니다. 흉터나 잡티가 없어야 귀한 상으로 칩니다.',
        source: '관상암기 필수사항-.pdf / 손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '이마 모양 5가지 (둥근/네모/꼭지/M자/앞짱구)',
        interpretation: '둥근 이마는 꼼꼼하고 사교운이 좋으며, 네모진 이마는 사리가 분명하고 대기만성형, 꼭지형은 부드럽고 신중함, M자형은 예술·시인 기질, 앞짱구는 재치·감수성과 금전운이 좋습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '이마의 세 주름 (천문 · 인문 · 지문)과 왕(王) 자 주름',
        interpretation: '위(천문)는 부모·윗사람, 가운데(인문)는 돈·살림, 아래(지문)는 가족·집 문제를 봅니다. 세 줄이 선명하고 양끝이 올라가면 길하며, 세로줄이 지나 왕(王) 자가 되면 부귀장수 상입니다. 토막 난 난문은 직장·집 변동과 잔걱정이 잦습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '이마 가로 주름이 많고 과로함',
        interpretation: '신장·방광 기능이 약해지거나 과로·수면 부족으로 체력이 저하된 상태입니다.',
        source: '혀와 이마.png (이마 2)',
      },
    ],
    referenceImage: '/images/tongue-forehead.png',
  },
  {
    id: 'temple_spleen',
    numberBadge: '2',
    name: '관자놀이 · 이마 상단',
    subName: '비장·췌장 영역',
    view: 'face',
    coords: [
      { cx: 365, cy: 248, rx: 120, ry: 24 },
      { cx: 122, cy: 394, rx: 24, ry: 40 },
      { cx: 602, cy: 394, rx: 24, ry: 40 },
    ],
    healthOrgans: ['비장', '췌장'],
    healthSummary: '혈관이 붉어지거나 핏줄, 뾰루지가 보이면 비장과 췌장이 약해진 상태입니다.',
    healthSymptoms: [
      {
        condition: '관자놀이 혈관 붉어짐 · 핏줄 · 뾰루지',
        meaning: '비장과 췌장이 약해진 상태의 신호',
        advice: '단 음식과 과식을 피하고 규칙적인 식사로 소화기 부담을 덜어주세요.',
        source: '얼굴부위와 내장기관의 관계.png #2',
      },
    ],
    palace: '천이궁(遷移宮 · 역마)',
    fiveElements: '목(木) · 손괘(巽)',
    physiognomySummary: '이동운, 여행운, 외부 활동 및 타향운을 보는 자리입니다.',
    physiognomyTraits: [
      {
        feature: '넓고 밝으며 탄력 있고 두두룩함',
        interpretation: '이동운과 외부 활동이 활발하고 귀한 인연으로 천하를 누비는 상입니다.',
        source: '관상암기 필수사항-.pdf (십이궁)',
      },
      {
        feature: '좁고 어둡거나 움푹 꺼짐',
        interpretation: '타향이나 객지에서 고생하거나 어려서 부모와 떨어질 수 있습니다.',
        source: '관상다이제스트.pdf (천이궁)',
      },
    ],
  },
  {
    id: 'forehead_mid_large_intestine',
    numberBadge: '7',
    name: '이마 중앙',
    subName: '대장 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 294, rx: 145, ry: 22 }],
    healthOrgans: ['대장'],
    healthSummary: '이마 중앙이 거칠고 윤기가 없으면 대장 기능 저하를 의심할 수 있습니다.',
    healthSymptoms: [
      {
        condition: '이마가 거칠고 윤기가 없음',
        meaning: '대장 기능 저하 의심 (단백질, 지방, 당분 과다 섭취와 관련)',
        advice: '식이섬유가 풍부한 채소 섭취를 늘리고 육류·당분 섭취를 조절하세요.',
        source: '얼굴부위와 내장기관의 관계.png #7',
      },
      {
        condition: '이마 중앙이 어둡고 칙칙함',
        meaning: '위장 기능이 약하고 소화가 잘 안 되며 피로·영양 불균형·스트레스가 쌓인 상태',
        source: '혀와 이마.png (이마 3)',
      },
    ],
    palace: '관록궁(官祿宮) · 사학당',
    fiveElements: '화(火)',
    ageRange: '15~30세 (초년운)',
    physiognomySummary: '사회적 지위, 직업운, 명예운과 사고력을 나타냅니다.',
    physiognomyTraits: [
      {
        feature: '높고 윤택하며 맑은 빛이 돎',
        interpretation: '현재 운이 안정되어 하는 일에 탈이 없고 관운과 직업운이 좋습니다. 윗부분이 발달하면 생각이 깊고, 가운데가 발달하면 분석·기억력이 좋습니다.',
        source: '관상암기 필수사항-.pdf / 손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '검푸르거나 잿빛 · 검붉은 빛이 돎',
        interpretation: '운이 기우는 시기로 부모 우환이나 일의 지체, 구설이 따를 수 있으니 큰 투자나 성급한 결정을 피해야 합니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
    ],
    referenceImage: '/images/tongue-forehead.png',
  },
  {
    id: 'forehead_lower_small_intestine',
    numberBadge: '8',
    name: '이마 중간(하단)',
    subName: '소장 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 332, rx: 135, ry: 20 }],
    healthOrgans: ['소장'],
    healthSummary: '이마 색이 붉거나 거무스름·녹색으로 변하면 소장 문제나 독소 축적 신호입니다.',
    healthSymptoms: [
      {
        condition: '이마 색이 붉거나 거무스름, 녹색으로 변함',
        meaning: '소장에 문제가 있거나 체내 독소가 축적된 신호',
        advice: '가공식품과 야식을 피하고 따뜻한 물과 소화가 편한 식단을 유지하세요.',
        source: '얼굴부위와 내장기관의 관계.png #8',
      },
    ],
    palace: '중정학당 · 인문(人紋)',
    physiognomySummary: '분석력과 기억력, 의지와 추진력을 보는 구역입니다.',
    physiognomyTraits: [
      {
        feature: '이마 아랫부분과 눈썹뼈가 도톰함',
        interpretation: '밀고 나가는 힘과 의지가 강해 어려움을 뚫고 나갑니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
    ],
  },
  {
    id: 'glabella_liver',
    numberBadge: '9',
    name: '미간 · 눈썹 위',
    subName: '간 · 폐 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 392, rx: 42, ry: 32 }],
    healthOrgans: ['간', '담낭', '폐'],
    healthSummary: '눈이 피로하고 미간에 깊은 세로 주름이나 붉어짐이 있으면 간 부담의 신호입니다.',
    healthSymptoms: [
      {
        condition: '미간에 깊은 세로 주름 + 눈 피로',
        meaning: '간·담낭 기능이 약해지고 스트레스·짜증이 많아지며 혈액 순환이 원활하지 않은 상태',
        source: '얼굴부위와 내장기관의 관계.png #9, 혀와 이마.png',
      },
      {
        condition: '미간 가로 주름',
        meaning: '폐의 기능 저하 신호',
        source: '얼굴진단.pdf p.4',
      },
      {
        condition: '미간이 붉어짐 / 중간이 부음',
        meaning: '붉어짐은 간염 징후, 중간 붓기는 간의 비대 또는 지방간 의심',
        source: '얼굴진단.pdf p.4',
      },
      {
        condition: '주름이나 붓기가 오른쪽 눈썹 쪽에 나타남',
        meaning: '당뇨병 징후 가능성',
        source: '얼굴진단.pdf p.4',
      },
    ],
    palace: '명궁(命宮 · 인당)',
    physiognomySummary: '인생의 중심, 기본 운세와 성격, 포부의 크기를 읽는 가장 중요한 자리입니다.',
    physiognomyTraits: [
      {
        feature: '밝고 깨끗하며 손가락 두 개가 들어갈 만큼 넓음',
        interpretation: '포부가 크고 하는 일이 막힘없이 풀리며 소망을 이룹니다.',
        source: '관상다이제스트.pdf (명궁)',
      },
      {
        feature: '어둡고 좁으며 잡티나 흉이 있음',
        interpretation: '소심하거나 신분·생활의 변동이 심하고 형제 덕이 약할 수 있습니다.',
        source: '관상암기 필수사항-.pdf (명궁)',
      },
    ],
  },
  {
    id: 'under_eye_kidney',
    numberBadge: '3',
    name: '눈 밑 · 귀 주변',
    subName: '콩팥(신장) · 방광 영역',
    view: 'face',
    coords: [
      { cx: 245, cy: 494, rx: 48, ry: 24 },
      { cx: 475, cy: 494, rx: 48, ry: 24 },
    ],
    healthOrgans: ['콩팥(신장)', '방광'],
    healthSummary: '눈 밑이 불룩하거나 검은 기미(다크서클), 귀 주변 색 변화는 콩팥 기능 저하 신호입니다.',
    healthSymptoms: [
      {
        condition: '눈 밑이 불룩해지고 처짐',
        meaning: '신장 비대의 징후, 수분 배출 저하 또는 지방 과다 섭취, 변비 위험',
        advice: '수분 대사를 돕고 기름진 음식을 줄이세요.',
        source: '눈.png, 얼굴진단.pdf p.2',
      },
      {
        condition: '눈 밑 거무스름한 기미(다크서클)',
        meaning: '콩팥 기능 저하 및 신장의 경직 의미',
        advice: '염분 섭취를 삼가고 배추, 참마, 다시마 등을 즐겨 먹어 축적된 염분을 배출하세요.',
        source: '눈.png',
      },
      {
        condition: '눈꼬리 아래 좁쌀 같은 부스럼 / 바로 밑 부스럼',
        meaning: '좁쌀 부스럼은 신장결석 의심, 바로 밑 부스럼은 중성 지방치 상승',
        source: '얼굴진단.pdf p.2',
      },
      {
        condition: '눈의 밑에 통증',
        meaning: '스트레스, 요통의 전조',
        source: '얼굴진단.pdf p.2',
      },
    ],
    palace: '자녀궁(子女宮 · 와잠/누당)',
    physiognomySummary: '자녀운, 자식의 복, 후대운을 살피는 부위입니다.',
    physiognomyTraits: [
      {
        feature: '살이 도톰하고 통통하며 윤택함',
        interpretation: '자녀운이 좋고 자식이 잘되며 가정이 화목합니다.',
        source: '관상암기 필수사항-.pdf / 관상다이제스트.pdf',
      },
      {
        feature: '움푹 꺼지거나 어둡고 주름이 많음',
        interpretation: '기력이 허약하거나 자녀 문제로 근심이 따를 수 있습니다.',
        source: '관상다이제스트.pdf (와잠)',
      },
    ],
    referenceImage: '/images/eye.png',
  },
  {
    id: 'nostril_side_bronchus',
    numberBadge: '4',
    name: '콧방울 옆',
    subName: '기관지 · 폐 영역',
    view: 'face',
    coords: [{ cx: 316, cy: 516, rx: 24, ry: 28 }],
    healthOrgans: ['기관지', '폐'],
    healthSummary: '콧방울 주변의 점이나 뾰루지 변화는 기관지나 폐 문제와 관련이 있습니다.',
    healthSymptoms: [
      {
        condition: '콧방울 주변의 점, 뾰루지, 붉은 기',
        meaning: '기관지나 폐 호흡기 계통의 부담 및 이상 신호',
        advice: '실내 습도를 적절히 유지하고 미세먼지·흡연을 피하세요.',
        source: '얼굴부위와 내장기관의 관계.png #4',
      },
    ],
    palace: '노복학당 · 법령(法令) 시작부',
    physiognomySummary: '직업운과 아랫사람·협력자와의 관계를 읽는 법령선이 시작되는 곳입니다.',
    physiognomyTraits: [
      {
        feature: '법령선이 좌우 고르고 길게 뻗음',
        interpretation: '직업이 안정되고 늦도록 수입이 이어지며 통솔력이 있습니다.',
        source: '관상다이제스트.pdf (법령)',
      },
    ],
  },
  {
    id: 'nose_side_spleen',
    numberBadge: '10',
    name: '콧대 양쪽',
    subName: '비장 · 췌장 영역',
    view: 'face',
    coords: [{ cx: 404, cy: 516, rx: 24, ry: 28 }],
    healthOrgans: ['비장', '췌장'],
    healthSummary: '콧대 양쪽에 검푸른 선이 보이면 비장·췌장 기능 저하로 소화불량이나 설사가 생길 수 있습니다.',
    healthSymptoms: [
      {
        condition: '콧대 양쪽의 검푸른 선',
        meaning: '비장·췌장 기능 저하로 소화불량, 설사, 복부 팽만 등이 생길 수 있음',
        advice: '찬 음식과 생식을 줄이고 속을 따뜻하게 보호하세요.',
        source: '얼굴부위와 내장기관의 관계.png #10',
      },
      {
        condition: '코 측면이 부어 있음',
        meaning: '코로 호흡이 원활하지 않아 뇌로 가는 산소가 줄고 기억력·집중력이 저하됨',
        source: '코.png #1',
      },
    ],
    palace: '산근(山根) ~ 재백궁 측면',
    physiognomySummary: '타고난 체력과 중년의 직업·재물 흐름을 살핍니다.',
    physiognomyTraits: [
      {
        feature: '콧대가 반듯하고 곧게 뻗음',
        interpretation: '재운이 평탄하고 사회적 지위가 안정적입니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
    ],
    referenceImage: '/images/nose.png',
  },
  {
    id: 'nose_center_stomach',
    numberBadge: '11',
    name: '코 중앙 (콧날·콧등)',
    subName: '위 · 췌장 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 545, rx: 26, ry: 26 }],
    healthOrgans: ['위(위장)', '췌장'],
    healthSummary: '콧날 중심이나 콧등이 흰빛이면 위 기능 저하, 검푸르면 췌장 저하·당뇨 징후를 의심합니다.',
    healthSymptoms: [
      {
        condition: '콧날 중심이나 콧등이 흰빛',
        meaning: '위 기능 저하 (단 음식, 밀가루, 자극적인 음식 과다 섭취와 관련)',
        source: '얼굴부위와 내장기관의 관계.png #11',
      },
      {
        condition: '콧등 중간이 검푸름 / 자색 변색',
        meaning: '검푸른 색은 췌장 기능 저하·당뇨병 징후, 자색은 음성 기운 과다로 심부전 염려',
        source: '얼굴진단.pdf p.8, 코.png #4',
      },
      {
        condition: '코가 왼쪽 또는 오른쪽으로 휘어짐',
        meaning: '왼쪽 휘어짐은 몸 좌측(왼쪽 폐·비장 등), 오른쪽 휘어짐은 몸 우측 이상 신호',
        source: '코.png #3',
      },
    ],
    palace: '재백궁(財帛宮) · 북악(北嶽)',
    fiveElements: '토(土)',
    ageRange: '41~50세 (중년운)',
    physiognomySummary: '금전운, 재산, 사업운과 중년의 운세를 보는 핵심 부위입니다.',
    physiognomyTraits: [
      {
        feature: '코 길이 (얼굴 1/3~1/3.5 표준 vs 긴 코/짧은 코)',
        interpretation: '길면 자존심이 세고 꼼꼼해 학문·예술·연구가 맞고, 짧으면 눈치가 빠르고 남과 잘 어울려 손님 상대 장사가 맞습니다. 쓸개를 거꾸로 매단 듯 곧게 뻗은 현담비는 명예와 재산복이 따릅니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '높이와 생김새 (높은 코 / 갈고리 코 / 코끝 세로줄)',
        interpretation: '높으면 감수성과 주관이 뚜렷하고 낮으면 활동 폭이 좁아집니다. 갈고리처럼 휘고 살이 두둑하면 셈이 빠르고 돈을 잘 모으나 인색하다는 말을 듣기 쉬우며, 코끝 가운데 세로줄이 패이면 겁과 의심이 많습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '콧대가 울퉁불퉁하거나 휘어짐 / 윤기 없음',
        interpretation: '콧대가 반듯하면 재운이 평탄하지만 울퉁불퉁하면 고생 끝에 돈을 모읍니다. 콧대는 곧은데 코끝에 윤기가 없으면 벌어도 나갈 곳이 많습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md / 관상다이제스트.pdf',
      },
    ],
    referenceImage: '/images/nose.png',
  },
  {
    id: 'nose_tip_heart',
    numberBadge: '12',
    name: '코끝 (준두)',
    subName: '심장 · 순환기 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 590, rx: 32, ry: 24 }],
    healthOrgans: ['심장', '순환기', '콩팥·방광'],
    healthSummary: '코끝 모공이 넓고 검은 색이 두드러지거나 빨갛고 부어 있으면 심장·순환기 신호입니다.',
    healthSymptoms: [
      {
        condition: '코끝 모공이 넓고 검은 색이 두드러짐',
        meaning: '심장 기능 저하 신호, 단 음식 과다 섭취와 관련',
        source: '얼굴부위와 내장기관의 관계.png #12',
      },
      {
        condition: '코끝이 부어 있음',
        meaning: '심장 등 순환기 계통과 콩팥·방광 같은 배설기 계통이 나쁘다는 신호',
        source: '코.png #2',
      },
      {
        condition: '코끝이 빨갛다',
        meaning: '심장에 스트레스, 고혈압 징후',
        source: '얼굴진단.pdf p.8',
      },
      {
        condition: '모세혈관이 피부 표면으로 올라오고 보라색을 띰',
        meaning: '심부전 의심 / 좌우 콧방울 색이 다르면 심장판막증 징후',
        source: '얼굴진단.pdf p.8',
      },
    ],
    palace: '준두(準頭) · 재백궁',
    fiveElements: '토(土)',
    physiognomySummary: '현재의 재수와 돈을 모으고 지키는 힘을 봅니다.',
    physiognomyTraits: [
      {
        feature: '코끝(준두)과 콧방울(난대·정위·사자코)',
        interpretation: '준두가 둥글고 도톰하며 콧방울(코 날개)에 살이 두둑하면 금전운과 사람 덕이 많습니다. 코 날개가 크게 벌어진 사자코는 배짱과 추진력으로 자수성가하며, 살이 없으면 사업보다 학문·예술이 맞습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '콧구멍 크기 (돈을 지키는 창고 문)',
        interpretation: '정면에서 콧구멍이 훤히 보이면 들어와도 나가는 돈이 많으나 성품이 시원하고 낙천적입니다. 콧구멍이 작으면 큰 사업보다 월급 받는 안정적인 일이 맞습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '지금의 운을 보는 코의 빛깔',
        interpretation: '코 전체에 윤기가 돌고 맑으면 재수와 금전운이 따르는 때이고, 코끝에 윤기가 없고 검푸른 빛이 돌면 수입이 줄고 일이 막히는 때입니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
    ],
    referenceImage: '/images/nose.png',
  },
  {
    id: 'cheek_lung',
    numberBadge: '5',
    name: '볼 · 광대뼈',
    subName: '폐 · 유선 영역',
    view: 'face',
    coords: [
      { cx: 215, cy: 562, rx: 52, ry: 42 },
      { cx: 505, cy: 562, rx: 52, ry: 42 },
    ],
    healthOrgans: ['폐'],
    healthSummary: '볼에 붉은 반점, 주름, 하얀 각질, 기미나 거무스름한 빛이 나타나면 폐 기능 저하 신호입니다.',
    healthSymptoms: [
      {
        condition: '볼에 붉은 반점, 주름, 하얀 각질, 기미',
        meaning: '폐 기능이 약해진 신호',
        source: '얼굴부위와 내장기관의 관계.png #5',
      },
      {
        condition: '뺨(특히 구레나룻 바로 앞)이 거무스름해짐',
        meaning: '폐의 기능 저하 (흡연자나 체중 증가 시 해당 쪽 폐가 약해졌을 가능성)',
        source: '얼굴진단.pdf p.5',
      },
      {
        condition: '광대뼈 윗부분이 붓다',
        meaning: '유선염이 의심됨 (뚜렷한 종창은 단단한 멍울, 불분명하면 부드러운 멍울)',
        source: '얼굴진단.pdf p.5',
      },
    ],
    palace: '동악(좌측 광대) · 서악(우측 광대)',
    physiognomySummary: '형제운, 친구운, 사회운 및 실행력과 포용력을 나타냅니다.',
    physiognomyTraits: [
      {
        feature: '광대뼈에 살집이 풍부하고 윤택하며 좌우 균형',
        interpretation: '인기가 있고 주변의 도움을 받으며 실행력과 포용력이 좋습니다.',
        source: '관상암기 필수사항-.pdf (5악) / 관상다이제스트.pdf',
      },
      {
        feature: '볼이 꺼져 양뺨이 오목함',
        interpretation: '남 탓을 하기 쉽고 말년 기운이 약할 수 있으므로 마음 관리를 권합니다.',
        source: '관상다이제스트.pdf (얼굴)',
      },
    ],
  },
  {
    id: 'upper_lip_stomach',
    numberBadge: '13',
    name: '윗입술 · 인중',
    subName: '위(위장) · 소화관 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 644, rx: 55, ry: 18 }],
    healthOrgans: ['위(위장)', '십이지장'],
    healthSummary: '윗입술이 마르거나 얇고 거칠어지면 위에 열이 있거나 소화 기능이 떨어진 상태입니다.',
    healthSymptoms: [
      {
        condition: '윗입술이 마름',
        meaning: '위에 열이 있는 상태 (단백질, 탄수화물, 지방 과다 섭취와 관련)',
        source: '얼굴부위와 내장기관의 관계.png #13',
      },
      {
        condition: '윗입술이 얇은 경우',
        meaning: '위장이 약하거나 소화 기능이 떨어질 수 있음',
        source: '입술.png #2',
      },
      {
        condition: '왼쪽 윗입술이 거칠어지고 찢어져 피가 남',
        meaning: '스트레스 또는 자극적 음식 과식으로 위(胃)의 상부에 염증이 생김',
        source: '얼굴진단.pdf p.6',
      },
      {
        condition: '오른쪽 윗입술과 아랫입술의 경계가 찢어짐',
        meaning: '위장 하부 또는 십이지장에 문제가 생김',
        source: '얼굴진단.pdf p.6',
      },
      {
        condition: '콧날 아래 콧물이 흐르면',
        meaning: '눈·귀·목 문제나 소화·위장·폐·신장에 이상이 생겼을 때 콧물이 흐를 수 있음',
        source: '코.png #5',
      },
    ],
    palace: '질액궁(인중) · 출납관(입)',
    fiveElements: '수(水)',
    ageRange: '51~60세',
    physiognomySummary: '인중은 건강과 수명, 윗입술은 아랫사람을 돌보는 성품을 읽습니다.',
    physiognomyTraits: [
      {
        feature: '입 크기 (두 눈동자 수직선 폭 기준) 및 탄력',
        interpretation: '눈동자 선보다 넓으면 큰일도 밀고 나가는 도량과 말솜씨가 있고, 작으면 성실하고 안정된 삶을 꾸립니다. 다만 크기만 하고 탄력 없이 늘어지면 속기 쉽고 일이 중간에 꺾이기 쉽습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '옆에서 보는 입 (코끝-턱끝 선 기준)',
        interpretation: '선 밖으로 나와 있으면 밖으로 나서는 성격에 승부욕이 강하고, 선 안으로 들어가 있으면 안으로 삭이는 성격에 말솜씨는 서툴러도 맡은 일을 성실히 합니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '윗입술과 아랫입술의 두께 비율 (1 : 1.5)',
        interpretation: '1대 1.5 비율이 가장 이상적이며 성격이 밝고 건전합니다. 둘 다 얇으면 냉정하고 돈 애착·주관이 강하며, 둘 다 도톰하면 끈기가 있습니다. 아랫입술만 나오면 고집이 세지만 재물 눈이 밝습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md / 입술.png #1',
      },
      {
        feature: '인중이 길고 깊음',
        interpretation: '대범하고 만년운이 좋으나, 짧고 얕으면(악독) 소심하고 인복이 약할 수 있습니다.',
        source: '관상암기 필수사항-.pdf (4독) / 관상다이제스트.pdf',
      },
    ],
    mindAdvice: '입을 볼 때는 웃거나 말할 때보다 다물고 있을 때의 모양을 봅니다. 또한 말버릇에서 구덕(함부로 말하지 않음)은 운을 부르고 구적(남을 헐뜯고 고집부림)은 불운을 부르며, 마음을 고쳐먹고 덕을 쌓으면 일그러진 입도 펴진다고 전합니다.',
    referenceImage: '/images/lips.png',
  },
  {
    id: 'lower_lip_large_intestine',
    numberBadge: '6',
    name: '아랫입술',
    subName: '대장 · 소화관 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 682, rx: 55, ry: 20 }],
    healthOrgans: ['대장', '소화관'],
    healthSummary: '아랫입술이 두꺼워지거나 얇아지고 세로 주름이 많으면 대장·장 기능 이상 신호입니다.',
    healthSymptoms: [
      {
        condition: '아랫입술이 두꺼워짐 + 변비/무른 변 지속',
        meaning: '대장에 이상이 있을 수 있음',
        source: '얼굴부위와 내장기관의 관계.png #6',
      },
      {
        condition: '아랫입술이 얇은 경우',
        meaning: '장 기능이 약하거나 변비가 생기기 쉬운 체질',
        source: '입술.png #3',
      },
      {
        condition: '입술에 세로 주름이 많음 / 입술이 헐거나 어두운 기미',
        meaning: '세로 주름은 위장 약화·수분/영양 부족, 어두운 기미는 소화관의 궤양과 출혈 의심',
        source: '입술.png #5, 얼굴진단.pdf p.6',
      },
      {
        condition: '입술 모서리가 아래로 처짐 / 입술이 두툼함',
        meaning: '모서리 처짐은 피로 누적·기운 부족·소화 약화 / 두툼함은 소화는 좋으나 과식하기 쉬운 체질',
        source: '입술.png #6, #7',
      },
    ],
    palace: '출납관(出納官 · 입)',
    fiveElements: '수(水)',
    ageRange: '51~60세',
    physiognomySummary: '생활력, 식복, 말솜씨와 가정·자손의 운을 보는 자리입니다.',
    physiognomyTraits: [
      {
        feature: '좋은 입 (넉 사자 입 · 복월구 · 용의 입 · 소의 입)',
        interpretation: '크고 네모지며 끝이 살짝 올라간 입은 총명하고 벼슬 인연이 깊습니다. 반가미륵보살상처럼 웃음을 머금은 복월구, 두텁고 야무진 용의 입, 크고 두툼한 소의 입은 평생 먹을 걱정이 없는 길상입니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '아쉬운 입 (촛불 끄는 입 · 메기 입 · 붕어 입)과 좌우 균형',
        interpretation: '늘 동그랗게 벌어진 입은 애쓴 만큼 거두기 어렵고, 입꼬리가 처진 메기 입이나 아주 작은 붕어 입은 재물이 흩어지기 쉽습니다. 입이 한쪽으로 기울면 불평이 많고 부부운이 약해질 수 있습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '입술 빛깔 (붉은빛 / 푸른빛 / 검은빛 / 세로 주름)',
        interpretation: '불그스레하면 가정이 원만하고 자녀운이 좋으며, 푸른빛이면 집안 다툼, 검은빛이면 가정운의 어려움이 따릅니다. 입술 위에 내 천(川) 자 세로 주름과 푸른빛이 겹치면 하는 일마다 막힙니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
    ],
    referenceImage: '/images/lips.png',
  },
  {
    id: 'chin_reproductive',
    numberBadge: '14',
    name: '턱 · 입 주변',
    subName: '생식기 · 방광 영역',
    view: 'face',
    coords: [{ cx: 365, cy: 766, rx: 95, ry: 48 }],
    healthOrgans: ['생식기', '방광'],
    healthSummary: '턱이나 입 주변의 뾰루지, 거무스름함, 붉어짐은 생식기·호르몬 불균형이나 방광 신호입니다.',
    healthSymptoms: [
      {
        condition: '턱이나 입 주변 뾰루지 · 잘 낫지 않는 부스럼',
        meaning: '생식기·방광 문제 신호, 호르몬 불균형이나 소화기 문제, 부인과 질환과 관련',
        source: '얼굴부위와 내장기관의 관계.png #14, 얼굴진단.pdf p.7',
      },
      {
        condition: '입의 주위가 거무스름해짐 / 빨개짐',
        meaning: '거무스름함은 성호르몬 분비 저하, 빨개짐은 생식기의 스트레스·염증',
        source: '얼굴진단.pdf p.7',
      },
      {
        condition: '만성적으로 생기는 입 아래 종기',
        meaning: '위장이나 십이지장 궤양이 의심됨',
        source: '얼굴진단.pdf p.6',
      },
    ],
    palace: '지각학당 · 노복궁 · 중악(지각)',
    ageRange: '51세 이후 (말년운 · 하정)',
    physiognomySummary: '말년운, 노년운, 부하운과 삶의 마무리·안정감을 봅니다.',
    physiognomyTraits: [
      {
        feature: '턱이 넓고 둥글며 살집이 두터움',
        interpretation: '말년운과 재물운이 안정되고 아랫사람(부하) 덕이 있으며 포용력이 있습니다.',
        source: '관상암기 필수사항-.pdf (3정 / 5악)',
      },
      {
        feature: '턱이 좁고 뾰족하거나 갈라짐',
        interpretation: '말년 기운이나 재운이 약해질 수 있어 꾸준한 저축과 인연 관리가 좋습니다.',
        source: '관상다이제스트.pdf (턱)',
      },
    ],
  },
  {
    id: 'eyebrow_face',
    name: '눈썹',
    subName: '치아 · 형제궁(보수관)',
    view: 'face',
    coords: [
      { cx: 245, cy: 362, rx: 52, ry: 16 },
      { cx: 475, cy: 362, rx: 52, ry: 16 },
    ],
    healthOrgans: ['치아', '생명력'],
    healthSummary: '눈썹은 1~7번 구역 중 5~7번 영역에서 치아 문제와 생명력·신체 변화를 살핍니다.',
    healthSymptoms: [
      {
        condition: '눈썹 바깥쪽(5~7번 구역) 변화',
        meaning: '치아 문제는 눈썹의 5~7번 구역에 나타나는 경향이 있습니다.',
        source: '얼굴진단.pdf p.3',
      },
      {
        condition: '긴 눈썹 / 두꺼운 눈썹 / 가늘고 짧아짐',
        meaning: '긴 눈썹은 장수, 두꺼운 눈썹은 강한 생명력, 갑자기 가늘어지거나 짧아지면 몸에 변화가 생겼을 가능성을 시사합니다.',
        source: '얼굴진단.pdf p.3',
      },
    ],
    palace: '형제궁(兄弟宮) · 보수관(保壽官)',
    ageRange: '31~34세',
    physiognomySummary: '눈을 지키는 지붕으로 지능·의지·능력과 형제 사이의 우애를 읽는 자리입니다.',
    physiognomyTraits: [
      {
        feature: '길이와 결 (눈보다 긴 눈썹 vs 짧은 눈썹)',
        interpretation: '눈보다 길고 맑고 가늘면 부귀가 따르고 형제 사이가 좋으며 머리가 밝고 자손복도 좋습니다. 눈보다 짧거나 거칠고 엉클어지면 융통성이 모자라고 형제 덕이 적을 수 있습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '짙은 눈썹 vs 옅은 눈썹 · 미간의 점과 주름',
        interpretation: '짙으면 대범하고 섬세하며 맏아들 노릇을 하게 되고, 옅으면 말재주가 좋습니다. 눈썹 가운데 점은 총명하나 물을 조심해야 하며, 세로 주름은 부귀·가로 주름은 빈천을 뜻합니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '눈썹 모양 7가지 (초승달/일자/범/청수/누에/빗자루/끊김)',
        interpretation: '초승달 눈썹은 애정운·지혜, 일자는 고집과 관록·재물운, 범 눈썹은 위엄과 성공, 청수는 이른 성취, 누에는 학문·예술·재물복이 좋습니다. 반면 빗자루·끊긴 눈썹은 복이 흩어지거나 구설이 잦습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '눈썹꼬리와 털 다듬기 · 빠짐 주의',
        interpretation: '끝이 처지면 인정이 많고, 올라가면 끈기가 있습니다. 원문은 눈썹을 뽑거나 미는 것을 고독·재물 손실로 보았으며, 어느 날 눈썹이 빠지면 구설이나 뜻밖의 일을 점검하라고 일러줍니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
    ],
  },
  {
    id: 'ear_face',
    name: '귀',
    subName: '순환기 · 채청관',
    view: 'face',
    coords: [
      { cx: 118, cy: 472, rx: 22, ry: 46 },
      { cx: 602, cy: 472, rx: 22, ry: 46 },
    ],
    healthOrgans: ['순환기', '신장계', '소화기·호흡기'],
    healthSummary: '귀의 이륜·대이륜·외이도 색 변화로 순환기, 신장계, 소화·호흡기 상태를 살핍니다.',
    healthSymptoms: [
      {
        condition: '귀 주변 및 대이륜 색 변화 (붉고 건조함)',
        meaning: '신장 기능이 불안정하거나 콩팥 기능 저하 신호일 수 있습니다.',
        source: '귀와 손톱.png, 얼굴부위와 내장기관의 관계.png #3',
      },
      {
        condition: '이륜이 붉거나 보라색임',
        meaning: '붉으면 순환기 약화, 보라색이면 심장·순환기 질병 염려가 있습니다.',
        source: '귀와 손톱.png',
      },
    ],
    palace: '채청관(採聽官) · 총명학당',
    ageRange: '1~14세 (유년운)',
    physiognomySummary: '어린 시절의 운, 지혜, 수명과 금전운을 봅니다. (운의 비중: 눈35·코35·입20·귀5)',
    physiognomyTraits: [
      {
        feature: '귀가 붙은 높이 (눈썹~코끝 평행선 기준)',
        interpretation: '표준보다 위로 올라붙으면 어릴 적 운이 좋고 윗사람 사랑을 받으며 남을 돕는 자리에서 빛납니다. 내려붙은 귀는 자수성가하는 우두머리 상입니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '생김새 · 천륜/인륜/지륜 · 내곽과 귓불',
        interpretation: '단단하면 기력과 정신력이 좋고, 정면에서 잘 보이면 감각과 음감이 예민하며, 달라붙은 귀는 조심성이 많습니다. 볼록한 귓불은 참을성과 재물운이 가장 좋고, 귓불이 없으면 학자·예술가 상입니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '오행 귀 (토귀 · 수귀 · 목귀)와 빛깔',
        interpretation: '크고 두툼한 토귀는 육친 덕이 많고, 높이 붙고 둥근 수귀는 이름을 떨치며, 길쭉하고 푸른 목귀는 다른 부위가 좋으면 평탄합니다. 귀가 맑고 불그스레하면 운이 오르고, 귓불이 거무칙칙하면 쉬어 갈 때입니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
    ],
    referenceImage: '/images/ear-nail.png',
  },
];

export const EYE_SUB_REGIONS: FaceRegion[] = [
  {
    id: 'eye_top',
    numberBadge: '1',
    name: '눈의 윗부분',
    subName: '뇌 · 목 · 어깨 대응',
    view: 'eye',
    coords: [{ cx: 262, cy: 52, rx: 50, ry: 26 }],
    healthOrgans: ['뇌', '목', '어깨'],
    healthSummary: '눈의 윗부분은 몸의 윗부분(뇌, 목, 어깨 등) 상태를 반영합니다.',
    healthSymptoms: [
      {
        condition: '흰자위 모세혈관 확장 (A)',
        meaning: '뇌, 목, 어깨, 소장, 방광 등에 이상이 생긴 것',
        source: '눈.png (A)',
      },
      {
        condition: '달걀 피가 뭉쳐 있음 (D)',
        meaning: '뇌나 목 등의 혈관에 이상이 있는 것',
        source: '눈.png (D)',
      },
      {
        condition: '눈두덩에 노란 부스럼',
        meaning: '중성 지방치가 높음',
        source: '얼굴진단.pdf p.1',
      },
    ],
    palace: '전택궁(田宅宮)',
    physiognomySummary: '부동산운, 집안 환경, 조상 덕을 살피며 눈이 맑고 안정감이 있어야 좋습니다.',
    physiognomyTraits: [
      {
        feature: '눈이 맑고 흑백이 선명하며 신기(神氣)가 있음',
        interpretation: '지혜와 판단력이 뛰어나며 중년운과 재물·부동산운이 안정됩니다.',
        source: '관상암기 필수사항-.pdf (5관 · 십이궁)',
      },
    ],
    referenceImage: '/images/eye.png',
  },
  {
    id: 'eye_center',
    numberBadge: '2',
    name: '눈의 중앙 · 안쪽',
    subName: '위 · 간 · 담낭 대응',
    view: 'eye',
    coords: [
      { cx: 262, cy: 132, rx: 65, ry: 35 },
      { cx: 472, cy: 132, rx: 32, ry: 32 },
    ],
    healthOrgans: ['위', '십이지장', '췌장', '비장', '간', '담낭'],
    healthSummary: '눈의 중앙 부분은 몸의 중앙 장기(위, 십이지장, 췌장, 비장, 간, 담낭)를 반영합니다.',
    healthSymptoms: [
      {
        condition: '흰자위 전체가 노랗다 / 눈 테두리가 빨갛다',
        meaning: '노란빛은 황달, 빨간 테두리는 급성 간(肝)질환 의심',
        source: '얼굴진단.pdf p.1',
      },
      {
        condition: '눈물이 쉽게 난다 / 눈곱이 많이 낀다',
        meaning: '눈물은 간 기능 저하, 잦은 눈곱은 유제품 과다 섭취',
        source: '얼굴진단.pdf p.1',
      },
      {
        condition: '검은 반점 (E) / 폭 퍼진 혈관 (C)',
        meaning: '검은 반점은 단백질 과잉 섭취, 폭 퍼진 혈관은 수술·사고 후 흔적',
        source: '눈.png (C, E)',
      },
    ],
    palace: '감찰관(監察官) · 리괘(離)',
    physiognomySummary: '눈은 마음의 창으로, 지혜와 판단력, 중년운을 가장 크게 좌우합니다.',
    physiognomyTraits: [
      {
        feature: '눈빛이 또렷하고 좌우 균형이 맞음',
        interpretation: '사리가 분명하고 대인관계와 부부 인연이 안정적입니다.',
        source: '관상다이제스트.pdf (눈)',
      },
    ],
    referenceImage: '/images/eye.png',
  },
  {
    id: 'eye_bottom',
    numberBadge: '3',
    name: '눈의 아랫부분',
    subName: '소장 · 대장 · 방광 · 생식기',
    view: 'eye',
    coords: [{ cx: 262, cy: 218, rx: 50, ry: 26 }],
    healthOrgans: ['소장', '대장', '방광', '생식기'],
    healthSummary: '눈의 아랫부분은 몸의 아랫부분(소장, 대장, 방광, 생식기 등)과 연결됩니다.',
    healthSymptoms: [
      {
        condition: '흰자위 점액 (F)',
        meaning: '하복부나 다리에 지방이 축적되어 있는 경우',
        source: '눈.png (F)',
      },
      {
        condition: '눈 밑 불거짐 / 다크서클',
        meaning: '콩팥·방광의 경고, 염분 및 수분 대사 저하',
        source: '눈.png',
      },
    ],
    palace: '와잠(臥蠶) · 자녀궁',
    physiognomySummary: '눈 아래 도톰한 와잠 부위는 자손복과 정력을 나타냅니다.',
    physiognomyTraits: [
      {
        feature: '깨끗하고 도톰함',
        interpretation: '자손이 번창하고 가정의 복록이 이어집니다.',
        source: '관상다이제스트.pdf (와잠)',
      },
    ],
    referenceImage: '/images/eye.png',
  },
  {
    id: 'eye_outer',
    numberBadge: '4',
    name: '눈의 바깥쪽',
    subName: '목 · 기관 · 식도 · 갑상선',
    view: 'eye',
    coords: [{ cx: 52, cy: 146, rx: 36, ry: 32 }],
    healthOrgans: ['목', '기관', '식도', '갑상선'],
    healthSummary: '눈의 바깥쪽은 목, 기관지, 식도, 갑상선 등의 상태를 나타냅니다.',
    healthSymptoms: [
      {
        condition: '흰자위 흰색 반점 (B)',
        meaning: '위, 십이지장, 식도, 갑상선 등에 문제가 발생한 신호',
        source: '눈.png (B)',
      },
    ],
    palace: '부부궁(夫婦宮 · 처첩궁)',
    physiognomySummary: '눈꼬리 옆(태양혈 부위)은 배우자운과 부부 관계, 애정운을 봅니다.',
    physiognomyTraits: [
      {
        feature: '살이 도톰하고 매끈하며 펴져 있음',
        interpretation: '부부 해로하고 배우자 덕이 있습니다.',
        source: '관상암기 필수사항-.pdf (십이궁)',
      },
    ],
    referenceImage: '/images/eye.png',
  },
];

export const TONGUE_SUB_REGIONS: FaceRegion[] = [
  {
    id: 'tongue_root',
    numberBadge: '뒤',
    name: '혀뿌리 (뒤쪽)',
    subName: '신장 · 방광 영역',
    view: 'tongue',
    coords: [{ cx: 280, cy: 85, rx: 95, ry: 42 }],
    healthOrgans: ['신장', '방광'],
    healthSummary: '혀의 가장 안쪽(혀뿌리)은 신장과 방광의 상태를 반영합니다.',
    healthSymptoms: [
      {
        condition: '혀가 붓고 이빨 자국이 남음 (치흔설)',
        meaning: '몸 속에 수분이 많고 소화·순환이 약해진 상태',
        source: '혀와 이마.png (혀 1)',
      },
      {
        condition: '혀가 창백하고 힘이 없는 경우',
        meaning: '기혈이 부족하고 몸이 허약하며 면역력이 떨어진 상태',
        source: '혀와 이마.png (혀 6)',
      },
    ],
    palace: '광덕학당(光德學堂)',
    physiognomySummary: '혀는 마음의 싹으로, 길고 두터우며 붉고 무늬가 있으면 귀한 상으로 봅니다.',
    physiognomyTraits: [
      {
        feature: '혀가 넓고 길며 두터움',
        interpretation: '권위가 있고 언변이 든든하며 말의 무게가 있습니다.',
        source: '관상다이제스트.pdf (혀)',
      },
    ],
    referenceImage: '/images/tongue-forehead.png',
  },
  {
    id: 'tongue_left',
    numberBadge: '좌',
    name: '혀 좌측',
    subName: '간 · 담낭 영역',
    view: 'tongue',
    coords: [{ cx: 168, cy: 215, rx: 52, ry: 85 }],
    healthOrgans: ['간', '담낭'],
    healthSummary: '혀의 왼쪽 가장자리는 간과 담낭의 열·순환 상태를 반영합니다.',
    healthSymptoms: [
      {
        condition: '혀가 붉고 윤기가 도는 경우',
        meaning: '열이 많고 염증·열성 질환이 있거나 흥분 상태',
        source: '혀와 이마.png (혀 4)',
      },
    ],
    referenceImage: '/images/tongue-forehead.png',
  },
  {
    id: 'tongue_center',
    numberBadge: '중',
    name: '혀 중앙',
    subName: '위 · 비장 영역',
    view: 'tongue',
    coords: [{ cx: 280, cy: 215, rx: 52, ry: 85 }],
    healthOrgans: ['위', '비장'],
    healthSummary: '혀의 중앙은 위장과 비장의 소화력·노폐물 축적 상태를 가장 잘 보여줍니다.',
    healthSymptoms: [
      {
        condition: '혀 중앙이 노랗고 두꺼운 경우 (황태)',
        meaning: '위장 기능이 약하고 소화가 잘 안 되며 열이 쌓인 상태',
        source: '혀와 이마.png (혀 2)',
      },
      {
        condition: '혀 표면에 두꺼운 백태가 끼어 있음',
        meaning: '위장 기능 저하, 소화 불량, 체내에 노폐물·독소가 쌓인 상태',
        source: '혀와 이마.png (혀 5)',
      },
      {
        condition: '혀에 갈라진 틈이 생김 (열문설)',
        meaning: '체내 수분이 부족하고 혈액 순환이 좋지 않아 피로·스트레스가 축적된 상태',
        source: '혀와 이마.png (혀 3)',
      },
    ],
    referenceImage: '/images/tongue-forehead.png',
  },
  {
    id: 'tongue_right',
    numberBadge: '우',
    name: '혀 우측',
    subName: '심장 · 소장 영역',
    view: 'tongue',
    coords: [{ cx: 392, cy: 215, rx: 52, ry: 85 }],
    healthOrgans: ['심장', '소장'],
    healthSummary: '혀의 오른쪽 영역은 심장과 소장의 순환 및 열 상태를 살핍니다.',
    healthSymptoms: [
      {
        condition: '혀가 붉고 건조하거나 갈라짐',
        meaning: '체내 수분 부족, 순환 저하 및 스트레스·열 축적',
        source: '혀와 이마.png (혀 3, 4)',
      },
    ],
    referenceImage: '/images/tongue-forehead.png',
  },
  {
    id: 'tongue_tip',
    numberBadge: '끝',
    name: '혀끝 (앞쪽)',
    subName: '심장 · 폐 영역',
    view: 'tongue',
    coords: [{ cx: 280, cy: 405, rx: 85, ry: 55 }],
    healthOrgans: ['심장', '폐'],
    healthSummary: '혀끝은 심장과 폐의 상태를 반영하여 수면 부족이나 스트레스가 있으면 붉어지기 쉽습니다.',
    healthSymptoms: [
      {
        condition: '혀끝이 유난히 붉거나 따가움',
        meaning: '심장·폐에 열이 쌓였거나 피로·염증·흥분 상태',
        source: '혀와 이마.png (혀 4)',
      },
    ],
    referenceImage: '/images/tongue-forehead.png',
  },
];

export const EAR_SUB_REGIONS: FaceRegion[] = [
  {
    id: 'ear_helix',
    numberBadge: '1',
    name: '이륜 (귀 바깥 테두리)',
    subName: '순환기 · 배설계',
    view: 'ear',
    coords: [{ cx: 315, cy: 105, rx: 95, ry: 55 }],
    healthOrgans: ['순환기', '심장', '배설계'],
    healthSummary: '이륜은 순환기와 배설계에 해당하며 색 변화로 혈액순환 상태를 살핍니다.',
    healthSymptoms: [
      {
        condition: '이륜 색이 붉은 경우',
        meaning: '순환기가 약해진 신호',
        source: '귀와 손톱.png (이륜)',
      },
      {
        condition: '이륜이 보라색일 때',
        meaning: '심장, 순환기 등에 질병이 생길 염려가 있음',
        source: '귀와 손톱.png (이륜)',
      },
    ],
    palace: '채청관(採聽官) · 총명학당',
    ageRange: '1~14세 (유년운)',
    physiognomySummary: '어린 시절의 운, 지혜, 수명과 금전운을 봅니다.',
    physiognomyTraits: [
      {
        feature: '눈썹과 코끝 사이에 위치하고 단단하며 두툼함',
        interpretation: '기력이 좋고 정신력이 강하며 장수하고 볼록한 귓불은 재물운이 좋습니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '천륜(위)·인륜(중)·지륜(아래)과 내곽 발달',
        interpretation: '천륜이 발달하면 이지적·기억력이 좋고, 인륜은 활동성, 지륜은 짜임새 있는 생활력을 보입니다. 내곽이 튀어나오면 외향적, 주저앉으면 내향적 성향입니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
      {
        feature: '과로·수면 부족 시 귓불 윤기가 빠지고 거무칙칙함',
        interpretation: '그을린 듯 검으면 애써도 결과가 더딘 때로, 쉬어 갈 때라는 신호입니다. 귀는 눈(35%)·코(35%)·입(20%)과 함께 맞추어 종합 판단합니다.',
        source: '손님의 입을 볼 때 관상에서 살피는 것들.md',
      },
    ],
    referenceImage: '/images/ear-nail.png',
  },
  {
    id: 'ear_antihelix',
    numberBadge: '2',
    name: '대이륜 (귀 안쪽 능선)',
    subName: '신장계',
    view: 'ear',
    coords: [{ cx: 235, cy: 210, rx: 45, ry: 95 }],
    healthOrgans: ['신장계'],
    healthSummary: '대이륜은 신장계를 의미하며 붉고 건조하면 신장 기능이 불안정한 상태입니다.',
    healthSymptoms: [
      {
        condition: '대이륜 색이 붉고 건조함',
        meaning: '신장계가 불안정한 상태',
        source: '귀와 손톱.png (대이륜)',
      },
    ],
    referenceImage: '/images/ear-nail.png',
  },
  {
    id: 'ear_meatus',
    numberBadge: '3',
    name: '외이도 · 귀 안쪽',
    subName: '소화기 · 호흡기',
    view: 'ear',
    coords: [{ cx: 360, cy: 255, rx: 65, ry: 60 }],
    healthOrgans: ['소화기', '위장', '호흡기', '폐'],
    healthSummary: '외이도 주변의 색 변화나 트러블은 위장과 폐 상태를 반영합니다.',
    healthSymptoms: [
      {
        condition: '외이도에 빨간 분포지나 트러블',
        meaning: '위장과 폐의 상태가 안 좋은 신호',
        source: '귀와 손톱.png (외이도)',
      },
    ],
    referenceImage: '/images/ear-nail.png',
  },
];

export const ALL_REGIONS: FaceRegion[] = [
  ...HEALTH_REGIONS,
  ...EYE_SUB_REGIONS,
  ...TONGUE_SUB_REGIONS,
  ...EAR_SUB_REGIONS,
];

export const VIEW_CONFIG = {
  face: {
    title: '정면 얼굴 지도',
    subtitle: '부위를 터치하면 건강·내장기관과 관상 풀이를 볼 수 있어요',
    image: '/images/face-center.png',
    width: 720,
    height: 1024,
  },
  eye: {
    title: '눈 정밀 관찰',
    subtitle: '눈의 4방향과 흰자위 상태로 전신 건강을 살펴보세요',
    image: '/images/eye-map.png',
    width: 505,
    height: 250,
  },
  tongue: {
    title: '혀 구역별 관찰',
    subtitle: '혀의 5개 구역과 설태·색 변화를 확인하세요',
    image: '/images/tongue-map.png',
    width: 540,
    height: 480,
  },
  ear: {
    title: '귀 · 채청관 관찰',
    subtitle: '이륜·대이륜·외이도로 순환기·신장·호흡기를 살펴보세요',
    image: '/images/ear-map.png',
    width: 570,
    height: 400,
  },
} as const;
