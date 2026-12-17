export type EvidenceTag = 'classical' | 'research';

export type FiveElementId = 'wood' | 'fire' | 'earth' | 'metal' | 'water';

export type TrigramId =
  | 'qian' // 건 111
  | 'dui'  // 태 110 (bottom=1, mid=1, top=0) -> wait: let's standardize bit order!
  | 'li'   // 리 101
  | 'zhen' // 진 100
  | 'xun'  // 손 011
  | 'kan'  // 감 010
  | 'gen'  // 간 001
  | 'kun'; // 곤 000

/**
 * 3효 이진 코드 규약: [초효(bottom), 중효(middle), 상효(top)]
 * 예: '111' = 건(乾), '100' = 진(震, 초효 양 + 중/상효 음), '001' = 간(艮, 상효 양)
 * '110' = 태(兌, 초·중효 양, 상효 음), '011' = 손(巽, 초효 음, 중·상효 양)
 */
export type TrigramBinary = '111' | '110' | '101' | '100' | '011' | '010' | '001' | '000';

export type LineValue = 0 | 1 | 'ambiguous';

export interface TrigramInfo {
  id: TrigramId;
  name: string;
  hanja: string;
  symbol: string;
  binary: TrigramBinary; // [bottom, middle, top]
  element: FiveElementId;
  elementLabel: string;
  nature: string; // 천, 택, 화, 뇌, 풍, 수, 산, 지
  direction: string; // 후천팔괘 방위
  luoshuNumber: number; // 낙서 구궁 번호
  seolgwaeBody: string; // 설괘전 신체 취상
  seolgwaeNote: string;
  ninePalaceRegion: string; // 신상전편 구주팔괘간지도 얼굴 부위
  ninePalaceProvince: string; // 구주 명칭 (옹주, 기주 등)
  ninePalaceCoord: { x: number; y: number }; // 3x3 grid or SVG coord
  svgCoord: { cx: number; cy: number; rx: number; ry: number };
  classicalSummary: string;
  source: string;
}

export interface HexagramInfo {
  number: number; // 주역 64괘 번호 (1~64)
  name: string; // 예: 건위천, 화택규
  hanja: string;
  upper: TrigramId;
  lower: TrigramId;
  theme: string; // 핵심 상징
  physiognomyReading: string; // 관상학적 관계 해설
  advice: string; // 학습자 관찰 조언
  tag: EvidenceTag;
}

export interface TaijiElementItem {
  id: string;
  name: string;
  hanja: string;
  category: '형체(체)' | '신기(용)' | '동정(변)';
  yangTrait: string;
  yinTrait: string;
  balanceNote: string;
  excessDeficit: string;
  tag: EvidenceTag;
  source: string;
}

export interface FiveElementRelationCondition {
  id: string;
  name: string;
  hanja: string;
  summary: string;
  faceExample: string;
  tag: EvidenceTag;
}

export interface FiveOrganItem {
  id: string;
  name: string;
  hanja: string;
  officialTitle: string; // 채청관, 보수관 등
  element: FiveElementId;
  observationPoint: string;
  goodTrait: string;
  cautionTrait: string;
  source: string;
}

export interface QuizQuestion {
  id: string;
  level: '기초' | '중급' | '심화';
  tag: EvidenceTag;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface RubricCase {
  id: string;
  title: string;
  regionName: string;
  description: string;
  expectedTop: 0 | 1; // 기색: 어두움(0)/밝음(1)
  expectedMid: 0 | 1; // 형상: 부드러움(0)/단단함(1)
  expectedBottom: 0 | 1; // 구조: 함몰(0)/돌출(1)
  explanation: string;
}

export interface ObservationNote {
  id: string;
  createdAt: string;
  subjectLabel: string;
  phase: '선천상(본괘)' | '후천상(변괘)' | '추적 관찰';
  upperTrigram: TrigramId;
  lowerTrigram: TrigramId;
  hexagramName: string;
  changingLines: number[]; // 1..6
  lightingChecked: boolean;
  expressionChecked: boolean;
  ratios?: {
    upperRatio: number;
    middleRatio: number;
    lowerRatio: number;
    symmetryScore: number;
  };
  memo: string;
}
