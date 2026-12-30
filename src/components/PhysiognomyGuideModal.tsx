import React, { useEffect, useRef, useState } from 'react';
import { X, Compass, Layers, ShieldAlert, Hand } from 'lucide-react';
import {
  FIVE_ELEMENTS,
  THREE_JUNG,
  FOUR_DOK,
  HAND_SHAPE_TITLE,
  HAND_SHAPE_INTRO,
  HAND_SHAPES,
} from '../data/physiognomyGuideData';

interface PhysiognomyGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** 검색에서 열 때 바로 보여 줄 손 모양 항목. 바뀌면 key로 다시 마운트한다. */
  handSectionId?: string | null;
}

type GuideTab = 'five' | 'three' | 'four' | 'hand';

export const PhysiognomyGuideModal: React.FC<PhysiognomyGuideModalProps> = ({
  isOpen,
  onClose,
  handSectionId = null,
}) => {
  const [tab, setTab] = useState<GuideTab>(handSectionId ? 'hand' : 'five');
  const targetRef = useRef<HTMLDivElement>(null);
  const [selectedElementId, setSelectedElementId] = useState<string>('wood');

  useEffect(() => {
    if (isOpen && handSectionId) targetRef.current?.scrollIntoView({ block: 'start' });
  }, [isOpen, handSectionId]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-center items-end sm:items-center">
      <div className="w-full max-w-[480px] max-h-[85vh] bg-[#FBF8F4] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        <div className="p-4 bg-white border-b border-[#EDE4DA] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#14233C]">명산 관상 도감</h2>
            <p className="text-xs text-[#7A6A60]">오행 5형 · 3정(초/중/말년) · 4독 · 손 모양 종합 가이드</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#7A6A60] hover:bg-[#F5EFE8]"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 min-[420px]:grid-cols-4 gap-1.5 p-2.5 bg-white border-b border-[#EDE4DA]">
          <button
            type="button"
            onClick={() => setTab('five')}
            className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'five' ? 'bg-[#9A6B2F] text-white' : 'bg-[#F5EFE8] text-[#6B5B51]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>오행 5형</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('three')}
            className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'three' ? 'bg-[#9A6B2F] text-white' : 'bg-[#F5EFE8] text-[#6B5B51]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>3정 (三停)</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('four')}
            className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'four' ? 'bg-[#9A6B2F] text-white' : 'bg-[#F5EFE8] text-[#6B5B51]'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>4독 (四毒)</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('hand')}
            className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold transition-all ${
              tab === 'hand' ? 'bg-[#9A6B2F] text-white' : 'bg-[#F5EFE8] text-[#6B5B51]'
            }`}
          >
            <Hand className="w-3.5 h-3.5" />
            <span>손 모양</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {tab === 'five' && (
            <>
              <p className="text-xs text-[#5C4E45] bg-white border border-[#EDE4DA] rounded-2xl p-3 leading-relaxed">
                음양오행(木·火·土·金·水) 사상에 따라 사람의 얼굴형과 체격·기질을 다섯 가지 유형으로 나누어 살핍니다. 내 얼굴형에 가장 가까운 유형을 눌러보세요.
              </p>
              <div className="flex flex-wrap gap-1.5">
                {FIVE_ELEMENTS.map((el) => (
                  <button
                    key={el.id}
                    type="button"
                    onClick={() => setSelectedElementId(el.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                      selectedElementId === el.id
                        ? 'bg-[#14233C] text-white border-[#14233C]'
                        : 'bg-white text-[#4A3E37] border-[#E5DBD0]'
                    }`}
                  >
                    {el.name}
                  </button>
                ))}
              </div>
              {FIVE_ELEMENTS.filter((el) => el.id === selectedElementId).map((el) => (
                <div key={el.id} className={`rounded-2xl border p-4 space-y-2 ${el.colorClass}`}>
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-extrabold">{el.name}</h3>
                    <span className="text-lg font-black opacity-40">{el.hanja}</span>
                  </div>
                  <div className="text-xs space-y-1.5 leading-relaxed">
                    <p><strong>얼굴형:</strong> {el.faceShape}</p>
                    <p><strong>체형·기운:</strong> {el.bodyAndAura}</p>
                    <p><strong>성격·적성:</strong> {el.personality}</p>
                    <p><strong>상극 주의:</strong> {el.caution}</p>
                  </div>
                </div>
              ))}
            </>
          )}

          {tab === 'three' && (
            <>
              <p className="text-xs text-[#5C4E45] bg-white border border-[#EDE4DA] rounded-2xl p-3 leading-relaxed">
                얼굴을 위·중·아래 세 등분으로 나누어 초년·중년·말년의 균형을 살핍니다. 세 부위의 길이가 고르고 조화로울수록 인생의 흐름이 안정적입니다.
              </p>
              {THREE_JUNG.map((item) => (
                <div key={item.id} className="bg-white border border-[#EDE4DA] rounded-2xl p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#9A6B2F]">{item.name}</h3>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F5EFE8] text-[#5C4E45]">
                      {item.area} · {item.age}
                    </span>
                  </div>
                  <p className="text-xs text-[#3E332C] leading-relaxed">
                    <strong>의미:</strong> {item.meaning}
                  </p>
                  <div className="grid grid-cols-1 gap-1 pt-1 text-[11px]">
                    <p className="text-emerald-800 bg-emerald-50 rounded-lg px-2.5 py-1.5">
                      <strong>좋은 형태:</strong> {item.good}
                    </p>
                    <p className="text-rose-800 bg-rose-50 rounded-lg px-2.5 py-1.5">
                      <strong>아쉬운 형태:</strong> {item.bad}
                    </p>
                  </div>
                </div>
              ))}
            </>
          )}

          {tab === 'four' && (
            <>
              <p className="text-xs text-[#5C4E45] bg-white border border-[#EDE4DA] rounded-2xl p-3 leading-relaxed">
                4독(四毒)은 성격과 운세에 부정적 영향을 줄 수 있는 네 가지 상을 말합니다. 자신의 약점을 알고 마음가짐과 생활습관을 바르게 하면 흉한 기운을 줄이고 좋은 운을 만들 수 있습니다.
              </p>
              {FOUR_DOK.map((dok) => (
                <div key={dok.name} className="bg-white border border-[#EDE4DA] rounded-2xl p-3.5 space-y-1">
                  <h3 className="text-sm font-bold text-[#9E3B57]">{dok.name}</h3>
                  <p className="text-xs font-semibold text-[#261F1B]">{dok.feature}</p>
                  <p className="text-xs text-[#4A3E37] leading-relaxed">{dok.effect}</p>
                </div>
              ))}
            </>
          )}

          {tab === 'hand' && (
            <>
              <div className="bg-white border border-[#EDE4DA] rounded-2xl p-3 space-y-1.5">
                <h3 className="text-sm font-bold text-[#14233C]">{HAND_SHAPE_TITLE}</h3>
                {HAND_SHAPE_INTRO.map((text) => (
                  <p key={text} className="text-xs text-[#5C4E45] leading-relaxed">{text}</p>
                ))}
              </div>
              {HAND_SHAPES.map((section) => (
                <div
                  key={section.id}
                  ref={section.id === handSectionId ? targetRef : undefined}
                  className={`bg-white border rounded-2xl p-3.5 space-y-2 scroll-mt-4 ${
                    section.id === handSectionId ? 'border-[#9A6B2F]' : 'border-[#EDE4DA]'
                  }`}
                >
                  <h4 className="text-sm font-bold text-[#9A6B2F]">{section.title}</h4>
                  {section.paragraphs.map((text) => (
                    <p key={text} className="text-xs text-[#3E332C] leading-relaxed">{text}</p>
                  ))}
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
