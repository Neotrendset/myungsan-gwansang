import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookmarkPlus,
  Download,
  FileSpreadsheet,
  Loader2,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import { TRIGRAMS } from '../../data/ichingData';
import { findHexagram } from '../../utils/ichingLogic';
import {
  analyzeFaceProportions,
  FaceProportionResult,
} from '../../utils/faceProportionAnalyzer';
import { ObservationNote, TrigramId } from '../../types/iching';
import { EvidenceBadge } from './EvidenceBadge';
import { GlossaryText, OpenGlossaryHandler } from './GlossaryText';

interface Module4Props {
  onOpenGlossary?: OpenGlossaryHandler;
}

const NOTES_STORAGE_KEY = 'iching-observation-notes-v1';

export const Module4ObservationLab: React.FC<Module4Props> = ({
  onOpenGlossary,
}) => {
  // Photo proportion guide state
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [proportionResult, setProportionResult] =
    useState<FaceProportionResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Note form state
  const [subjectLabel, setSubjectLabel] = useState('관찰 대상 A');
  const [phase, setPhase] =
    useState<ObservationNote['phase']>('선천상(본괘)');
  const [upperTrigram, setUpperTrigram] = useState<TrigramId>('li');
  const [lowerTrigram, setLowerTrigram] = useState<TrigramId>('dui');
  const [changingLinesInput, setChangingLinesInput] = useState('');
  const [lightingChecked, setLightingChecked] = useState(true);
  const [expressionChecked, setExpressionChecked] = useState(true);
  const [memo, setMemo] = useState('');

  const [notes, setNotes] = useState<ObservationNote[]>(() => {
    try {
      const saved = localStorage.getItem(NOTES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  useEffect(() => {
    return () => {
      if (photoUrl) URL.revokeObjectURL(photoUrl);
    };
  }, [photoUrl]);

  const selectedHex = useMemo(
    () => findHexagram(upperTrigram, lowerTrigram),
    [upperTrigram, lowerTrigram],
  );

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (photoUrl) URL.revokeObjectURL(photoUrl);
    const nextUrl = URL.createObjectURL(file);
    setPhotoUrl(nextUrl);
    setErrorMsg(null);
    setProportionResult(null);
    setIsAnalyzing(true);

    try {
      const img = new Image();
      img.src = nextUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('이미지를 불러올 수 없습니다.'));
      });
      const res = await analyzeFaceProportions(img);
      setProportionResult(res);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : '얼굴 비율 분석 중 오류가 발생했습니다.',
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedLines = changingLinesInput
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isInteger(n) && n >= 1 && n <= 6);

    const newNote: ObservationNote = {
      id: `${Date.now()}`,
      createdAt: new Date().toLocaleString('ko-KR'),
      subjectLabel: subjectLabel.trim() || '관찰 대상',
      phase,
      upperTrigram,
      lowerTrigram,
      hexagramName: `${selectedHex.name}(${selectedHex.hanja})`,
      changingLines: parsedLines,
      lightingChecked,
      expressionChecked,
      ratios: proportionResult
        ? {
            upperRatio: proportionResult.upperRatio,
            middleRatio: proportionResult.middleRatio,
            lowerRatio: proportionResult.lowerRatio,
            symmetryScore: proportionResult.symmetryScore,
          }
        : undefined,
      memo: memo.trim(),
    };

    setNotes((prev) => [newNote, ...prev]);
    setMemo('');
    setChangingLinesInput('');
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(notes, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `iching-physiognomy-notes-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportCSV = () => {
    const header = [
      '기록일시',
      '대상',
      '구분',
      '상괘',
      '하괘',
      '64괘',
      '동효',
      '조명점검',
      '무표정점검',
      '상중하정비율',
      '좌우대칭(%)',
      '메모',
    ];
    const rows = notes.map((n) => [
      n.createdAt,
      n.subjectLabel,
      n.phase,
      n.upperTrigram,
      n.lowerTrigram,
      n.hexagramName,
      n.changingLines.join('·'),
      n.lightingChecked ? 'Y' : 'N',
      n.expressionChecked ? 'Y' : 'N',
      n.ratios
        ? `${n.ratios.upperRatio}:${n.ratios.middleRatio}:${n.ratios.lowerRatio}`
        : '',
      n.ratios ? String(n.ratios.symmetryScore) : '',
      `"${(n.memo || '').replace(/"/g, '""')}"`,
    ]);
    const csv = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `iching-physiognomy-notes-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
      {/* Left: Photo Proportion Guide */}
      <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-[#14233C]">
            <GlossaryText text="사진 비율 가이드 (삼정 · 좌우 대칭)" onOpenGlossary={onOpenGlossary} />
          </h3>
          <EvidenceBadge tag="research" />
        </div>

        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 flex items-start gap-2 text-[11px] text-emerald-950">
          <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
          <span>
            <strong>개인정보 보호:</strong> 업로드한 사진은 서버로 전송되지 않으며, 사용자 브라우저 내부에서만 얼굴 랜드마크 비율을 계산합니다.
          </span>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isAnalyzing}
          className="w-full py-2.5 px-4 rounded-xl bg-[#14233C] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#1E3356] disabled:opacity-60"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>로컬에서 얼굴 비율 분석 중...</span>
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" />
              <span>연습용 정면 사진 불러오기</span>
            </>
          )}
        </button>

        {errorMsg && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-2.5 text-xs text-rose-900">
            {errorMsg}
          </div>
        )}

        {photoUrl && (
          <div className="relative rounded-2xl overflow-hidden border border-[#E5DBD0] bg-[#FBF8F4]">
            <img src={photoUrl} alt="비율 측정 대상" className="w-full h-auto block" />
            {proportionResult && (
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                {/* 3정 기준선 */}
                <line
                  x1="10"
                  y1={proportionResult.keyPoints.foreheadTop.y * 100}
                  x2="90"
                  y2={proportionResult.keyPoints.foreheadTop.y * 100}
                  stroke="#9A6B2F"
                  strokeWidth="0.6"
                  strokeDasharray="2 1"
                />
                <line
                  x1="10"
                  y1={proportionResult.keyPoints.browCenter.y * 100}
                  x2="90"
                  y2={proportionResult.keyPoints.browCenter.y * 100}
                  stroke="#14233C"
                  strokeWidth="0.7"
                />
                <line
                  x1="10"
                  y1={proportionResult.keyPoints.noseTip.y * 100}
                  x2="90"
                  y2={proportionResult.keyPoints.noseTip.y * 100}
                  stroke="#14233C"
                  strokeWidth="0.7"
                />
                <line
                  x1="10"
                  y1={proportionResult.keyPoints.chinBottom.y * 100}
                  x2="90"
                  y2={proportionResult.keyPoints.chinBottom.y * 100}
                  stroke="#9A6B2F"
                  strokeWidth="0.6"
                  strokeDasharray="2 1"
                />
                {/* 중심선 */}
                <line
                  x1={proportionResult.keyPoints.browCenter.x * 100}
                  y1={proportionResult.keyPoints.foreheadTop.y * 100}
                  x2={proportionResult.keyPoints.chinBottom.x * 100}
                  y2={proportionResult.keyPoints.chinBottom.y * 100}
                  stroke="#9E3B57"
                  strokeWidth="0.5"
                  strokeDasharray="1.5 1.5"
                />
              </svg>
            )}
          </div>
        )}

        {proportionResult && (
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-2">
              <div className="text-[10px] text-[#7A6A60]">상정</div>
              <div className="text-sm font-extrabold text-[#14233C]">
                {proportionResult.upperRatio}%
              </div>
            </div>
            <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-2">
              <div className="text-[10px] text-[#7A6A60]">중정</div>
              <div className="text-sm font-extrabold text-[#14233C]">
                {proportionResult.middleRatio}%
              </div>
            </div>
            <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-2">
              <div className="text-[10px] text-[#7A6A60]">하정</div>
              <div className="text-sm font-extrabold text-[#14233C]">
                {proportionResult.lowerRatio}%
              </div>
            </div>
            <div className="rounded-xl bg-[#FDF6EC] border border-[#E6CFAF] p-2">
              <div className="text-[10px] text-[#8C581A]">좌우 대칭</div>
              <div className="text-sm font-extrabold text-[#8C581A]">
                {proportionResult.symmetryScore}%
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right: Time-Series Observation Notes */}
      <div className="lg:col-span-6 space-y-3">
        <form
          onSubmit={handleSaveNote}
          className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#14233C]">
              시계열 관찰 노트 기록
            </h3>
            <EvidenceBadge tag="research" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[10px] font-bold text-[#5C4E45] mb-1">
                관찰 대상 이름/별칭
              </label>
              <input
                type="text"
                value={subjectLabel}
                onChange={(e) => setSubjectLabel(e.target.value)}
                className="w-full px-2.5 py-2 rounded-xl border border-[#E5DBD0] text-base sm:text-xs bg-[#FBF8F4]"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#5C4E45] mb-1">
                관찰 단계
              </label>
              <select
                value={phase}
                onChange={(e) => setPhase(e.target.value as ObservationNote['phase'])}
                className="w-full px-2.5 py-2 rounded-xl border border-[#E5DBD0] text-base sm:text-xs bg-[#FBF8F4]"
              >
                <option value="선천상(본괘)">선천상(본괘)</option>
                <option value="후천상(변괘)">후천상(변괘)</option>
                <option value="추적 관찰">추적 관찰</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[10px] font-bold text-[#5C4E45] mb-1">상괘</label>
              <select
                value={upperTrigram}
                onChange={(e) => setUpperTrigram(e.target.value as TrigramId)}
                className="w-full px-2 py-1.5 rounded-xl border border-[#E5DBD0] text-xs bg-[#FBF8F4]"
              >
                {TRIGRAMS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.symbol} {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#5C4E45] mb-1">하괘</label>
              <select
                value={lowerTrigram}
                onChange={(e) => setLowerTrigram(e.target.value as TrigramId)}
                className="w-full px-2 py-1.5 rounded-xl border border-[#E5DBD0] text-xs bg-[#FBF8F4]"
              >
                {TRIGRAMS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.symbol} {t.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-[#5C4E45] mb-1">
                동효 (예: 2,5)
              </label>
              <input
                type="text"
                value={changingLinesInput}
                onChange={(e) => setChangingLinesInput(e.target.value)}
                placeholder="1~6 쉼표 구분"
                className="w-full px-2.5 py-1.5 rounded-xl border border-[#E5DBD0] text-base sm:text-xs bg-[#FBF8F4]"
              />
            </div>
          </div>

          <div className="text-[11px] font-bold text-[#9A6B2F] bg-[#FDF6EC] px-3 py-1.5 rounded-xl border border-[#E6CFAF]">
            선택된 괘: 제{selectedHex.number}괘 {selectedHex.name} ({selectedHex.hanja})
          </div>

          <div className="flex flex-wrap gap-3 text-[11px] text-[#4A3E37]">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={lightingChecked}
                onChange={(e) => setLightingChecked(e.target.checked)}
                className="accent-[#9A6B2F]"
              />
              <span>조명 오차 점검 완료</span>
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={expressionChecked}
                onChange={(e) => setExpressionChecked(e.target.checked)}
                className="accent-[#9A6B2F]"
              />
              <span>무표정 기준 확인 완료</span>
            </label>
          </div>

          <textarea
            rows={2}
            value={memo}
            onChange={(e) => setMemo(e.target.value)}
            placeholder="기색·형상·생활 습관 변화 메모를 남겨 보세요..."
            className="w-full px-3 py-2 rounded-xl border border-[#E5DBD0] text-base sm:text-xs bg-[#FBF8F4]"
          />

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#9A6B2F] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#825823]"
          >
            <BookmarkPlus className="w-4 h-4" />
            <span>관찰 노트에 저장</span>
          </button>
        </form>

        {/* Saved Notes + Export */}
        <div className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-extrabold text-[#14233C]">
              저장된 관찰 기록 ({notes.length})
            </h4>
            {notes.length > 0 && (
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={exportJSON}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F5EFE8] text-[#4A3E37] text-[11px] font-bold"
                >
                  <Download className="w-3 h-3" />
                  <span>JSON</span>
                </button>
                <button
                  type="button"
                  onClick={exportCSV}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F5EFE8] text-[#4A3E37] text-[11px] font-bold"
                >
                  <FileSpreadsheet className="w-3 h-3" />
                  <span>CSV</span>
                </button>
              </div>
            )}
          </div>

          {notes.length === 0 ? (
            <p className="text-xs text-[#7A6A60] py-3 text-center">
              아직 저장된 관찰 노트가 없습니다. 위 양식에서 첫 관찰을 기록해 보세요.
            </p>
          ) : (
            <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
              {notes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-extrabold text-[#14233C]">
                      {n.subjectLabel} · <span className="text-[#9A6B2F]">{n.hexagramName}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNotes((prev) => prev.filter((item) => item.id !== n.id))}
                      className="text-[#8A7A70] hover:text-rose-600 p-1"
                      aria-label="기록 삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-[10px] text-[#7A6A60]">
                    {n.createdAt} · {n.phase}
                    {n.changingLines.length > 0 && ` · 동효 ${n.changingLines.join(',')}`}
                    {n.ratios &&
                      ` · 삼정 ${n.ratios.upperRatio}:${n.ratios.middleRatio}:${n.ratios.lowerRatio} (대칭 ${n.ratios.symmetryScore}%)`}
                  </div>
                  {n.memo && <p className="text-[11px] text-[#4A3E37]">{n.memo}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
