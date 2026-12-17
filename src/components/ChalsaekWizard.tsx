import React, { useState, useEffect, useRef } from 'react';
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
  Camera,
  Upload,
  RotateCcw,
  Wand2,
  Loader2,
  ShieldCheck,
  Copy,
  Check,
  Download,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import {
  CHALSAEK_ZONES,
  CHALSAEK_COLORS,
  TENSE_INFO,
  LusterState,
  TenseState,
  AuraState,
} from '../data/chalsaekData';
import { analyzeFaceImage, FaceAnalysisResult } from '../utils/faceVisionAnalyzer';
import { GlossaryText, OpenGlossaryHandler } from './iching/GlossaryText';

interface ChalsaekRecord {
  id: string;
  date: string;
  zoneName: string;
  colorName: string;
  luster: LusterState;
  lusterScore?: number;
  tense: TenseState;
  verdict: string;
}

const HISTORY_KEY = 'chalsaek-history-v1';

interface ChalsaekWizardProps {
  onOpenGlossary?: OpenGlossaryHandler;
}

export const ChalsaekWizard: React.FC<ChalsaekWizardProps> = ({
  onOpenGlossary,
}) => {
  const [zoneId, setZoneId] = useState<string>('myeonggung');
  const [colorId, setColorId] = useState<string>('yellow');
  const [luster, setLuster] = useState<LusterState>('glossy');
  const [tense, setTense] = useState<TenseState>('present');
  const [aura, setAura] = useState<AuraState>('warm');

  // Photo/Camera AI analysis states
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [autoWB, setAutoWB] = useState<boolean>(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<FaceAnalysisResult | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const uploadInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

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

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  const runAnalysis = async (url: string, wb: boolean) => {
    setAnalysisError(null);
    setIsAnalyzing(true);
    try {
      const img = new Image();
      img.src = url;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('이미지를 불러올 수 없습니다.'));
      });
      const res = await analyzeFaceImage(img, { autoWhiteBalance: wb });
      setAnalysisResult(res);
      const matched = res.rois.find((r) => r.zoneId === zoneId) ?? res.rois[0];
      if (matched) {
        setZoneId(matched.zoneId);
        setColorId(matched.suggestedColorId);
        setLuster(matched.suggestedLuster);
      }
    } catch (err) {
      setAnalysisError(
        err instanceof Error ? err.message : '얼굴 분석 중 오류가 발생했습니다.',
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    const nextUrl = URL.createObjectURL(file);
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(nextUrl);
    setAnalysisResult(null);
    await runAnalysis(nextUrl, autoWB);
  };

  const handleToggleAutoWB = async () => {
    const nextWB = !autoWB;
    setAutoWB(nextWB);
    if (photoUrl) {
      await runAnalysis(photoUrl, nextWB);
    }
  };

  const handleResetPhoto = () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    setPhotoUrl(null);
    setAnalysisResult(null);
    setAnalysisError(null);
  };

  const zone = CHALSAEK_ZONES.find((z) => z.id === zoneId) ?? CHALSAEK_ZONES[0];
  const color = CHALSAEK_COLORS.find((c) => c.id === colorId) ?? CHALSAEK_COLORS[0];
  const tenseData = TENSE_INFO[tense];
  const activeRoi = analysisResult?.rois.find((r) => r.zoneId === zoneId) ?? null;
  const activeRoiSuggestedColor = activeRoi
    ? CHALSAEK_COLORS.find((c) => c.id === activeRoi.suggestedColorId)
    : null;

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
      lusterScore: activeRoi ? activeRoi.lusterScore : luster === 'glossy' ? 75 : 35,
      tense,
      verdict: finalVerdict,
    };
    setHistory((prev) => [newRec, ...prev].slice(0, 15));
  };

  const handleCopyAllSummary = async () => {
    if (!analysisResult) return;
    const now = new Date();
    const lines = analysisResult.rois.map((roi) => {
      const z = CHALSAEK_ZONES.find((item) => item.id === roi.zoneId);
      const c = CHALSAEK_COLORS.find((item) => item.id === roi.suggestedColorId);
      const v = c ? (roi.suggestedLuster === 'glossy' ? c.glossyVerdict : c.dullVerdict) : '주의';
      return `- ${z?.name ?? roi.zoneId}: ${c?.name ?? '-'} / ${roi.suggestedLuster === 'glossy' ? '윤기 있음' : '윤기 없음'}(${roi.lusterScore}점) → ${v}`;
    });
    const text = [
      `[명산 관상컨설팅 · 6개 부위 기색·찰색 종합 리포트]`,
      `일시: ${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      ...lines,
      '',
      '※ 본 결과는 전통 찰색 관찰법에 따른 참고용 보조 지표입니다.',
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownloadReportPng = () => {
    if (!analysisResult) return;
    const w = 720;
    const h = 680;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = '#FBF8F4';
    ctx.fillRect(0, 0, w, h);

    // Top Header Banner
    ctx.fillStyle = '#14233C';
    ctx.fillRect(0, 0, w, 96);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('명산 관상컨설팅 · 기색·찰색 종합 리포트', 36, 48);
    ctx.fillStyle = '#D6C7B2';
    ctx.font = '15px sans-serif';
    const now = new Date();
    ctx.fillText(
      `측정 일시: ${now.getFullYear()}.${now.getMonth() + 1}.${now.getDate()} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')} · ${analysisResult.whiteBalanceApplied ? '조명 자동 보정 적용' : '원본 조명'}`,
      36,
      76,
    );

    // Rows for 6 ROIs
    let y = 132;
    analysisResult.rois.forEach((roi) => {
      const z = CHALSAEK_ZONES.find((item) => item.id === roi.zoneId);
      const c = CHALSAEK_COLORS.find((item) => item.id === roi.suggestedColorId);
      const verdict = c ? (roi.suggestedLuster === 'glossy' ? c.glossyVerdict : c.dullVerdict) : '주의';

      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = '#E5DBD0';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(32, y, w - 64, 72, 16);
      ctx.fill();
      ctx.stroke();

      // Sampled RGB dot
      ctx.fillStyle = `rgb(${roi.rgb[0]}, ${roi.rgb[1]}, ${roi.rgb[2]})`;
      ctx.beginPath();
      ctx.arc(64, y + 36, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.stroke();

      // Zone name & color
      ctx.fillStyle = '#14233C';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(z?.name ?? roi.zoneId, 94, y + 30);

      ctx.fillStyle = '#5C4E45';
      ctx.font = '14px sans-serif';
      ctx.fillText(
        `${c?.name ?? '-'}  |  ${roi.suggestedLuster === 'glossy' ? '윤기 있음' : '윤기 없음'} (${roi.lusterScore}/100)`,
        94,
        y + 54,
      );

      // Verdict pill
      ctx.fillStyle =
        verdict === '길조' ? '#D1FAE5' : verdict === '주의' ? '#FEF3C7' : '#FFE4E6';
      ctx.beginPath();
      ctx.roundRect(w - 134, y + 18, 82, 36, 18);
      ctx.fill();

      ctx.fillStyle =
        verdict === '길조' ? '#065F46' : verdict === '주의' ? '#92400E' : '#9F1239';
      ctx.font = 'bold 15px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(verdict, w - 93, y + 42);
      ctx.textAlign = 'left';

      y += 84;
    });

    // Footer
    ctx.fillStyle = '#7A6A60';
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      '© 2026 명산 관상컨설팅 · 본 결과는 전통 찰색 관찰법에 따른 참고 정보입니다.',
      w / 2,
      h - 22,
    );

    const link = document.createElement('a');
    link.download = `myungsan-chalsaek-${now.getTime()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-3.5">
      {/* Step 1: Zone Selector + On-Device Photo/Camera Analyzer */}
      <div className="rounded-3xl bg-white border border-[#E9E0D6] p-3.5 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-extrabold text-[#14233C] flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-[#9E3B57]" />
              <span>1. 기색·찰색 부위 &amp; 사진 분석</span>
            </h2>
            <p className="text-[11px] text-[#7A6A60] mt-0.5">
              내 얼굴 사진을 올리거나 기본 도해에서 부위를 선택하세요
            </p>
          </div>
          <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F5EFE8] text-[#5C4E45]">
            {zone.name}
          </span>
        </div>

        {/* Camera / Upload Controls */}
        <div className="grid grid-cols-2 gap-1.5">
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="user"
            onChange={handleFileSelected}
            className="hidden"
          />
          <input
            ref={uploadInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelected}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => cameraInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#14233C] text-white text-xs font-bold hover:bg-[#1E3356] transition-colors"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>카메라 촬영</span>
          </button>
          <button
            type="button"
            onClick={() => uploadInputRef.current?.click()}
            className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#F5EFE8] text-[#261F1B] border border-[#E5DBD0] text-xs font-bold hover:bg-[#EDE4DA] transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>사진 불러오기</span>
          </button>
        </div>

        {/* White Balance Toggle & Privacy Note */}
        <div className="flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1 text-[10px] text-[#7A6A60]">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
            <span>기기 내 안전 분석 (서버 미전송)</span>
          </div>
          <button
            type="button"
            onClick={handleToggleAutoWB}
            className={`text-[10px] font-bold px-2.5 py-1 rounded-full border transition-colors ${
              autoWB
                ? 'bg-[#14233C] text-white border-[#14233C]'
                : 'bg-[#F5EFE8] text-[#6B5B51] border-[#E5DBD0]'
            }`}
          >
            조명 보정 {autoWB ? 'ON' : 'OFF'}
          </button>
        </div>

        {/* Face Canvas: Either User Photo with AI Landmarks OR Default Face Map */}
        {photoUrl ? (
          <div className="space-y-2.5">
            <div className="relative w-full max-w-[300px] mx-auto overflow-hidden rounded-2xl border border-[#EDE4DA] bg-[#FBF8F4]">
              <img src={photoUrl} alt="업로드된 얼굴 사진" className="w-full h-auto block" />

              {isAnalyzing && (
                <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px] flex flex-col items-center justify-center text-white gap-2 p-4 text-center">
                  <Loader2 className="w-7 h-7 animate-spin" />
                  <span className="text-xs font-bold">
                    얼굴 부위와 색·윤기를 분석하고 있습니다...
                  </span>
                </div>
              )}

              {analysisResult && (
                <svg
                  viewBox={`0 0 ${analysisResult.width} ${analysisResult.height}`}
                  className="absolute inset-0 w-full h-full"
                >
                  {analysisResult.rois.map((roi) => {
                    const active = roi.zoneId === zoneId;
                    const zoneMeta = CHALSAEK_ZONES.find((z) => z.id === roi.zoneId);
                    const cx = roi.x * analysisResult.width;
                    const cy = roi.y * analysisResult.height;
                    const rBase = Math.max(
                      14,
                      Math.min(analysisResult.width, analysisResult.height) * 0.045,
                    );
                    return (
                      <g
                        key={roi.zoneId}
                        onClick={() => setZoneId(roi.zoneId)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={cx}
                          cy={cy}
                          r={active ? rBase * 1.25 : rBase}
                          fill={active ? 'rgba(20, 35, 60, 0.28)' : 'rgba(158, 59, 87, 0.14)'}
                          stroke={active ? '#14233C' : '#FFFFFF'}
                          strokeWidth={active ? 3.5 : 2}
                        />
                        {zoneMeta && (
                          <text
                            x={cx}
                            y={cy + rBase + 14}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            stroke="#14233C"
                            strokeWidth={3}
                            paintOrder="stroke"
                            fontSize="12"
                            fontWeight="700"
                          >
                            {zoneMeta.name.split('(')[0].trim()}
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
              )}
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleResetPhoto}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7A6A60] px-2.5 py-1 rounded-full bg-[#F5EFE8] hover:text-[#261F1B]"
              >
                <RotateCcw className="w-3 h-3" />
                <span>기본 도해로 돌아가기</span>
              </button>
            </div>

            {analysisError && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-800 text-center">
                {analysisError}
              </div>
            )}

            {activeRoi && activeRoiSuggestedColor && (
              <div className="rounded-2xl bg-[#14233C]/5 border border-[#14233C]/15 p-3 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-5 h-5 rounded-full border border-black/20 shrink-0"
                      style={{
                        backgroundColor: `rgb(${activeRoi.rgb[0]}, ${activeRoi.rgb[1]}, ${activeRoi.rgb[2]})`,
                      }}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#14233C] truncate">
                        AI 보조 관찰: {activeRoiSuggestedColor.name} ·{' '}
                        {activeRoi.suggestedLuster === 'glossy' ? '윤기 있음' : '윤기 없음'}
                      </div>
                      <div className="text-[11px] text-[#5C4E45] truncate">
                        윤기 지수 {activeRoi.lusterScore}/100 · {activeRoi.note}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setColorId(activeRoi.suggestedColorId);
                      setLuster(activeRoi.suggestedLuster);
                    }}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#14233C] text-white text-[11px] font-bold"
                  >
                    <Wand2 className="w-3 h-3" />
                    <span>적용</span>
                  </button>
                </div>
              </div>
            )}

            {/* 6-Zone Summary Table + Copy / PNG Export */}
            {analysisResult && (
              <div className="rounded-2xl bg-[#FBF8F4] border border-[#E5DBD0] p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#14233C]">
                    6개 부위 한눈에 종합 리포트
                  </span>
                  <span className="text-[10px] font-semibold text-[#7A6A60]">
                    행 터치 시 바로 적용
                  </span>
                </div>

                <div className="space-y-1">
                  {analysisResult.rois.map((roi) => {
                    const z = CHALSAEK_ZONES.find((item) => item.id === roi.zoneId);
                    const c = CHALSAEK_COLORS.find((item) => item.id === roi.suggestedColorId);
                    const v = c
                      ? roi.suggestedLuster === 'glossy'
                        ? c.glossyVerdict
                        : c.dullVerdict
                      : '주의';
                    const isRowActive = roi.zoneId === zoneId;
                    return (
                      <button
                        key={roi.zoneId}
                        type="button"
                        onClick={() => {
                          setZoneId(roi.zoneId);
                          setColorId(roi.suggestedColorId);
                          setLuster(roi.suggestedLuster);
                        }}
                        className={`w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border text-left transition-all ${
                          isRowActive
                            ? 'bg-white border-[#14233C] shadow-2xs'
                            : 'bg-white/70 border-[#EDE4DA]'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                            style={{
                              backgroundColor: `rgb(${roi.rgb[0]}, ${roi.rgb[1]}, ${roi.rgb[2]})`,
                            }}
                          />
                          <div className="min-w-0">
                            <span className="text-xs font-bold text-[#261F1B]">
                              {z?.name.split('(')[0].trim()}
                            </span>
                            <span className="text-[11px] text-[#7A6A60] ml-1.5">
                              {c?.name.split('(')[0].trim()} · 윤기 {roi.lusterScore}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            v === '길조'
                              ? 'bg-emerald-100 text-emerald-800'
                              : v === '주의'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {v}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={handleCopyAllSummary}
                    className="flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-white border border-[#E5DBD0] text-[11px] font-bold text-[#261F1B] hover:border-[#14233C]"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>복사됨!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>종합 텍스트 복사</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadReportPng}
                    className="flex items-center justify-center gap-1 py-2 px-2.5 rounded-xl bg-[#14233C] text-white text-[11px] font-bold hover:bg-[#1E3356]"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>결과지(PNG) 저장</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Default Mini Clickable Face */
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
        )}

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
              <GlossaryText
                text={luster === 'glossy' ? color.glossyFortune : color.dullFortune}
                onOpenGlossary={onOpenGlossary}
              />
            </p>
          </div>

          <div className="rounded-2xl bg-[#FBF8F4] border border-[#EDE4DA] p-3">
            <div className="font-bold text-[#14233C] mb-1">
              부위({zone.domain}) &amp; 시제({tenseData.label})
            </div>
            <p className="text-[#3E332C]">
              <GlossaryText text={zone.interpretation} onOpenGlossary={onOpenGlossary} />
            </p>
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

      {/* Saved History with Trend Tracking */}
      {history.length > 0 && (
        <div className="rounded-3xl bg-white border border-[#E9E0D6] p-3.5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#261F1B]">
              최근 찰색 기록 및 변화 추이 ({history.length})
            </span>
            <button
              type="button"
              onClick={() => setHistory([])}
              className="text-[11px] font-semibold text-[#9E3B57]"
            >
              전체 삭제
            </button>
          </div>
          <div className="space-y-1.5">
            {history.map((rec, idx) => {
              const prevSameZone = history
                .slice(idx + 1)
                .find((item) => item.zoneName === rec.zoneName && item.lusterScore !== undefined);
              const delta =
                rec.lusterScore !== undefined && prevSameZone?.lusterScore !== undefined
                  ? rec.lusterScore - prevSameZone.lusterScore
                  : null;

              return (
                <div
                  key={rec.id}
                  className="flex items-center justify-between gap-2 bg-[#FBF8F4] border border-[#EDE4DA] rounded-xl px-3 py-2 text-xs"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-[#261F1B] truncate">
                        {rec.zoneName} · {rec.colorName} (
                        {rec.luster === 'glossy' ? '윤기' : '무윤기'})
                      </span>
                      {delta !== null && delta !== 0 && (
                        <span
                          className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                            delta > 0
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {delta > 0 ? (
                            <TrendingUp className="w-3 h-3" />
                          ) : (
                            <TrendingDown className="w-3 h-3" />
                          )}
                          <span>
                            윤기 {delta > 0 ? `+${delta}` : delta}
                          </span>
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-[#7A6A60]">
                      {rec.date} · {TENSE_INFO[rec.tense].label} · <strong>{rec.verdict}</strong>
                      {rec.lusterScore !== undefined && ` · 윤기 ${rec.lusterScore}점`}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setHistory((prev) => prev.filter((item) => item.id !== rec.id))
                    }
                    className="p-1 text-[#9A8A80] hover:text-[#9E3B57]"
                    aria-label="기록 삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
