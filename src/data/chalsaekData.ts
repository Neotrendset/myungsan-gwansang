export type LusterState = 'glossy' | 'dull';
export type TenseState = 'past' | 'present' | 'future';
export type AuraState = 'warm' | 'cold';

export interface ChalsaekZone {
  id: string;
  name: string;
  location: string;
  domain: string;
  interpretation: string;
  cx: number;
  cy: number;
}

export interface ChalsaekColorRule {
  id: string;
  name: string;
  swatch: string;
  baseMeaning: string;
  glossyVerdict: '길조' | '주의' | '흉조';
  dullVerdict: '길조' | '주의' | '흉조';
  glossyFortune: string;
  dullFortune: string;
  personality: string;
  glossyHealth: string;
  dullHealth: string;
}

export const CHALSAEK_ZONES: ChalsaekZone[] = [
  {
    id: 'myeonggung',
    name: '명궁 (미간)',
    location: '양 눈썹 사이',
    domain: '관청 · 진행 중인 일 · 전반적 운기',
    interpretation: '관청·인허가·중요한 일의 진행 여부와 자신에게로 향하는 생기의 유무를 판별합니다.',
    cx: 365,
    cy: 392,
  },
  {
    id: 'right_angle',
    name: '직각 교차점',
    location: '눈꼬리 수직선 × 콧방울 수평선 교차점',
    domain: '중요 사건 · 혼담 · 신변 변화',
    interpretation: '양귀류 투시관상에서 매우 중요한 사건(혼담·건강 변화·중대사)이 집중적으로 나타나는 핵심 자리입니다.',
    cx: 195,
    cy: 565,
  },
  {
    id: 'cheeks',
    name: '양 뺨',
    location: '눈 아래 볼 중앙',
    domain: '시장 · 영업 흐름 · 대인 호감',
    interpretation: '거래처·시장의 경기 흐름과 영업 상태, 주변 사람과의 호감·반감을 살핍니다.',
    cx: 505,
    cy: 562,
  },
  {
    id: 'myeongmun',
    name: '명문 (귀 앞 옆얼굴)',
    location: '귀 바로 앞 측면',
    domain: '회사 · 음식업 · 사업체 운영',
    interpretation: '회사 운영이나 손님이 오가는 업장(음식업 등)의 기세와 활력을 나타냅니다.',
    cx: 130,
    cy: 472,
  },
  {
    id: 'jangjeon',
    name: '장전 (입 좌우)',
    location: '입 양옆 약 3cm 부위',
    domain: '토지 · 가옥 · 부동산',
    interpretation: '토지와 가옥의 매매, 건조·습윤, 부동산 관련 길흉과 이동 여부를 살핍니다.',
    cx: 265,
    cy: 665,
  },
  {
    id: 'lower_chin',
    name: '아래턱 (하관)',
    location: '입술 아래 턱 중앙',
    domain: '본인 주택 터 · 가정 안정',
    interpretation: '현재 거주하는 집터의 기운과 가정 내 마음의 안정 여부를 반영합니다.',
    cx: 365,
    cy: 770,
  },
];

export const CHALSAEK_COLORS: ChalsaekColorRule[] = [
  {
    id: 'white',
    name: '백색 (희다)',
    swatch: '#F4F1EC',
    baseMeaning: '다툼 · 놀람 · 손해 · 걱정 · 이별 · 재난',
    glossyVerdict: '길조',
    dullVerdict: '흉조',
    glossyFortune: '본래 흉한 색이나 윤기가 흐르면 황색의 길조와 같아져 수확과 개운의 기운으로 바뀝니다.',
    dullFortune: '윤기가 없는 백색은 크게 흉하여 다툼·손해·걱정에 주의가 필요합니다.',
    personality: '윤기 없는 흰빛이 돌면 숨기는 비밀이나 내면의 갈등이 있을 수 있습니다.',
    glossyHealth: '세포·종양 계통(암종 등) 정밀 점검 참고 신호입니다.',
    dullHealth: '폐·호흡기(중증 결핵), 각기병, 산후 기력 저하를 주의해야 합니다.',
  },
  {
    id: 'yellow',
    name: '황색 (노랗다)',
    swatch: '#E5B84B',
    baseMeaning: '기쁨 · 이익 · 수확 · 개운',
    glossyVerdict: '길조',
    dullVerdict: '흉조',
    glossyFortune: '기쁨과 이익, 수확과 개운이 따르는 매우 좋은 길조입니다.',
    dullFortune: '윤기가 없으면 윤기 없는 청색과 같이 불길하여 손실과 정체를 주의해야 합니다.',
    personality: '안정적이고 만족스러운 심리 상태가 얼굴빛에 드러납니다.',
    glossyHealth: '신장(콩팥) 기능 저하 여부를 함께 살펴보는 것이 좋습니다.',
    dullHealth: '간장(간) 기능 저하 및 피로 누적 참고 신호입니다.',
  },
  {
    id: 'purple',
    name: '자색 (보라·자줏빛)',
    swatch: '#8B5A8E',
    baseMeaning: '이익 · 개운 · 기쁨 · 번영 (또는 색정)',
    glossyVerdict: '길조',
    dullVerdict: '흉조',
    glossyFortune: '매우 좋은 길조로 큰 이익과 번영, 기쁜 일이 따릅니다.',
    dullFortune: '윤기가 없으면 윤기 없는 흑색과 같아져 미혹이나 큰 재난을 경계해야 합니다.',
    personality: '의욕과 기운이 넘치나 색정이나 유혹에 흔들리지 않도록 절제가 필요합니다.',
    glossyHealth: '혈액 순환이 활발한 상태이나 혈압·심장 부하를 체크하세요.',
    dullHealth: '순환기 울혈 및 심장 계통 정밀 점검이 필요합니다.',
  },
  {
    id: 'black',
    name: '흑색 (검다)',
    swatch: '#3D3734',
    baseMeaning: '이별 · 부정 · 질병 · 재화',
    glossyVerdict: '길조',
    dullVerdict: '흉조',
    glossyFortune: '윤기 있는 흑색은 오히려 윤기 있는 자색에 가까운 길조로 보아도 좋습니다.',
    dullFortune: '윤기 없이 검으면 이별·질병·재난을 뜻하므로 매사에 자중해야 합니다.',
    personality: '기력이 떨어졌거나 내면에 어두운 근심이 쌓여 있을 수 있습니다.',
    glossyHealth: '신장·하복부 순환 상태를 점검하고 수분 대사를 도우세요.',
    dullHealth: '급성 고열성 질환(장티푸스)이나 뇌혈관(뇌내출혈) 등 중증 순환기 주의 신호입니다.',
  },
  {
    id: 'blue',
    name: '청색 (푸르다)',
    swatch: '#4C7A8C',
    baseMeaning: '질병 · 심로 · 재난 · 정체 · 다툼',
    glossyVerdict: '주의',
    dullVerdict: '흉조',
    glossyFortune: '정체와 심로가 있으나 윤기가 있어 점차 풀려나갈 여지가 있습니다.',
    dullFortune: '일이 막히고 마음의 근심과 다툼·이별이 따르기 쉬운 불길한 기색입니다.',
    personality: '긴장과 스트레스로 마음이 편치 않고 예민한 상태입니다.',
    glossyHealth: '간·담낭의 피로와 스트레스성 순환 저하를 살펴보세요.',
    dullHealth: '청흑색을 띠면 폐결핵 초기 증상이나 흉막염(늑막염)을 주의해야 합니다.',
  },
  {
    id: 'red',
    name: '적색 (붉다)',
    swatch: '#C94A4A',
    baseMeaning: '손해 · 이별 · 심로 · 재난',
    glossyVerdict: '주의',
    dullVerdict: '흉조',
    glossyFortune: '활력과 열정이 넘치나 성급함으로 인한 손해나 구설을 조심해야 합니다.',
    dullFortune: '윤기 없는 붉은빛은 화와 다툼, 심로와 손실이 따르기 쉽습니다.',
    personality: '화가 나 있거나 성급한 성격, 혹은 매우 쾌활하고 활동적인 상태입니다.',
    glossyHealth: '체내 발열 및 혈압 상승 신호입니다.',
    dullHealth: '결핵, 안면신경통, 경증 심장병 여부를 살펴보세요.',
  },
  {
    id: 'pink',
    name: '홍색 (옅은 홍조)',
    swatch: '#E88E96',
    baseMeaning: '이익 · 수확 · 개운 (또는 놀람)',
    glossyVerdict: '길조',
    dullVerdict: '주의',
    glossyFortune: '이익과 수확, 개운이 따르는 기분 좋은 기색입니다.',
    dullFortune: '윤기 없이 달아오르면 놀람이나 갑작스러운 변화에 대비해야 합니다.',
    personality: '기분이 좋고 대인관계에서 호의를 품고 있는 상태입니다.',
    glossyHealth: '옅게 붉고 윤기가 있으면 가벼운 감기나 두통 신호일 수 있습니다.',
    dullHealth: '윤기 없이 달아오른 홍조는 뇌막염 등 염증성 질환 주의 신호입니다.',
  },
  {
    id: 'dark',
    name: '암색 (거무스름함)',
    swatch: '#78685E',
    baseMeaning: '재난 · 놀람 · 질병 · 마음의 고통',
    glossyVerdict: '주의',
    dullVerdict: '흉조',
    glossyFortune: '마음의 피로는 있으나 윤기가 있어 큰 화로 번지지는 않습니다.',
    dullFortune: '마음의 고통과 정체가 깊어 휴식과 환경 전환이 필요합니다.',
    personality: '상대나 상황에 대해 반감이나 빈정거리는 기분을 품고 있을 수 있습니다.',
    glossyHealth: '경증 위장병 신호이므로 특히 장(腸) 건강에 주의하세요.',
    dullHealth: '심장병이나 경증 각기병 여부를 점검하세요.',
  },
  {
    id: 'pale',
    name: '창백 (핏기 없음)',
    swatch: '#E8E3DC',
    baseMeaning: '신경질 · 비관 · 기력 저하',
    glossyVerdict: '주의',
    dullVerdict: '흉조',
    glossyFortune: '예민하고 지쳐 있으나 기력이 회복될 여지가 있습니다.',
    dullFortune: '신경이 쇠약하고 비관적이기 쉬우니 충분한 수면과 영양이 필요합니다.',
    personality: '신경질적이거나 매사를 비관적으로 바라보고 있는 상태입니다.',
    glossyHealth: '위장병이나 히스테리(신경성 소화장애) 참고 신호입니다.',
    dullHealth: '신경쇠약, 류머티즘, 신경통을 주의해야 합니다.',
  },
  {
    id: 'hazy',
    name: '몽색 (연필심 그림자 색)',
    swatch: '#9A9691',
    baseMeaning: '정체 · 질병 · 불투명함',
    glossyVerdict: '주의',
    dullVerdict: '흉조',
    glossyFortune: '안개처럼 앞이 불투명하므로 무리한 추진보다 관망이 좋습니다.',
    dullFortune: '하는 일이 정체되고 건강이 떨어지기 쉬운 때입니다.',
    personality: '생각이 복잡하고 결단을 내리지 못한 채 머뭇거리는 상태입니다.',
    glossyHealth: '전신 피로와 수분·노폐물 정체를 점검하세요.',
    dullHealth: '만성 피로와 호흡기·순환기 정체를 주의해야 합니다.',
  },
];

export const TENSE_INFO: Record<TenseState, { label: string; visual: string; meaning: string }> = {
  past: {
    label: '과거',
    visual: '틀로 찍어 누른 듯 보이며 빛이 바래 희끗함',
    meaning: '이미 지나간 과거의 일이나 누적된 원인이 얼굴에 흔적으로 남아 있는 상태입니다.',
  },
  present: {
    label: '현재',
    visual: '피부 표면에 선명·뚜렷하며 색에 생기가 있음',
    meaning: '바로 지금 진행 중이거나 현재 당사자의 심신 상태와 직결된 기색입니다.',
  },
  future: {
    label: '미래 (1년 이내)',
    visual: '피부 위로 떠서 희끄무레하며 주위가 옅게 붉음',
    meaning: '앞으로(대개 1년 이내) 다가올 사건이나 변화를 예고하는 기색입니다.',
  },
};
