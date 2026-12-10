import React, { useState } from 'react';
import { X, Trash2, CheckCircle2, Copy, Check, Sparkles } from 'lucide-react';
import { ALL_REGIONS } from '../data/faceData';

interface ChecklistModalProps {
  isOpen: boolean;
  checkedIds: string[];
  onRemoveItem: (key: string) => void;
  onClearAll: () => void;
  onOpenConsultation: () => void;
  onClose: () => void;
}

export const ChecklistModal: React.FC<ChecklistModalProps> = ({
  isOpen,
  checkedIds,
  onRemoveItem,
  onClearAll,
  onOpenConsultation,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const items = checkedIds
    .map((key) => {
      const [regionId, condition] = key.split('::');
      const region = ALL_REGIONS.find((r) => r.id === regionId);
      const symptom = region?.healthSymptoms?.find((s) => s.condition === condition);
      if (!region || !symptom) return null;
      return { key, region, symptom };
    })
    .filter((v): v is NonNullable<typeof v> => v !== null);

  const handleCopyReport = async () => {
    if (items.length === 0) return;
    const text = [
      '[명산 관상컨설팅 · 셀프 체크 리포트]',
      ...items.map(
        ({ region, symptom }, i) =>
          `${i + 1}. ${region.name} - ${symptom.condition}\n   → ${symptom.meaning}`,
      ),
      '',
      '※ 본 내용은 전통적 건강 관찰법과 관상학을 바탕으로 한 참고 정보입니다.',
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-center items-end sm:items-center">
      <div className="w-full max-w-[480px] max-h-[82vh] bg-[#FBF8F4] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        <div className="p-4 bg-white border-b border-[#EDE4DA] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#261F1B]">내 얼굴 셀프 체크 리포트</h2>
            <p className="text-xs text-[#7A6A60]">
              관찰된 증상 {items.length}건이 저장되어 있습니다
            </p>
          </div>
          <div className="flex items-center gap-1">
            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="text-xs text-[#9E3B57] font-semibold px-2.5 py-1.5 rounded-lg hover:bg-[#9E3B57]/10"
              >
                전체 비우기
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-[#7A6A60] hover:bg-[#F5EFE8]"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {items.length === 0 ? (
            <div className="text-center py-12 text-sm text-[#8A7A70]">
              아직 체크한 증상이 없습니다.
              <br />
              얼굴 부위를 눌러 해당하는 증상을 체크해 보세요.
            </div>
          ) : (
            <>
              {items.map(({ key, region, symptom }) => (
                <div
                  key={key}
                  className="bg-white border border-[#EDE4DA] rounded-2xl p-3.5 flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#9E3B57] shrink-0" />
                      <span className="text-xs font-bold text-[#9E3B57]">{region.name}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#261F1B] mt-1">{symptom.condition}</h3>
                    <p className="text-xs text-[#4A3E37] mt-1 leading-relaxed">{symptom.meaning}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(key)}
                    className="p-1.5 text-[#9A8A80] hover:text-[#9E3B57]"
                    aria-label="삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={handleCopyReport}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-2xl bg-[#14233C] text-white text-xs font-bold shadow-xs hover:bg-[#1E3356] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-300" />
                    <span>체크 리포트가 클립보드에 복사되었습니다!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>체크 리포트 텍스트 복사하기</span>
                  </>
                )}
              </button>
            </>
          )}

          {/* Consulting Info Card */}
          <div className="rounded-2xl bg-[#9A6B2F]/10 border border-[#9A6B2F]/25 p-3.5 text-xs text-[#5E401B] leading-relaxed space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-[#9A6B2F]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>명산 관상컨설팅 1:1 종합 상담 안내</span>
            </div>
            <p>
              체크하신 리포트를 바탕으로 대면·비대면 관상 컨설팅 시 얼굴 전체 조화(3정·5악·12궁)와 함께 더욱 정밀한 풀이를 받아보실 수 있습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenConsultation();
              }}
              className="w-full py-2 rounded-xl bg-[#9A6B2F] text-white font-bold text-xs hover:bg-[#825824] transition-colors"
            >
              1:1 상담 신청서 작성하기
            </button>
          </div>
        </div>

        <div className="p-3 bg-white border-t border-[#EDE4DA] text-[11px] text-[#8A7A70] text-center">
          전통적 건강 관찰법을 바탕으로 한 참고 정보입니다. 정확한 진단과 치료는 전문 의료기관을 통해 받으시기 바랍니다.
        </div>
      </div>
    </div>
  );
};
