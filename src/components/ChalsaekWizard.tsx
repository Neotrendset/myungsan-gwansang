import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Droplets,
  Clock,
  Sun,
  Moon,
  HeartPulse,
  BookmarkPlus,
  Trash2,
  Eye,
} from 'lucide-react';
import {
  CHALSAEK_ZONES,
  CHALSAEK_COLORS,
  TENSE_INFO,
  LusterState,
  TenseState,
  AuraState,
} from '../data/chalsaekData';

interface ChalsaekRecord {
  id: string;
  date: string;
  zoneName: string;
  colorName: string;
  luster: LusterState;
  tense: TenseState;
  verdict: string;
}

const HISTORY_KEY = 'chalsaek-history-v1';

export const ChalsaekWizard: React.FC = () => {
  const [zoneId, setZoneId] = useState<string>('myeonggung');
  const [colorId, setColorId] = useState<string>('yellow');
  const [luster, setLuster] = useState<LusterState>('glossy');
  const [tense, setTense] = useState<TenseState>('present');
  const [aura, setAura] = useState<AuraState>('warm');
  const [history, setHistory] = useState<ChalsaekRecord[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore storage errors
    }
  }, [history]);

  const zone = CHALSAEK_ZONES.find((z) => z.id === zoneId) ?? CHALSAEK_ZONES[0];
  const color = CHALSAEK_COLORS.find((c) => c.id === colorId) ?? CHALSAEK_COLORS[0];
  const tenseData = TENSE_INFO[tense];

  const baseVerdict = luster === 'glossy' ? color.glossyVerdict : color.dullVerdict;
  const finalVerdict =
    aura === 'cold' && baseVerdict === '길조'
      ? '주의'
      : aura === 'warm' && baseVerdict === '흉조'
        ? '주의'
        : baseVerdict;

  const verdictStyle =
    finalVerdict === '길조'
      ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
      : finalVerdict === '주의'
        ? 'bg-amber-100 text-amber-800 border-amber-200'
        : 'bg-rose-100 text-rose-800 border-rose-200';

  const handleSaveRecord = () => {
    const now = new Date();
    const dateStr = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newRec: ChalsaekRecord = {
      id: `${Date.now()}`,
      date: dateStr,
      zoneName: zone.name,
      colorName: color.name,
      luster,
      tense,
      verdict: finalVerdict,
    };
    setHistory((prev) => [newRec, ...prev].slice(0, 10));
  };

  return (
    <div className="space-y-3.5">
      {/* Intro & Mini Interactive Zone Selector */}
      <div className="rounded-3xl bg-white border border-[#E9E0D6] p-3.5 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-extrabold text-[#14233C] flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-[#9E3B57]" />
              <span>1. 기색·찰색 부위 선택</span>
            </h2>
            <p className="text-[11px] text-[#7A6A60] mt-0.5">
              자연광 아래 약 30cm 거리에서 본 부위를 터치하세요
            </p>
          </div>
          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F5EFE8] text-[#5C4E45]">
            {zone.name}
          </span>
        </div>

        {/* Mini Clickable Face */}
        <div className="relative w-full max-w-[240px] mx-auto overflow-hidden rounded-2xl border border-[#EDE4DA]">
          <img
            src="/images/face-center.png"
            alt="기색 찰색 부위 지도"
            className="w-full h-auto block pointer-events-none"
          />
          <svg viewBox="0 0 720 1024" className="absolute inset-0 w-full h-full">
            {CHALSAEK_ZONES.map((z) => {
              const active = z.id === zoneId;
              return (
                <g
                  key={z.id}
                  onClick={() => setZoneId(z.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={z.name}
                >
                  <circle
                    cx={z.cx}
                    cy={z.cy}
                    r={active ? 34 : 24}
                    fill={active ? 'rgba(20, 35, 60, 0.25)' : 'rgba(158, 59, 87, 0.14)'}
                    stroke={active ? '#14233C' : '#FFFFFF'}
                    strokeWidth={active ? 4 : 2}
                  />
                  <rect
                    x={z.cx - 48}
                    y={z.cy + 26}
                    width={96}
                    height={24}
                    rx={12}
                    fill={active ? '#14233C' : 'rgba(38, 31, 27, 0.72)'}
                  />
                  <text
                    x={z.cx}
                    y={z.cy + 42}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="700"
                  >
                    {z.name.split('(')[0].trim()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Zone Chips */}
        <div className="flex flex-wrap gap-1.5">
          {CHALSAEK_ZONES.map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setZoneId(z.id)}
              className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                zoneId === z.id
                  ? 'bg-[#14233C] text-white border-[#14233C]'
                  : 'bg-[#FBF8F4] text-[#4A3E37] border-[#E5DBD0]'
              }`}
            >
              {z.name}
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Color Selection */}
      <div className="rounded-3xl bg-white border border-[#E9E0D6] p-3.5 shadow-xs space-y-2.5">
        <h2 className="text-sm font-extrabold text-[#14233C]">2. 관찰된 얼굴빛 · 기색 선택</h2>
        <div className="grid grid-cols-2 gap-1.5">
          {CHALSAEK_COLORS.map((c) => {
            const active = c.id === colorId;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setColorId(c.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-left transition-all ${
                  active
                    ? 'bg-[#14233C]/6 border-[#14233C] font-bold text-[#14233C]'
                    : 'bg-[#FBF8F4] border-[#EDE4DA] text-[#4A3E37]'
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-black/15 shrink-0"
                  style={{ backgroundColor: c.swatch }}
                />
                <span className="text-xs truncate">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step 3: Luster, Tense, Aura */}
      <div className="rounded-3xl bg-white border border-[#E9E0D6] p-3.5 shadow-xs space-y-3">
        <h2 className="text-sm font-extrabold text-[#14233C]">3. 윤기 · 시제 · 분위기 체크</h2>

        {/* Luster */}
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#5C4E45] mb-1.5">
            <Droplets className="w-3.5 h-3.5 text-[#9E3B57]" />
            <span>윤기(潤氣) 유무 — 길흉 반전의 핵심</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setLuster('glossy')}
              className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                luster === 'glossy'
                  ? 'bg-[#9E3B57] text-white border-[#9E3B57]'
                  : 'bg-[#FBF8F4] text-[#5C4E45] border-[#EDE4DA]'
              }`}
            >
              윤기 있음 (촉촉·맑음)
            </button>
            <button
              type="button"
              onClick={() => setLuster('dull')}
              className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                luster === 'dull'
                  ? 'bg-[#261F1B] text-white border-[#261F1B]'
                  : 'bg-[#FBF8F4] text-[#5C4E45] border-[#EDE4DA]'
              }`}
            >
              윤기 없음 (건조·탁함)
            </button>
          </div>
        </div>

        {/* Tense */}
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#5C4E45] mb-1.5">
            <Clock className="w-3.5 h-3.5 text-[#9A6B2F]" />
            <span>피부 깊이 · 선명도 (시제 판별)</span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {(['past', 'present', 'future'] as TenseState[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTense(t)}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                  tense === t
                    ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                    : 'bg-[#FBF8F4] text-[#5C4E45] border-[#EDE4DA]'
                }`}
              >
                {TENSE_INFO[t].label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-[#7A6A60] mt-1 px-1">{tenseData.visual}</p>
        </div>

        {/* Aura */}
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#5C4E45] mb-1.5">
            <Sun className="w-3.5 h-3.5 text-[#9A6B2F]" />
            <span>주위 분위기</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setAura('warm')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                aura === 'warm'
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-[#FBF8F4] text-[#5C4E45] border-[#EDE4DA]'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>따뜻하고 빛남 (길)</span>
            </button>
            <button
              type="button"
              onClick={() => setAura('cold')}
              className={`flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                aura === 'cold'
                  ? 'bg-slate-700 text-white border-slate-700'
                  : 'bg-[#FBF8F4] text-[#5C4E45] border-[#EDE4DA]'
              }`}
            >
              <Moon className="w-3.5 h-3.5" />
              <span>쓸쓸하고 차가움 (흉)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Step 4: Live Result Card */}
      <div className="rounded-3xl bg-white border-2 border-[#14233C]/15 p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-bold text-[#7A6A60]">종합 찰색 판독 결과</span>
            <h3 className="text-base font-extrabold text-[#14233C]">
              {zone.name} · {color.name}
            </h3>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-extrabold border ${verdictStyle}`}>
            {finalVerdict}
          </span>
        </div>

        <div className="space-y-2 text-xs leading-relaxed">
          <div className="rounded-2xl bg-[#FBF8F4] border border-[#EDE4DA] p-3">
            <div className="flex items-center gap-1.5 font-bold text-[#9A6B2F] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>기색 길흉 · 윤기 판정</span>
            </div>
            <p className="text-[#3E332C]">
              {luster === 'glossy' ? color.glossyFortune : color.dullFortune}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FBF8F4] border border-[#EDE4DA] p-3">
            <div className="font-bold text-[#14233C] mb-1">
              부위({zone.domain}) &amp; 시제({tenseData.label})
            </div>
            <p className="text-[#3E332C]">{zone.interpretation}</p>
            <p className="text-[#6B5B51] mt-1">{tenseData.meaning}</p>
          </div>

          <div className="rounded-2xl bg-[#9E3B57]/5 border border-[#9E3B57]/20 p-3">
            <div className="flex items-center gap-1.5 font-bold text-[#9E3B57] mb-1">
              <HeartPulse className="w-3.5 h-3.5" />
              <span>심리 상태 · 건강 참고 신호</span>
            </div>
            <p className="text-[#3E332C]">
              <strong>성질·심리:</strong> {color.personality}
            </p>
            <p className="text-[#3E332C] mt-1">
              <strong>건강 신호:</strong> {luster === 'glossy' ? color.glossyHealth : color.dullHealth}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSaveRecord}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-[#14233C] text-white text-xs font-bold hover:bg-[#1E3356] transition-colors"
        >
          <BookmarkPlus className="w-4 h-4" />
          <span>오늘의 찰색 기록 저장하기</span>
        </button>
      </div>

      {/* Saved History */}
      {history.length > 0 && (
        <div className="rounded-3xl bg-white border border-[#E9E0D6] p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#261F1B]">최근 찰색 기록 ({history.length})</span>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-[11px] font-semibold text-[#9E3B57]"
            >
              전체 삭제
            </button>
          </div>
          <div className="space-y-1.5">
            {history.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center justify-between gap-2 bg-[#FBF8F4] border border-[#EDE4DA] rounded-xl px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="font-bold text-[#261F1B] truncate">
                    {rec.zoneName} · {rec.colorName} ({rec.luster === 'glossy' ? '윤기' : '무윤기'})
                  </div>
                  <div className="text-[11px] text-[#7A6A60]">
                    {rec.date} · {TENSE_INFO[rec.tense].label} · <strong>{rec.verdict}</strong>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setHistory((prev) => prev.filter((item) => item.id !== rec.id))}
                  className="p-1 text-[#9A8A80] hover:text-[#9E3B57]"
                  aria-label="기록 삭제"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
