import React from 'react';
import { X, Trash2, CheckCircle2 } from 'lucide-react';
import { ALL_REGIONS } from '../data/faceData';

interface ChecklistModalProps {
  isOpen: boolean;
  checkedIds: string[];
  onRemoveItem: (key: string) => void;
  onClearAll: () => void;
  onClose: () => void;
}

export const ChecklistModal: React.FC<ChecklistModalProps> = ({
  isOpen,
  checkedIds,
  onRemoveItem,
  onClearAll,
  onClose,
}) => {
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
            items.map(({ key, region, symptom }) => (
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
            ))
          )}
        </div>

        <div className="p-3 bg-white border-t border-[#EDE4DA] text-[11px] text-[#8A7A70] text-center">
          전통적 건강 관찰법을 바탕으로 한 참고 정보입니다. 정확한 진단과 치료는 전문 의료기관을 통해 받으시기 바랍니다.
        </div>
      </div>
    </div>
  );
};
