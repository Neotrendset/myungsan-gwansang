import React, { useMemo, useState } from 'react';
import { Calendar, Compass, Grid3X3, Layers, Minus, Plus } from 'lucide-react';
import {
  CENTER_PALACE,
  SIX_LINES_RESEARCH_LAYER,
  TRIGRAMS,
} from '../../data/ichingData';
import { HEALTH_REGIONS, YUNYEONDO_AGES } from '../../data/faceData';
import { EvidenceTag, TrigramId } from '../../types/iching';
import { EvidenceBadge } from './EvidenceBadge';
import { GlossaryText, OpenGlossaryHandler } from './GlossaryText';

interface Module2Props {
  evidenceFilter: 'all' | EvidenceTag;
  onOpenGlossary?: OpenGlossaryHandler;
}

type SelectedPalaceId = TrigramId | 'zhong';

// 3x3 낙서 구궁 배치 (화면 기준: 상단 좌=손4, 중=리9, 우=곤2 / 중단 좌=진3, 중=중5, 우=태7 / 하단 좌=간8, 중=감1, 우=건6)
const LUOSHU_GRID_ORDER: SelectedPalaceId[] = [
  'xun', 'li', 'kun',
  'zhen', 'zhong', 'dui',
  'gen', 'kan', 'qian',
];

export const Module2FaceNinePalaces: React.FC<Module2Props> = ({
  evidenceFilter,
  onOpenGlossary,
}) => {
  const [showNinePalace, setShowNinePalace] = useState(true);
  const [showThreeJung, setShowThreeJung] = useState(true);
  const [showSixLines, setShowSixLines] = useState(false);
  const [showYunyeondo, setShowYunyeondo] = useState(true);
  const [yunyeondoAge, setYunyeondoAge] = useState(35);
  const [selectedPalaceId, setSelectedPalaceId] = useState<SelectedPalaceId>('li');

  const activeAgeMapping = useMemo(() => {
    return (
      YUNYEONDO_AGES.find(
        (m) => yunyeondoAge >= m.minAge && yunyeondoAge <= m.maxAge,
      ) ?? YUNYEONDO_AGES[0]
    );
  }, [yunyeondoAge]);

  const activeAgeRegion = useMemo(() => {
    return HEALTH_REGIONS.find((r) => r.id === activeAgeMapping.regionId);
  }, [activeAgeMapping]);

  const selectedPalace = useMemo(() => {
    if (selectedPalaceId === 'zhong') {
      return {
        isCenter: true as const,
        data: CENTER_PALACE,
      };
    }
    const trigram = TRIGRAMS.find((t) => t.id === selectedPalaceId) ?? TRIGRAMS[0];
    return {
      isCenter: false as const,
      data: trigram,
    };
  }, [selectedPalaceId]);

  const canShowResearchLayer = evidenceFilter !== 'classical';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Left/Center Canvas */}
      <div className="lg:col-span-6 space-y-3">
        {/* Layer Toggle Bar */}
        <div className="rounded-2xl bg-white border border-[#E5DBD0] p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold text-[#14233C] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#9A6B2F]" />
              얼굴 이론 레이어 켜기/끄기
            </span>
            <span className="text-[10px] text-[#7A6A60]">원하는 층을 겹쳐 보세요</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setShowNinePalace((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                showNinePalace
                  ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                  : 'bg-[#FBF8F4] text-[#5C4E45] border-[#E5DBD0]'
              }`}
            >
              <Grid3X3 className="w-3 h-3" />
              <span>후천팔괘·구주</span>
            </button>

            <button
              type="button"
              onClick={() => setShowThreeJung((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                showThreeJung
                  ? 'bg-[#14233C] text-white border-[#14233C]'
                  : 'bg-[#FBF8F4] text-[#5C4E45] border-[#E5DBD0]'
              }`}
            >
              <Layers className="w-3 h-3" />
              <span>삼정(三停)</span>
            </button>

            <button
              type="button"
              onClick={() => setShowYunyeondo((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                showYunyeondo
                  ? 'bg-[#9E3B57] text-white border-[#9E3B57]'
                  : 'bg-[#FBF8F4] text-[#5C4E45] border-[#E5DBD0]'
              }`}
            >
              <Calendar className="w-3 h-3" />
              <span>유년운기</span>
            </button>

            {canShowResearchLayer && (
              <button
                type="button"
                onClick={() => setShowSixLines((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-bold border transition-all ${
                  showSixLines
                    ? 'bg-[#284472] text-white border-[#284472]'
                    : 'bg-[#EEF2FA] text-[#284472] border-[#C6D4EC]'
                }`}
              >
                <Compass className="w-3 h-3" />
                <span>육효 [연구 모형]</span>
              </button>
            )}
          </div>
        </div>

        {/* Interactive Face SVG */}
        <div className="relative w-full max-w-[440px] mx-auto rounded-3xl overflow-hidden bg-white border border-[#E9E0D6] shadow-sm">
          <img
            src="/images/face-physiognomy.png"
            alt="관상 표준 정면 얼굴 도해"
            className="w-full h-auto block pointer-events-none select-none"
            draggable={false}
          />

          <svg
            viewBox="0 0 720 900"
            className="absolute inset-0 w-full h-full touch-manipulation"
            aria-label="얼굴 구궁 및 삼정 인터랙티브 맵"
          >
            {/* 3정 가이드 라인 */}
            {showThreeJung && (
              <g className="pointer-events-none">
                <line
                  x1="60"
                  y1="312"
                  x2="660"
                  y2="312"
                  stroke="#14233C"
                  strokeWidth="2.5"
                  strokeDasharray="8 6"
                />
                <line
                  x1="60"
                  y1="578"
                  x2="660"
                  y2="578"
                  stroke="#14233C"
                  strokeWidth="2.5"
                  strokeDasharray="8 6"
                />
                <rect x="18" y="185" width="122" height="28" rx="14" fill="rgba(20, 35, 60, 0.85)" />
                <text x="79" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
                  상정 (15~30세)
                </text>
                <rect x="18" y="420" width="122" height="28" rx="14" fill="rgba(20, 35, 60, 0.85)" />
                <text x="79" y="439" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
                  중정 (31~50세)
                </text>
                <rect x="18" y="695" width="122" height="28" rx="14" fill="rgba(20, 35, 60, 0.85)" />
                <text x="79" y="714" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
                  하정 (51세~)
                </text>
              </g>
            )}

            {/* 육효 연구 모형 레이어 */}
            {canShowResearchLayer && showSixLines && (
              <g className="pointer-events-none">
                {[180, 265, 355, 455, 560, 665].map((y, idx) => {
                  const lineNum = 6 - idx;
                  return (
                    <g key={lineNum}>
                      <line
                        x1="150"
                        y1={y}
                        x2="570"
                        y2={y}
                        stroke="#284472"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        opacity="0.7"
                      />
                      <rect
                        x="575"
                        y={y - 12}
                        width="115"
                        height="24"
                        rx="12"
                        fill="rgba(40, 68, 114, 0.88)"
                      />
                      <text
                        x="632"
                        y={y + 5}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="12"
                        fontWeight="700"
                      >
                        {lineNum}효
                      </text>
                    </g>
                  );
                })}
              </g>
            )}

            {/* 유년운기 하이라이트 */}
            {showYunyeondo && activeAgeRegion && (
              <g className="pointer-events-none">
                {(activeAgeRegion.physiognomyCoords ?? activeAgeRegion.coords).map(
                  (c, idx) => (
                    <ellipse
                      key={`age-${idx}`}
                      cx={c.cx}
                      cy={c.cy}
                      rx={(c.rx ?? 30) + 8}
                      ry={(c.ry ?? 30) + 8}
                      fill="rgba(158, 59, 87, 0.20)"
                      stroke="#9E3B57"
                      strokeWidth="3"
                    />
                  ),
                )}
              </g>
            )}

            {/* 후천팔괘·구주 9궁 클릭 영역 */}
            {showNinePalace && (
              <g>
                {/* 3x3 연한 가이드 격자 */}
                <line x1="275" y1="175" x2="275" y2="755" stroke="#9A6B2F" strokeWidth="1" opacity="0.35" />
                <line x1="445" y1="175" x2="445" y2="755" stroke="#9A6B2F" strokeWidth="1" opacity="0.35" />
                <line x1="145" y1="310" x2="575" y2="310" stroke="#9A6B2F" strokeWidth="1" opacity="0.35" />
                <line x1="145" y1="580" x2="575" y2="580" stroke="#9A6B2F" strokeWidth="1" opacity="0.35" />

                {/* 8괘 궁 */}
                {TRIGRAMS.map((t) => {
                  const isSel = selectedPalaceId === t.id;
                  return (
                    <g
                      key={t.id}
                      onClick={() => setSelectedPalaceId(t.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`${t.name}궁 ${t.ninePalaceProvince} 선택`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedPalaceId(t.id);
                        }
                      }}
                    >
                      <ellipse
                        cx={t.svgCoord.cx}
                        cy={t.svgCoord.cy}
                        rx={t.svgCoord.rx}
                        ry={t.svgCoord.ry}
                        fill={isSel ? 'rgba(154, 107, 47, 0.34)' : 'rgba(154, 107, 47, 0.12)'}
                        stroke={isSel ? '#9A6B2F' : 'rgba(154, 107, 47, 0.65)'}
                        strokeWidth={isSel ? 3.5 : 1.8}
                      />
                      <text
                        x={t.svgCoord.cx}
                        y={t.svgCoord.cy - 2}
                        textAnchor="middle"
                        fill="#14233C"
                        fontSize="17"
                        fontWeight="800"
                      >
                        {t.symbol} {t.name}{t.luoshuNumber}
                      </text>
                      <text
                        x={t.svgCoord.cx}
                        y={t.svgCoord.cy + 16}
                        textAnchor="middle"
                        fill="#5C4E45"
                        fontSize="12"
                        fontWeight="700"
                      >
                        {t.ninePalaceProvince}
                      </text>
                    </g>
                  );
                })}

                {/* 중궁(예주) */}
                <g
                  onClick={() => setSelectedPalaceId('zhong')}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label="중궁 예주 선택"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedPalaceId('zhong');
                    }
                  }}
                >
                  <ellipse
                    cx={CENTER_PALACE.svgCoord.cx}
                    cy={CENTER_PALACE.svgCoord.cy}
                    rx={CENTER_PALACE.svgCoord.rx}
                    ry={CENTER_PALACE.svgCoord.ry}
                    fill={
                      selectedPalaceId === 'zhong'
                        ? 'rgba(154, 107, 47, 0.36)'
                        : 'rgba(154, 107, 47, 0.14)'
                    }
                    stroke={selectedPalaceId === 'zhong' ? '#9A6B2F' : 'rgba(154, 107, 47, 0.7)'}
                    strokeWidth={selectedPalaceId === 'zhong' ? 3.5 : 1.8}
                  />
                  <text
                    x={CENTER_PALACE.svgCoord.cx}
                    y={CENTER_PALACE.svgCoord.cy - 2}
                    textAnchor="middle"
                    fill="#14233C"
                    fontSize="17"
                    fontWeight="800"
                  >
                    中 5
                  </text>
                  <text
                    x={CENTER_PALACE.svgCoord.cx}
                    y={CENTER_PALACE.svgCoord.cy + 16}
                    textAnchor="middle"
                    fill="#5C4E45"
                    fontSize="12"
                    fontWeight="700"
                  >
                    {CENTER_PALACE.ninePalaceProvince}
                  </text>
                </g>
              </g>
            )}
          </svg>
        </div>
      </div>

      {/* Right Learning Panel (Mobile: Selected Palace Card first, then 3x3 grid) */}
      <div className="lg:col-span-6 flex flex-col gap-3">
        {/* 3x3 낙서구궁 빠른 선택기 */}
        <div className="order-2 lg:order-1 rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-extrabold text-[#14233C]">
              <GlossaryText text="낙서구궁 · 구주팔괘 방위판 (3×3)" onOpenGlossary={onOpenGlossary} />
            </h3>
            <EvidenceBadge tag="classical" />
          </div>
          <p className="text-[11px] text-[#6B5B51]">
            상단이 정남(이마·리9), 하단이 정북(턱·감1)이며 좌우는 피관찰자 기준(좌=동, 우=서)입니다.
          </p>

          <div className="grid grid-cols-3 gap-1.5">
            {LUOSHU_GRID_ORDER.map((id) => {
              const isSel = selectedPalaceId === id;
              if (id === 'zhong') {
                return (
                  <button
                    key="zhong"
                    type="button"
                    onClick={() => setSelectedPalaceId('zhong')}
                    className={`rounded-xl p-2 border text-center transition-all ${
                      isSel
                        ? 'bg-[#9A6B2F] text-white border-[#9A6B2F] shadow-xs'
                        : 'bg-[#FBF8F4] text-[#261F1B] border-[#E5DBD0] hover:border-[#9A6B2F]/50'
                    }`}
                  >
                    <div className="text-xs font-extrabold">中5 · 중궁</div>
                    <div className={`text-[10px] ${isSel ? 'text-white/90' : 'text-[#7A6A60]'}`}>
                      예주 · 토(土)
                    </div>
                  </button>
                );
              }
              const t = TRIGRAMS.find((item) => item.id === id)!;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedPalaceId(t.id)}
                  className={`rounded-xl p-2 border text-center transition-all ${
                    isSel
                      ? 'bg-[#9A6B2F] text-white border-[#9A6B2F] shadow-xs'
                      : 'bg-[#FBF8F4] text-[#261F1B] border-[#E5DBD0] hover:border-[#9A6B2F]/50'
                  }`}
                >
                  <div className="text-xs font-extrabold">
                    {t.symbol} {t.name}{t.luoshuNumber}
                  </div>
                  <div className={`text-[10px] ${isSel ? 'text-white/90' : 'text-[#7A6A60]'}`}>
                    {t.ninePalaceProvince} · {t.elementLabel}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Palace Detail Card */}
        <div className="order-1 lg:order-2 rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold text-[#9A6B2F]">
                {selectedPalace.isCenter
                  ? '중앙 · 낙서 5궁'
                  : `${selectedPalace.data.direction} · ${selectedPalace.data.nature}`}
              </div>
              <h4 className="text-base font-extrabold text-[#14233C]">
                {selectedPalace.isCenter
                  ? `${CENTER_PALACE.name} — ${CENTER_PALACE.ninePalaceProvince}`
                  : `${selectedPalace.data.symbol} ${selectedPalace.data.name}궁(${selectedPalace.data.hanja}) — ${selectedPalace.data.ninePalaceProvince}`}
              </h4>
            </div>
            <EvidenceBadge tag="classical" />
          </div>

          <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 text-xs space-y-1">
            <div>
              <strong className="text-[#261F1B]">얼굴 부위:</strong>{' '}
              <span className="text-[#4A3E37]">{selectedPalace.data.ninePalaceRegion}</span>
            </div>
            <div>
              <strong className="text-[#261F1B]">오행 배속:</strong>{' '}
              <span className="text-[#4A3E37]">{selectedPalace.data.elementLabel}</span>
            </div>
            {!selectedPalace.isCenter && (
              <div>
                <strong className="text-[#261F1B]">설괘전 취상:</strong>{' '}
                <span className="text-[#4A3E37]">{selectedPalace.data.seolgwaeBody}</span>
              </div>
            )}
          </div>

          <p className="text-xs text-[#4A3E37] leading-relaxed">
            <GlossaryText text={selectedPalace.data.classicalSummary} onOpenGlossary={onOpenGlossary} />
          </p>
          <div className="text-[10px] text-[#8A7A70]">{selectedPalace.data.source}</div>
        </div>

        {/* 유년운기부위 타임라인 슬라이더 */}
        {showYunyeondo && (
          <div className="order-3 rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#9E3B57]" />
                <span className="text-xs font-extrabold text-[#14233C]">
                  유년운기부위 타임라인 (1~75세)
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setYunyeondoAge((a) => Math.max(1, a - 1))}
                  className="w-8 h-8 rounded-full bg-[#F5EFE8] flex items-center justify-center text-[#5C4E45] active:scale-95"
                  aria-label="나이 줄이기"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-11 text-center text-xs font-extrabold text-[#9E3B57]">
                  {yunyeondoAge}세
                </span>
                <button
                  type="button"
                  onClick={() => setYunyeondoAge((a) => Math.min(75, a + 1))}
                  className="w-8 h-8 rounded-full bg-[#F5EFE8] flex items-center justify-center text-[#5C4E45] active:scale-95"
                  aria-label="나이 늘리기"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <input
              type="range"
              min={1}
              max={75}
              value={yunyeondoAge}
              onChange={(e) => setYunyeondoAge(Number(e.target.value))}
              className="w-full accent-[#9E3B57] cursor-pointer"
              aria-label="유년운기 나이 선택"
            />

            <div className="rounded-xl bg-[#FDF5F7] border border-[#F2D5DE] p-2.5 text-xs">
              <div className="font-extrabold text-[#9E3B57]">{activeAgeMapping.label}</div>
              <p className="text-[11px] text-[#4A3E37] mt-0.5">{activeAgeMapping.description}</p>
            </div>
          </div>
        )}

        {/* 육효 연구 모형 설명 */}
        {canShowResearchLayer && showSixLines && (
          <div className="order-4 rounded-2xl bg-[#F4F7FC] border border-[#C6D4EC] p-4 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold text-[#284472]">
                얼굴 육효(六爻) 배속 안내
              </h4>
              <EvidenceBadge tag="research" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {SIX_LINES_RESEARCH_LAYER.map((item) => (
                <div
                  key={item.line}
                  className="rounded-xl bg-white border border-[#DCE5F4] p-2 text-[11px]"
                >
                  <div className="font-bold text-[#284472]">
                    {item.name} · {item.region}
                  </div>
                  <div className="text-[#5C4E45] text-[10px]">{item.meaning}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
