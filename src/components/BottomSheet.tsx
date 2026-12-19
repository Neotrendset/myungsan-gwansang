import React, { useState } from 'react';
import {
  X,
  HeartPulse,
  Sparkles,
  CheckCircle2,
  Circle,
  Maximize2,
  ChevronUp,
  ChevronDown,
  Lightbulb,
} from 'lucide-react';
import { AppMode, FaceRegion } from '../types/face';
import { GlossaryText, OpenGlossaryHandler } from './iching/GlossaryText';

interface BottomSheetProps {
  region: FaceRegion | null;
  mode: AppMode;
  checkedIds: string[];
  onToggleCheck: (itemKey: string) => void;
  onClose: () => void;
  onOpenImageModal: (src: string, title: string) => void;
  onOpenGlossary?: OpenGlossaryHandler;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  region,
  mode,
  checkedIds,
  onToggleCheck,
  onClose,
  onOpenImageModal,
  onOpenGlossary,
}) => {
  const [localTab, setLocalTab] = useState<'health' | 'physiognomy'>(
    mode === 'physiognomy' ? 'physiognomy' : 'health',
  );
  const [isExpanded, setIsExpanded] = useState(false);

  // Sync localTab when parent mode changes
  React.useEffect(() => {
    setLocalTab(mode === 'physiognomy' ? 'physiognomy' : 'health');
  }, [mode, region?.id]);

  if (!region) return null;

  const hasHealth = Boolean(region.healthSymptoms && region.healthSymptoms.length > 0);
  const hasPhysiognomy = Boolean(region.physiognomyTraits && region.physiognomyTraits.length > 0);
  const activeTab: 'health' | 'physiognomy' =
    localTab === 'physiognomy' && !hasPhysiognomy
      ? 'health'
      : localTab === 'health' && !hasHealth
        ? 'physiognomy'
        : localTab;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center pointer-events-none">
      <div
        className={`pointer-events-auto w-full max-w-[480px] bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(38,31,27,0.18)] border-t border-[#E9E0D6] transition-all duration-300 flex flex-col ${
          isExpanded ? 'max-h-[86vh]' : 'max-h-[54vh]'
        }`}
      >
        {/* Drag / Expand Handle */}
        <div className="pt-2.5 pb-1 px-5 flex items-center justify-between border-b border-[#F2EBE3]">
          <button
            type="button"
            onClick={() => setIsExpanded((v) => !v)}
            className="flex items-center gap-1.5 text-xs font-medium text-[#7A6A60] py-1"
            aria-label={isExpanded ? '창 줄이기' : '창 전체 보기'}
          >
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            <span>{isExpanded ? '접기' : '크게 보기'}</span>
          </button>

          <div className="w-10 h-1 rounded-full bg-[#DED3C8]" />

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 -mr-1.5 rounded-full text-[#7A6A60] hover:bg-[#F5EFE8]"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Header Info */}
        <div className="px-5 pt-3 pb-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                {region.numberBadge && (
                  <span className="inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full text-xs font-bold text-white bg-[#9E3B57]">
                    {region.numberBadge}
                  </span>
                )}
                <h2 className="text-lg font-bold text-[#261F1B] leading-tight">{region.name}</h2>
                {region.subName && (
                  <span className="text-xs font-medium text-[#7A6A60] bg-[#F5EFE8] px-2 py-0.5 rounded-full">
                    {region.subName}
                  </span>
                )}
              </div>

              {region.healthOrgans && activeTab === 'health' && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {region.healthOrgans.map((organ) => (
                    <span
                      key={organ}
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-[#9E3B57]/10 text-[#9E3B57]"
                    >
                      #{organ}
                    </span>
                  ))}
                </div>
              )}

              {region.palace && activeTab === 'physiognomy' && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-[#9A6B2F]/12 text-[#9A6B2F]">
                    <GlossaryText text={region.palace} onOpenGlossary={onOpenGlossary} />
                  </span>
                  {region.fiveElements && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-[#F5EFE8] text-[#5C4E45]">
                      오행: {region.fiveElements}
                    </span>
                  )}
                  {region.ageRange && (
                    <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-[#F5EFE8] text-[#5C4E45]">
                      {region.ageRange}
                    </span>
                  )}
                </div>
              )}
            </div>

            {region.referenceImage && (
              <button
                type="button"
                onClick={() => onOpenImageModal(region.referenceImage!, `${region.name} 참고 도해`)}
                className="shrink-0 flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-xl bg-[#F5EFE8] text-[#4A3E37] hover:bg-[#EAE0D5]"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>도해</span>
              </button>
            )}
          </div>

          {/* Dual Mode Switcher inside sheet */}
          {hasHealth && hasPhysiognomy && (
            <div className="grid grid-cols-2 gap-1.5 mt-3 p-1 bg-[#F5EFE8] rounded-xl">
              <button
                type="button"
                onClick={() => setLocalTab('health')}
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'health'
                    ? 'bg-white text-[#9E3B57] shadow-sm'
                    : 'text-[#7A6A60]'
                }`}
              >
                <HeartPulse className="w-3.5 h-3.5" />
                <span>건강 · 내장기관</span>
              </button>
              <button
                type="button"
                onClick={() => setLocalTab('physiognomy')}
                className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'physiognomy'
                    ? 'bg-white text-[#9A6B2F] shadow-sm'
                    : 'text-[#7A6A60]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>관상 · 운세</span>
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 pb-6 space-y-3">
          {activeTab === 'health' && (
            <>
              {region.healthSummary && (
                <p className="text-sm text-[#4A3E37] bg-[#FBF8F4] border border-[#EDE4DA] rounded-2xl p-3 leading-relaxed">
                  {region.healthSummary}
                </p>
              )}

              <div className="space-y-2.5">
                {region.healthSymptoms?.map((item, idx) => {
                  const itemKey = `${region.id}::${item.condition}`;
                  const isChecked = checkedIds.includes(itemKey);
                  return (
                    <div
                      key={idx}
                      className={`rounded-2xl border p-3.5 transition-colors ${
                        isChecked
                          ? 'bg-[#9E3B57]/5 border-[#9E3B57]/40'
                          : 'bg-white border-[#EDE4DA]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#261F1B] leading-snug">
                          {item.condition}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onToggleCheck(itemKey)}
                          className={`shrink-0 flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-full border transition-colors ${
                            isChecked
                              ? 'bg-[#9E3B57] text-white border-[#9E3B57]'
                              : 'bg-[#FBF8F4] text-[#7A6A60] border-[#E0D6CB]'
                          }`}
                        >
                          {isChecked ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Circle className="w-3.5 h-3.5" />
                          )}
                          <span>{isChecked ? '체크됨' : '해당됨'}</span>
                        </button>
                      </div>

                      <p className="text-sm text-[#3E332C] mt-1.5 leading-relaxed">{item.meaning}</p>

                      {item.advice && (
                        <div className="mt-2 flex items-start gap-1.5 text-xs text-[#6B5446] bg-[#F5EFE8]/70 rounded-xl p-2.5">
                          <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#9E3B57]" />
                          <span>{item.advice}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {activeTab === 'physiognomy' && (
            <>
              {region.physiognomySummary && (
                <p className="text-sm text-[#4A3E37] bg-[#FBF8F4] border border-[#EDE4DA] rounded-2xl p-3 leading-relaxed">
                  <GlossaryText text={region.physiognomySummary} onOpenGlossary={onOpenGlossary} />
                </p>
              )}

              <div className="space-y-2.5">
                {region.physiognomyTraits?.map((trait, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#EDE4DA] bg-white p-3.5"
                  >
                    <h3 className="text-sm font-bold text-[#9A6B2F] leading-snug">
                      <GlossaryText text={trait.feature} onOpenGlossary={onOpenGlossary} />
                    </h3>
                    <p className="text-sm text-[#3E332C] mt-1.5 leading-relaxed">
                      <GlossaryText text={trait.interpretation} onOpenGlossary={onOpenGlossary} />
                    </p>
                  </div>
                ))}
              </div>

              {region.mindAdvice && (
                <div className="rounded-2xl bg-[#9A6B2F]/10 border border-[#9A6B2F]/25 p-3.5 text-xs text-[#5E401B] leading-relaxed">
                  <strong className="block mb-1 font-bold">심상(心相) 조언</strong>
                  <GlossaryText text={region.mindAdvice} onOpenGlossary={onOpenGlossary} />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
