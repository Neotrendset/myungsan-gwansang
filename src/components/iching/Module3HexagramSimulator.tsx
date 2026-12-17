import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Binary,
  CheckSquare,
  GitBranch,
  Layers,
  Network,
  RefreshCw,
} from 'lucide-react';
import {
  FIVE_ELEMENT_META,
  FIVE_ELEMENT_RELATIONS_8,
  TRIGRAMS,
} from '../../data/ichingData';
import {
  analyzeFiveElementPair,
  computeDynamicHexagrams,
  findHexagram,
  getTrigramById,
  getTrigramLines,
  resolveTrigramCandidates,
} from '../../utils/ichingLogic';
import { FiveElementId, LineValue, TrigramId } from '../../types/iching';
import { EvidenceBadge } from './EvidenceBadge';
import { GlossaryText, OpenGlossaryHandler } from './GlossaryText';

interface Module3Props {
  onOpenGlossary?: OpenGlossaryHandler;
}

type SimTab = 'trigram' | 'hexagram' | 'elements' | 'dynamic';

const FACE_TARGET_REGIONS = [
  { id: 'upper', label: '상정 · 이마(명궁)' },
  { id: 'middle', label: '중정 · 코(재백궁)' },
  { id: 'lower', label: '하정 · 턱(지각)' },
  { id: 'eye', label: '감찰관 · 눈' },
  { id: 'mouth', label: '출납관 · 입' },
  { id: 'left_cheek', label: '피관찰자 좌측 관골' },
  { id: 'right_cheek', label: '피관찰자 우측 관골' },
];

const LINE_LABELS: {
  key: 'top' | 'middle' | 'bottom';
  title: string;
  zeroLabel: string;
  oneLabel: string;
}[] = [
  { key: 'top', title: '상효 (上爻 · 기색)', zeroLabel: '어두움/탁함 (0)', oneLabel: '밝음/윤기 (1)' },
  { key: 'middle', title: '중효 (中爻 · 형상)', zeroLabel: '부드러움/유연 (0)', oneLabel: '단단함/각짐 (1)' },
  { key: 'bottom', title: '초효 (初爻 · 구조)', zeroLabel: '함몰/꺼짐 (0)', oneLabel: '돌출/충실 (1)' },
];

const HexagramLinesGraphic: React.FC<{
  lines: (0 | 1)[];
  changingLines?: number[];
  onToggleLine?: (lineNumber: number) => void;
}> = ({ lines, changingLines = [], onToggleLine }) => {
  // Display top (6) down to bottom (1)
  const indices = [5, 4, 3, 2, 1, 0];
  return (
    <div className="flex flex-col gap-1.5 w-full max-w-[140px]">
      {indices.map((idx) => {
        const val = lines[idx];
        const lineNum = idx + 1;
        const isChanging = changingLines.includes(lineNum);
        const interactive = Boolean(onToggleLine);

        return (
          <button
            key={lineNum}
            type="button"
            disabled={!interactive}
            onClick={() => onToggleLine?.(lineNum)}
            className={`group flex items-center gap-2 rounded-lg px-2 py-1.5 min-h-[34px] transition-colors ${
              interactive ? 'cursor-pointer hover:bg-[#F5EFE8] active:bg-[#EFE7DD]' : 'cursor-default'
            } ${isChanging ? 'bg-rose-50 ring-1 ring-rose-300' : ''}`}
            title={interactive ? `${lineNum}효 동효 토글` : undefined}
          >
            <span className="text-[10px] font-bold text-[#8A7A70] w-4 text-right">
              {lineNum}
            </span>
            <div className="flex-1 flex items-center justify-between gap-1.5 h-2.5">
              {val === 1 ? (
                <div
                  className={`w-full h-2 rounded-xs ${
                    isChanging ? 'bg-[#9E3B57]' : 'bg-[#14233C]'
                  }`}
                />
              ) : (
                <>
                  <div
                    className={`w-[44%] h-2 rounded-xs ${
                      isChanging ? 'bg-[#9E3B57]' : 'bg-[#14233C]'
                    }`}
                  />
                  <div
                    className={`w-[44%] h-2 rounded-xs ${
                      isChanging ? 'bg-[#9E3B57]' : 'bg-[#14233C]'
                    }`}
                  />
                </>
              )}
            </div>
            {isChanging && (
              <span className="text-[9px] font-extrabold text-[#9E3B57]">변</span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export const Module3HexagramSimulator: React.FC<Module3Props> = ({
  onOpenGlossary,
}) => {
  const [simTab, setSimTab] = useState<SimTab>('trigram');

  // 1. 3효 이진 변환 실험기 상태
  const [targetRegion, setTargetRegion] = useState(FACE_TARGET_REGIONS[0].id);
  const [topLine, setTopLine] = useState<LineValue>(1);
  const [midLine, setMidLine] = useState<LineValue>(0);
  const [botLine, setBotLine] = useState<LineValue>(1);

  // 2. 64괘 조합기 & 동적 변괘 상태
  const [upperTrigram, setUpperTrigram] = useState<TrigramId>('li');
  const [lowerTrigram, setLowerTrigram] = useState<TrigramId>('dui');
  const [changingLines, setChangingLines] = useState<number[]>([2]);

  // 3. 생극제화 상태
  const [hostElement, setHostElement] = useState<FiveElementId>('earth');
  const [guestElement, setGuestElement] = useState<FiveElementId>('wood');

  // 4. 일시적 오차 점검 체크리스트
  const [envChecks, setEnvChecks] = useState({
    lighting: false,
    expression: false,
    fatigue: false,
  });

  const trigramCandidates = useMemo(
    () => resolveTrigramCandidates(botLine, midLine, topLine),
    [botLine, midLine, topLine],
  );

  const combinedHexagram = useMemo(
    () => findHexagram(upperTrigram, lowerTrigram),
    [upperTrigram, lowerTrigram],
  );

  const combinedLines = useMemo(
    () => [...getTrigramLines(lowerTrigram), ...getTrigramLines(upperTrigram)],
    [upperTrigram, lowerTrigram],
  );

  const dynamicResult = useMemo(
    () => computeDynamicHexagrams(upperTrigram, lowerTrigram, changingLines),
    [upperTrigram, lowerTrigram, changingLines],
  );

  const elementRelation = useMemo(
    () => analyzeFiveElementPair(hostElement, guestElement),
    [hostElement, guestElement],
  );

  const setLineVal = (key: 'top' | 'middle' | 'bottom', val: LineValue) => {
    if (key === 'top') setTopLine(val);
    else if (key === 'middle') setMidLine(val);
    else setBotLine(val);
  };

  const getLineVal = (key: 'top' | 'middle' | 'bottom'): LineValue => {
    if (key === 'top') return topLine;
    if (key === 'middle') return midLine;
    return botLine;
  };

  const toggleChangingLine = (lineNum: number) => {
    setChangingLines((prev) =>
      prev.includes(lineNum) ? prev.filter((n) => n !== lineNum) : [...prev, lineNum].sort(),
    );
  };

  // Pentagon coordinates for 5 elements (top=fire, right-top=earth, right-bottom=metal, left-bottom=water, left-top=wood)
  const pentagonNodes: { id: FiveElementId; x: number; y: number }[] = [
    { id: 'fire', x: 180, y: 42 },
    { id: 'earth', x: 308, y: 134 },
    { id: 'metal', x: 258, y: 280 },
    { id: 'water', x: 102, y: 280 },
    { id: 'wood', x: 52, y: 134 },
  ];

  return (
    <div className="space-y-4">
      {/* Sub-navigation */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {[
          { id: 'trigram' as SimTab, label: '3효 이진 변환기', icon: Binary },
          { id: 'hexagram' as SimTab, label: '64괘 조합기', icon: Layers },
          { id: 'elements' as SimTab, label: '생극제화 관계망', icon: Network },
          { id: 'dynamic' as SimTab, label: '동적 변괘 시뮬레이터', icon: GitBranch },
        ].map((t) => {
          const Icon = t.icon;
          const active = simTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSimTab(t.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                active
                  ? 'bg-[#14233C] text-white border-[#14233C] shadow-xs'
                  : 'bg-white text-[#5C4E45] border-[#E5DBD0] hover:border-[#9A6B2F]/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. 3효 이진 변환 실험기 */}
      {simTab === 'trigram' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#14233C]">
                얼굴 부위 → 3효 이진 변환
              </h3>
              <EvidenceBadge tag="research" />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#5C4E45] mb-1.5">
                1. 관찰 대상 부위 선택
              </label>
              <div className="flex flex-wrap gap-1.5">
                {FACE_TARGET_REGIONS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setTargetRegion(r.id)}
                    className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition-all ${
                      targetRegion === r.id
                        ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                        : 'bg-[#FBF8F4] text-[#4A3E37] border-[#E5DBD0]'
                    }`}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[11px] font-bold text-[#5C4E45]">
                2. 상·중·초효 상태 선택 (경계값일 경우 ‘모호함’ 선택 가능)
              </div>
              {LINE_LABELS.map((line) => {
                const current = getLineVal(line.key);
                return (
                  <div
                    key={line.key}
                    className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 space-y-2"
                  >
                    <div className="text-xs font-extrabold text-[#261F1B]">{line.title}</div>
                    <div className="grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={() => setLineVal(line.key, 0)}
                        className={`min-h-[42px] py-1.5 px-1.5 rounded-lg text-[11px] font-bold leading-tight border transition-all ${
                          current === 0
                            ? 'bg-[#14233C] text-white border-[#14233C]'
                            : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
                        }`}
                      >
                        {line.zeroLabel}
                      </button>
                      <button
                        type="button"
                        onClick={() => setLineVal(line.key, 'ambiguous')}
                        className={`min-h-[42px] py-1.5 px-1.5 rounded-lg text-[11px] font-bold leading-tight border transition-all ${
                          current === 'ambiguous'
                            ? 'bg-amber-600 text-white border-amber-600'
                            : 'bg-white text-[#7A6A60] border-[#E5DBD0]'
                        }`}
                      >
                        경계/모호 (?)
                      </button>
                      <button
                        type="button"
                        onClick={() => setLineVal(line.key, 1)}
                        className={`min-h-[42px] py-1.5 px-1.5 rounded-lg text-[11px] font-bold leading-tight border transition-all ${
                          current === 1
                            ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                            : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
                        }`}
                      >
                        {line.oneLabel}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Result Panel */}
          <div className="lg:col-span-6 space-y-3">
            <div className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-extrabold text-[#14233C]">
                  산출된 팔괘 ({trigramCandidates.length}개 후보)
                </h4>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-[#F5EFE8] text-[#4A3E37]">
                  초:{botLine === 'ambiguous' ? '?' : botLine} · 중:
                  {midLine === 'ambiguous' ? '?' : midLine} · 상:
                  {topLine === 'ambiguous' ? '?' : topLine}
                </span>
              </div>

              {trigramCandidates.length > 1 && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-[11px] text-amber-950">
                  경계값(모호함)이 포함되어 가능한 팔괘 후보 <strong>{trigramCandidates.length}가지</strong>를 함께 표시합니다. 조명이나 각도를 달리해 다시 관찰해 보세요.
                </div>
              )}

              <div className="space-y-2.5">
                {trigramCandidates.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl leading-none text-[#14233C]">{t.symbol}</span>
                        <div>
                          <div className="text-sm font-extrabold text-[#14233C]">
                            {t.name}괘 ({t.hanja}) · {t.nature}
                          </div>
                          <div className="text-[11px] text-[#7A6A60]">
                            {t.elementLabel} · {t.seolgwaeBody}
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            setUpperTrigram(t.id);
                            setSimTab('hexagram');
                          }}
                          className="px-2 py-1 rounded-lg bg-[#14233C] text-white text-[10px] font-bold"
                        >
                          상괘로
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setLowerTrigram(t.id);
                            setSimTab('hexagram');
                          }}
                          className="px-2 py-1 rounded-lg bg-[#9A6B2F] text-white text-[10px] font-bold"
                        >
                          하괘로
                        </button>
                      </div>
                    </div>
                    <p className="text-xs text-[#4A3E37] leading-relaxed">{t.seolgwaeNote}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3효 판별 시각 가이드 */}
            <div className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-extrabold text-[#14233C]">
                  3효 판별 시각 기준표 (0 vs 1)
                </h4>
                <EvidenceBadge tag="research" />
              </div>
              <img
                src="/images/three-lines-guide.jpg"
                alt="3효 이진 변환 시각 기준표 (기색·형상·구조)"
                className="w-full h-auto rounded-xl border border-[#EDE4DA]"
              />
              <div className="grid grid-cols-3 gap-1.5 text-[10px] text-[#5C4E45] text-center">
                <div className="rounded-lg bg-[#FBF8F4] p-1.5 border border-[#EDE4DA]">
                  <strong className="text-[#14233C]">상효 (기색)</strong>
                  <br />
                  탁함(0) ↔ 밝음(1)
                </div>
                <div className="rounded-lg bg-[#FBF8F4] p-1.5 border border-[#EDE4DA]">
                  <strong className="text-[#14233C]">중효 (형상)</strong>
                  <br />
                  부드러움(0) ↔ 단단함(1)
                </div>
                <div className="rounded-lg bg-[#FBF8F4] p-1.5 border border-[#EDE4DA]">
                  <strong className="text-[#14233C]">초효 (구조)</strong>
                  <br />
                  함몰(0) ↔ 돌출(1)
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. 64괘 조합기 */}
      {simTab === 'hexagram' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#14233C]">상괘 · 하괘 조합</h3>
              <EvidenceBadge tag="research" />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-[#14233C]">
                상괘 (外卦 · 상정/외부/상대)
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {TRIGRAMS.map((t) => (
                  <button
                    key={`up-${t.id}`}
                    type="button"
                    onClick={() => setUpperTrigram(t.id)}
                    className={`py-2 px-1 rounded-xl border text-center transition-all ${
                      upperTrigram === t.id
                        ? 'bg-[#14233C] text-white border-[#14233C]'
                        : 'bg-[#FBF8F4] text-[#4A3E37] border-[#E5DBD0]'
                    }`}
                  >
                    <div className="text-base leading-none">{t.symbol}</div>
                    <div className="text-[11px] font-bold mt-1">
                      {t.name}({t.hanja})
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-[#9A6B2F]">
                하괘 (內卦 · 하정/내면/기초)
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                {TRIGRAMS.map((t) => (
                  <button
                    key={`low-${t.id}`}
                    type="button"
                    onClick={() => setLowerTrigram(t.id)}
                    className={`py-2 px-1 rounded-xl border text-center transition-all ${
                      lowerTrigram === t.id
                        ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                        : 'bg-[#FBF8F4] text-[#4A3E37] border-[#E5DBD0]'
                    }`}
                  >
                    <div className="text-base leading-none">{t.symbol}</div>
                    <div className="text-[11px] font-bold mt-1">
                      {t.name}({t.hanja})
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5DBD0] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDE4DA] pb-3">
              <div>
                <div className="text-xs font-bold text-[#9A6B2F]">
                  주역 제{combinedHexagram.number}괘 · 상괘 {getTrigramById(upperTrigram).name} / 하괘{' '}
                  {getTrigramById(lowerTrigram).name}
                </div>
                <h3 className="text-xl font-extrabold text-[#14233C] mt-0.5">
                  {combinedHexagram.name} ({combinedHexagram.hanja})
                </h3>
              </div>
              <HexagramLinesGraphic lines={combinedLines} />
            </div>

            <div className="space-y-2.5 text-xs">
              <div className="rounded-xl bg-[#FDF6EC] border border-[#E6CFAF] p-3">
                <div className="font-extrabold text-[#8C581A]">핵심 상징</div>
                <p className="text-[#4A3E37] mt-1 leading-relaxed">{combinedHexagram.theme}</p>
              </div>
              <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3">
                <div className="font-extrabold text-[#14233C]">관상학적 관계 해설</div>
                <p className="text-[#4A3E37] mt-1 leading-relaxed">
                  <GlossaryText text={combinedHexagram.physiognomyReading} onOpenGlossary={onOpenGlossary} />
                </p>
              </div>
              <div className="rounded-xl bg-[#F4F7FC] border border-[#C6D4EC] p-3">
                <div className="font-extrabold text-[#284472]">학습 관찰 포인트</div>
                <p className="text-[#4A3E37] mt-1 leading-relaxed">
                  <GlossaryText text={combinedHexagram.advice} onOpenGlossary={onOpenGlossary} />
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSimTab('dynamic')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#14233C] text-white text-xs font-bold hover:bg-[#1E3356]"
              >
                <span>이 괘로 동적 변괘 실험하기</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. 생극제화 관계망 */}
      {simTab === 'elements' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#14233C]">
                오행 상생·상극 인터랙티브 관계망
              </h3>
              <EvidenceBadge tag="classical" />
            </div>

            <svg viewBox="0 0 360 325" className="w-full max-w-[360px] mx-auto block">
              <defs>
                <marker
                  id="arrow-sheng"
                  markerWidth="8"
                  markerHeight="8"
                  refX="6"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L7,3 z" fill="#10B981" />
                </marker>
                <marker
                  id="arrow-ke"
                  markerWidth="7"
                  markerHeight="7"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0,0 L0,6 L6,3 z" fill="#F43F5E" />
                </marker>
              </defs>

              {/* 상생 외곽 오각형 (목->화->토->금->수->목) */}
              {[
                ['wood', 'fire'],
                ['fire', 'earth'],
                ['earth', 'metal'],
                ['metal', 'water'],
                ['water', 'wood'],
              ].map(([fromId, toId]) => {
                const a = pentagonNodes.find((n) => n.id === fromId)!;
                const b = pentagonNodes.find((n) => n.id === toId)!;
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const len = Math.hypot(dx, dy);
                const pad = 34;
                return (
                  <line
                    key={`sheng-${fromId}-${toId}`}
                    x1={a.x + (dx / len) * pad}
                    y1={a.y + (dy / len) * pad}
                    x2={b.x - (dx / len) * pad}
                    y2={b.y - (dy / len) * pad}
                    stroke="#10B981"
                    strokeWidth="2.2"
                    markerEnd="url(#arrow-sheng)"
                    opacity="0.75"
                  />
                );
              })}

              {/* 상극 내부 별 (목->토->수->화->금->목) */}
              {[
                ['wood', 'earth'],
                ['earth', 'water'],
                ['water', 'fire'],
                ['fire', 'metal'],
                ['metal', 'wood'],
              ].map(([fromId, toId]) => {
                const a = pentagonNodes.find((n) => n.id === fromId)!;
                const b = pentagonNodes.find((n) => n.id === toId)!;
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const len = Math.hypot(dx, dy);
                const pad = 34;
                return (
                  <line
                    key={`ke-${fromId}-${toId}`}
                    x1={a.x + (dx / len) * pad}
                    y1={a.y + (dy / len) * pad}
                    x2={b.x - (dx / len) * pad}
                    y2={b.y - (dy / len) * pad}
                    stroke="#F43F5E"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                    markerEnd="url(#arrow-ke)"
                    opacity="0.65"
                  />
                );
              })}

              {pentagonNodes.map((node) => {
                const meta = FIVE_ELEMENT_META[node.id];
                const isHost = hostElement === node.id;
                const isGuest = guestElement === node.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => setHostElement(node.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={28}
                      fill={meta.nodeFill}
                      stroke={isHost ? '#14233C' : isGuest ? '#9A6B2F' : meta.nodeStroke}
                      strokeWidth={isHost || isGuest ? 3.5 : 2}
                    />
                    <text
                      x={node.x}
                      y={node.y + 4}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="800"
                      fill="#14233C"
                    >
                      {meta.name}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="flex items-center justify-center gap-4 text-[11px] text-[#5C4E45]">
              <span className="flex items-center gap-1">
                <span className="w-3 h-0.5 bg-emerald-500 inline-block" /> 상생 (생조)
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-0.5 bg-rose-500 inline-block" /> 상극 (제어)
              </span>
            </div>

            {/* 주/객 선택기 */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-2.5">
                <div className="text-[10px] font-bold text-[#14233C] mb-1">
                  기준 부위 (주 · 主)
                </div>
                <select
                  value={hostElement}
                  onChange={(e) => setHostElement(e.target.value as FiveElementId)}
                  className="w-full text-xs font-bold bg-white border border-[#E5DBD0] rounded-lg px-2 py-1.5"
                >
                  {(Object.keys(FIVE_ELEMENT_META) as FiveElementId[]).map((el) => (
                    <option key={el} value={el}>
                      {FIVE_ELEMENT_META[el].name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-2.5">
                <div className="text-[10px] font-bold text-[#9A6B2F] mb-1">
                  비교 부위 (객 · 客)
                </div>
                <select
                  value={guestElement}
                  onChange={(e) => setGuestElement(e.target.value as FiveElementId)}
                  className="w-full text-xs font-bold bg-white border border-[#E5DBD0] rounded-lg px-2 py-1.5"
                >
                  {(Object.keys(FIVE_ELEMENT_META) as FiveElementId[]).map((el) => (
                    <option key={el} value={el}>
                      {FIVE_ELEMENT_META[el].name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className={`rounded-xl border p-3 text-xs ${elementRelation.badgeColor}`}>
              <div className="font-extrabold">
                <GlossaryText text={elementRelation.title} onOpenGlossary={onOpenGlossary} />
              </div>
              <p className="mt-1 text-[11px] leading-relaxed">
                <GlossaryText text={elementRelation.description} onOpenGlossary={onOpenGlossary} />
              </p>
            </div>
          </div>

          {/* 8가지 판단 조건 */}
          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-2.5">
            <h4 className="text-sm font-extrabold text-[#14233C]">
              생극제화 8가지 판단 조건
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {FIVE_ELEMENT_RELATIONS_8.map((cond) => (
                <div
                  key={cond.id}
                  className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 space-y-1"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-extrabold text-[#14233C]">
                      <GlossaryText text={cond.name} onOpenGlossary={onOpenGlossary} />
                    </span>
                    <EvidenceBadge tag={cond.tag} />
                  </div>
                  <p className="text-[11px] text-[#4A3E37] leading-snug">
                    <GlossaryText text={cond.summary} onOpenGlossary={onOpenGlossary} />
                  </p>
                  <p className="text-[10px] text-[#7A6A60]">예: {cond.faceExample}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. 동적 관상(변괘) 시뮬레이터 */}
      {simTab === 'dynamic' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-extrabold text-[#14233C]">
                  <GlossaryText
                    text="동적 관상(본괘 · 호괘 · 변괘 · 착괘 · 종괘) 비교기"
                    onOpenGlossary={onOpenGlossary}
                  />
                </h3>
                <p className="text-[11px] text-[#6B5B51]">
                  <GlossaryText
                    text="아래 본괘의 효(1~6효)를 클릭해 동효(변화가 일어난 부위)를 지정하면 4가지 변화 괘가 즉시 계산됩니다."
                    onOpenGlossary={onOpenGlossary}
                  />
                </p>
              </div>
              <button
                type="button"
                onClick={() => setChangingLines([])}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F5EFE8] text-[#5C4E45] text-[11px] font-bold"
              >
                <RefreshCw className="w-3 h-3" />
                <span>동효 초기화</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {/* 본괘 */}
              <div className="rounded-2xl bg-[#FFFDF9] border-2 border-[#14233C] p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#14233C] text-white">
                    본괘 (기준 상태)
                  </span>
                  <span className="text-[11px] font-bold text-[#7A6A60]">
                    제{dynamicResult.original.number}괘
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-base font-extrabold text-[#14233C]">
                      {dynamicResult.original.name}
                    </div>
                    <div className="text-[11px] text-[#5C4E45]">
                      {dynamicResult.original.hanja} · {dynamicResult.original.theme}
                    </div>
                  </div>
                  <HexagramLinesGraphic
                    lines={dynamicResult.lines}
                    changingLines={changingLines}
                    onToggleLine={toggleChangingLine}
                  />
                </div>
              </div>

              {/* 변괘 */}
              <div className="rounded-2xl bg-[#FDF5F7] border border-[#F2D5DE] p-3.5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#9E3B57] text-white">
                    변괘 (변화 후)
                  </span>
                  <span className="text-[11px] font-bold text-[#9E3B57]">
                    {changingLines.length > 0
                      ? `동효: ${changingLines.join(',')}효`
                      : '동효를 선택하세요'}
                  </span>
                </div>
                {dynamicResult.transformed ? (
                  <>
                    <div className="text-base font-extrabold text-[#14233C]">
                      {dynamicResult.transformed.name} ({dynamicResult.transformed.hanja})
                    </div>
                    <p className="text-[11px] text-[#4A3E37] leading-relaxed">
                      {dynamicResult.transformed.physiognomyReading}
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-[#7A6A60] py-3">
                    본괘의 효를 클릭해 동효를 지정하면 변화 후의 괘가 표시됩니다.
                  </p>
                )}
              </div>

              {/* 호괘 */}
              <div className="rounded-2xl bg-[#FBF8F4] border border-[#EDE4DA] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#9A6B2F] text-white">
                    호괘 (내부 숨은 관계)
                  </span>
                  <span className="text-[10px] text-[#7A6A60]">2·3·4효 + 3·4·5효</span>
                </div>
                <div className="text-sm font-extrabold text-[#14233C]">
                  {dynamicResult.nuclear.name} ({dynamicResult.nuclear.hanja})
                </div>
                <p className="text-[11px] text-[#4A3E37] leading-relaxed">
                  {dynamicResult.nuclear.theme} — {dynamicResult.nuclear.physiognomyReading}
                </p>
              </div>

              {/* 착괘 */}
              <div className="rounded-2xl bg-[#FBF8F4] border border-[#EDE4DA] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#4A3E37] text-white">
                    착괘 (음양 전체 반전)
                  </span>
                  <span className="text-[10px] text-[#7A6A60]">대립·보완 관점</span>
                </div>
                <div className="text-sm font-extrabold text-[#14233C]">
                  {dynamicResult.opposite.name} ({dynamicResult.opposite.hanja})
                </div>
                <p className="text-[11px] text-[#4A3E37] leading-relaxed">
                  {dynamicResult.opposite.theme}
                </p>
              </div>

              {/* 종괘 */}
              <div className="rounded-2xl bg-[#FBF8F4] border border-[#EDE4DA] p-3.5 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#284472] text-white">
                    종괘 (상하 역전)
                  </span>
                  <span className="text-[10px] text-[#7A6A60]">상대방·역지사지</span>
                </div>
                <div className="text-sm font-extrabold text-[#14233C]">
                  {dynamicResult.reversed.name} ({dynamicResult.reversed.hanja})
                </div>
                <p className="text-[11px] text-[#4A3E37] leading-relaxed">
                  {dynamicResult.reversed.theme}
                </p>
              </div>
            </div>
          </div>

          {/* 일시적 오차 점검 체크리스트 */}
          <div className="rounded-2xl bg-[#FFFDF9] border border-[#E6CFAF] p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#8C581A]">
              <CheckSquare className="w-4 h-4" />
              <span>변괘 판단 전 필수 점검: 일시적 표정 · 조명 오차 체크리스트</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              {[
                {
                  key: 'lighting' as const,
                  label: '조명 색온도·그림자 확인 (형광등/역광 배제)',
                },
                {
                  key: 'expression' as const,
                  label: '무표정(정) 상태 기준 확인 (일시적 찡그림 배제)',
                },
                {
                  key: 'fatigue' as const,
                  label: '직전 수면·음주·운동 등 일시적 혈색 변화 확인',
                },
              ].map((chk) => (
                <label
                  key={chk.key}
                  className="flex items-start gap-2 rounded-xl bg-white border border-[#EDE4DA] p-2.5 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={envChecks[chk.key]}
                    onChange={(e) =>
                      setEnvChecks((prev) => ({ ...prev, [chk.key]: e.target.checked }))
                    }
                    className="mt-0.5 accent-[#9A6B2F]"
                  />
                  <span className="text-[11px] text-[#4A3E37] leading-snug">{chk.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
