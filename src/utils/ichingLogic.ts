import {
  FiveElementId,
  HexagramInfo,
  LineValue,
  TrigramBinary,
  TrigramId,
  TrigramInfo,
} from '../types/iching';
import { TRIGRAMS } from '../data/ichingData';
import { HEXAGRAMS } from '../data/hexagram64Data';

const BINARY_TO_TRIGRAM: Record<TrigramBinary, TrigramId> = {
  '111': 'qian',
  '110': 'dui',
  '101': 'li',
  '100': 'zhen',
  '011': 'xun',
  '010': 'kan',
  '001': 'gen',
  '000': 'kun',
};

export function getTrigramById(id: TrigramId): TrigramInfo {
  return TRIGRAMS.find((t) => t.id === id) ?? TRIGRAMS[0];
}

export function getTrigramLines(id: TrigramId): [0 | 1, 0 | 1, 0 | 1] {
  const bin = getTrigramById(id).binary;
  return [
    Number(bin[0]) as 0 | 1, // 초효 (bottom)
    Number(bin[1]) as 0 | 1, // 중효 (middle)
    Number(bin[2]) as 0 | 1, // 상효 (top)
  ];
}

/**
 * 3효 이진값(초효·중효·상효)으로 팔괘 후보 목록을 산출합니다.
 * 경계값('ambiguous')이 포함되면 0과 1을 모두 전개하여 복수 후보를 반환합니다.
 */
export function resolveTrigramCandidates(
  bottom: LineValue,
  middle: LineValue,
  top: LineValue,
): TrigramInfo[] {
  const expand = (v: LineValue): ('0' | '1')[] =>
    v === 'ambiguous' ? ['0', '1'] : [v === 1 ? '1' : '0'];

  const results: TrigramInfo[] = [];
  for (const b of expand(bottom)) {
    for (const m of expand(middle)) {
      for (const t of expand(top)) {
        const bin = `${b}${m}${t}` as TrigramBinary;
        const id = BINARY_TO_TRIGRAM[bin];
        results.push(getTrigramById(id));
      }
    }
  }
  return results;
}

export function linesToTrigramId(lines: [0 | 1, 0 | 1, 0 | 1]): TrigramId {
  const bin = `${lines[0]}${lines[1]}${lines[2]}` as TrigramBinary;
  return BINARY_TO_TRIGRAM[bin];
}

export function findHexagram(upper: TrigramId, lower: TrigramId): HexagramInfo {
  return (
    HEXAGRAMS.find((h) => h.upper === upper && h.lower === lower) ?? HEXAGRAMS[0]
  );
}

export interface DynamicHexagramResult {
  lines: (0 | 1)[]; // 6 lines from bottom (index 0 = 초효) to top (index 5 = 상효)
  original: HexagramInfo;
  nuclear: HexagramInfo; // 호괘 (2,3,4효 하괘 + 3,4,5효 상괘)
  transformed: HexagramInfo | null; // 변괘 (동효 반전)
  opposite: HexagramInfo; // 착괘 (음양 전체 반전)
  reversed: HexagramInfo; // 종괘 (상하 순서 역전)
}

export function computeDynamicHexagrams(
  upper: TrigramId,
  lower: TrigramId,
  changingLines: number[], // 1..6 (1 = 초효, 6 = 상효)
): DynamicHexagramResult {
  const lowerLines = getTrigramLines(lower);
  const upperLines = getTrigramLines(upper);
  const lines: (0 | 1)[] = [...lowerLines, ...upperLines];

  const original = findHexagram(upper, lower);

  // 호괘: 하괘 = 2,3,4효 (index 1,2,3), 상괘 = 3,4,5효 (index 2,3,4)
  const nucLower = linesToTrigramId([lines[1], lines[2], lines[3]]);
  const nucUpper = linesToTrigramId([lines[2], lines[3], lines[4]]);
  const nuclear = findHexagram(nucUpper, nucLower);

  // 변괘: 동효(1-indexed) 반전
  let transformed: HexagramInfo | null = null;
  if (changingLines.length > 0) {
    const transLines = lines.map((val, idx) =>
      changingLines.includes(idx + 1) ? (val === 1 ? 0 : 1) : val,
    ) as (0 | 1)[];
    const tLower = linesToTrigramId([transLines[0], transLines[1], transLines[2]]);
    const tUpper = linesToTrigramId([transLines[3], transLines[4], transLines[5]]);
    transformed = findHexagram(tUpper, tLower);
  }

  // 착괘: 모든 효의 음양 반전
  const oppLines = lines.map((v) => (v === 1 ? 0 : 1)) as (0 | 1)[];
  const oppLower = linesToTrigramId([oppLines[0], oppLines[1], oppLines[2]]);
  const oppUpper = linesToTrigramId([oppLines[3], oppLines[4], oppLines[5]]);
  const opposite = findHexagram(oppUpper, oppLower);

  // 종괘: 상하 역전 (6효 -> 1효)
  const revLines = [...lines].reverse() as (0 | 1)[];
  const revLower = linesToTrigramId([revLines[0], revLines[1], revLines[2]]);
  const revUpper = linesToTrigramId([revLines[3], revLines[4], revLines[5]]);
  const reversed = findHexagram(revUpper, revLower);

  return {
    lines,
    original,
    nuclear,
    transformed,
    opposite,
    reversed,
  };
}

const SHENG_NEXT: Record<FiveElementId, FiveElementId> = {
  wood: 'fire',
  fire: 'earth',
  earth: 'metal',
  metal: 'water',
  water: 'wood',
};

const KE_NEXT: Record<FiveElementId, FiveElementId> = {
  wood: 'earth',
  earth: 'water',
  water: 'fire',
  fire: 'metal',
  metal: 'wood',
};

export interface ElementRelationSummary {
  type: '비화(중화)' | '상생(생조)' | '상생(설기)' | '상극(제어)' | '상극(극입)';
  title: string;
  description: string;
  badgeColor: string;
}

export function analyzeFiveElementPair(
  host: FiveElementId,
  guest: FiveElementId,
): ElementRelationSummary {
  if (host === guest) {
    return {
      type: '비화(중화)',
      title: '비화(比和) · 같은 기운의 공명',
      description:
        '주(主)와 객(客)의 오행이 같아 기운이 순조롭게 합쳐집니다. 지나치면 태과(太過)가 될 수 있으므로 균형을 살핍니다.',
      badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    };
  }
  if (SHENG_NEXT[guest] === host) {
    return {
      type: '상생(생조)',
      title: '생조(生助) · 객이 주를 도움',
      description:
        '보조 부위(객)의 기운이 기준 부위(주)를 생하여 힘과 윤기를 보태는 길한 흐름입니다.',
      badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    };
  }
  if (SHENG_NEXT[host] === guest) {
    return {
      type: '상생(설기)',
      title: '설기(洩氣) · 주의 기운이 빠져나감',
      description:
        '기준 부위(주)의 기운이 다른 부위(객)를 생하느라 소모되는 흐름입니다. 주 부위가 약하면 불급(不及)이 됩니다.',
      badgeColor: 'bg-sky-100 text-sky-900 border-sky-300',
    };
  }
  if (KE_NEXT[host] === guest) {
    return {
      type: '상극(제어)',
      title: '제어(制御) · 주가 객을 다스림',
      description:
        '기준 부위(주)가 보조 부위(객)의 과도함을 적절히 통제하고 다스리는 관계입니다.',
      badgeColor: 'bg-indigo-100 text-indigo-900 border-indigo-300',
    };
  }
  return {
    type: '상극(극입)',
    title: '극입(剋入) · 객이 주를 극함',
    description:
      '보조 부위(객)의 기운이 기준 부위(주)를 압박하거나 충(沖)하는 흐름입니다. 중재하는 통관(通關) 오행이 있는지 살핍니다.',
    badgeColor: 'bg-rose-100 text-rose-900 border-rose-300',
  };
}
