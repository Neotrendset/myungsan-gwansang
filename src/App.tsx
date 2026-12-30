import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import {
  HeartPulse,
  Sparkles,
  Search,
  ClipboardCheck,
  X,
  Info,
  Calendar,
  Minus,
  Plus,
  BookMarked,
  Layers,
  Eye,
  MessageCircle,
  Compass,
  BookA,
} from 'lucide-react';
import { AppMode, FaceRegion, SubViewType } from './types/face';
import {
  HEALTH_REGIONS,
  EYE_SUB_REGIONS,
  TONGUE_SUB_REGIONS,
  EAR_SUB_REGIONS,
  NAIL_SUB_REGIONS,
  YUNYEONDO_AGES,
  ALL_REGIONS,
  VIEW_CONFIG,
} from './data/faceData';
import { InteractiveFaceMap } from './components/InteractiveFaceMap';
import { BottomSheet } from './components/BottomSheet';
import { SearchModal } from './components/SearchModal';
import { ChecklistModal } from './components/ChecklistModal';
import { PhysiognomyGuideModal } from './components/PhysiognomyGuideModal';
import { GlossaryView } from './components/iching/GlossaryView';
import { ConsultationModal } from './components/ConsultationModal';

const ChalsaekWizard = lazy(() =>
  import('./components/ChalsaekWizard').then((m) => ({ default: m.ChalsaekWizard })),
);
const IChingLearningApp = lazy(() =>
  import('./components/iching/IChingLearningApp').then((m) => ({
    default: m.IChingLearningApp,
  })),
);

const SUB_VIEWS: { id: SubViewType; label: string }[] = [
  { id: 'face', label: '정면 얼굴' },
  { id: 'eye', label: '눈 정밀' },
  { id: 'tongue', label: '혀 구역' },
  { id: 'ear', label: '귀 관찰' },
  { id: 'nail', label: '손톱 관찰' },
];

const STORAGE_KEY = 'face-diagnosis-checked-v1';

export function App() {
  const [mode, setMode] = useState<AppMode>('health');
  const [subView, setSubView] = useState<SubViewType>('face');
  const [selectedRegion, setSelectedRegion] = useState<FaceRegion | null>(null);
  const [highlightedRegionId, setHighlightedRegionId] = useState<string | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [showThreeJung, setShowThreeJung] = useState(false);
  const [yunyeondoAge, setYunyeondoAge] = useState<number>(35);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isChecklistOpen, setIsChecklistOpen] = useState(false);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [guideHandSectionId, setGuideHandSectionId] = useState<string | null>(null);
  const [isGlobalGlossaryOpen, setIsGlobalGlossaryOpen] = useState(false);
  const [globalGlossaryTermId, setGlobalGlossaryTermId] = useState('geunchwijusin');
  const [isConsultOpen, setIsConsultOpen] = useState(false);
  const [imageModal, setImageModal] = useState<{ src: string; title: string } | null>(null);

  const handleOpenGlobalGlossary = (termId: string) => {
    setGlobalGlossaryTermId(termId);
    setIsGlobalGlossaryOpen(true);
  };

  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedIds]);

  const currentRegions = useMemo(() => {
    switch (subView) {
      case 'eye':
        return EYE_SUB_REGIONS;
      case 'tongue':
        return TONGUE_SUB_REGIONS;
      case 'ear':
        return EAR_SUB_REGIONS;
      case 'nail':
        return NAIL_SUB_REGIONS;
      case 'face':
      default:
        return HEALTH_REGIONS;
    }
  }, [subView]);

  const currentAgeMapping = useMemo(() => {
    return (
      YUNYEONDO_AGES.find(
        (m) => yunyeondoAge >= m.minAge && yunyeondoAge <= m.maxAge,
      ) ?? YUNYEONDO_AGES[0]
    );
  }, [yunyeondoAge]);

  const handleAgeChange = (nextAge: number) => {
    const clamped = Math.max(1, Math.min(75, nextAge));
    setYunyeondoAge(clamped);
    const mapping = YUNYEONDO_AGES.find(
      (m) => clamped >= m.minAge && clamped <= m.maxAge,
    );
    if (mapping) {
      setHighlightedRegionId(mapping.regionId);
    }
  };

  const handleOpenAgeRegion = () => {
    const target = HEALTH_REGIONS.find((r) => r.id === currentAgeMapping.regionId);
    if (target) {
      setSelectedRegion(target);
      setHighlightedRegionId(target.id);
    }
  };

  const handleToggleCheck = (itemKey: string) => {
    setCheckedIds((prev) =>
      prev.includes(itemKey) ? prev.filter((k) => k !== itemKey) : [...prev, itemKey],
    );
  };

  const handleSelectFromSearch = (region: FaceRegion) => {
    setSubView(region.view);
    setSelectedRegion(region);
    setHighlightedRegionId(region.id);
    setIsZoomed(false);
  };

  const viewInfo = VIEW_CONFIG[subView];
  const activeMapRegionId = selectedRegion?.id ?? highlightedRegionId;

  return (
    <div className="min-h-dvh bg-[#FBF8F4] text-[#261F1B] flex flex-col items-center">
      <div
        className={`w-full min-h-dvh flex flex-col relative pb-24 transition-all ${
          mode === 'iching' ? 'max-w-5xl' : 'max-w-[480px]'
        }`}
      >
        {/* Sticky Top Header */}
        <header className="sticky top-0 z-30 bg-[#FBF8F4]/95 backdrop-blur-md border-b border-[#EDE4DA] px-4 pt-3 pb-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <img
                  src="/images/logo.png"
                  alt="명산 관상컨설팅 로고"
                  className="h-7 w-auto object-contain mix-blend-multiply shrink-0"
                />
                <h1 className="text-sm font-extrabold tracking-tight text-[#14233C] truncate">
                  명산 관상컨설팅
                </h1>
              </div>
              <p className="text-[11px] text-[#7A6A60] mt-0.5 truncate">
                {mode === 'chalsaek'
                  ? '윤기·시제·색채로 오늘의 기색과 찰색을 판독합니다'
                  : mode === 'iching'
                    ? '주역 음양·팔괘·64괘와 고전 관상학을 연결해 학습합니다'
                    : viewInfo.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsGlobalGlossaryOpen(true)}
                className="flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-[#E5DBD0] text-xs font-semibold text-[#14233C] hover:border-[#14233C]/40"
                aria-label="용어사전"
              >
                <BookA className="w-4 h-4" />
                <span className="hidden sm:inline">사전</span>
              </button>
              <button
                type="button"
                onClick={() => setIsGuideOpen(true)}
                className="flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-[#E5DBD0] text-xs font-semibold text-[#9A6B2F] hover:border-[#9A6B2F]/50"
                aria-label="관상 도감"
              >
                <BookMarked className="w-4 h-4" />
                <span className="hidden sm:inline">도감</span>
              </button>
              <button
                type="button"
                onClick={() => setIsChecklistOpen(true)}
                className="relative flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white border border-[#E5DBD0] text-xs font-semibold text-[#4A3E37] hover:border-[#9E3B57]/50"
                aria-label="내 체크 리포트"
              >
                <ClipboardCheck className="w-4 h-4 text-[#9E3B57]" />
                {checkedIds.length > 0 && (
                  <span className="inline-flex items-center justify-center min-w-4 h-4 px-1 rounded-full bg-[#9E3B57] text-white text-[10px] font-bold">
                    {checkedIds.length}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                className="p-2 rounded-xl bg-white border border-[#E5DBD0] text-[#4A3E37] hover:border-[#9E3B57]/50"
                aria-label="증상 및 부위 검색"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="grid grid-cols-4 gap-1 mt-2.5 p-1 bg-[#EFE7DD] rounded-2xl">
            <button
              type="button"
              onClick={() => {
                setMode('health');
                setHighlightedRegionId(null);
              }}
              className={`flex items-center justify-center gap-0.5 sm:gap-1 py-2 px-1 rounded-xl text-[10px] sm:text-[11px] font-bold transition-all ${
                mode === 'health'
                  ? 'bg-white text-[#9E3B57] shadow-sm'
                  : 'text-[#7A6A60]'
              }`}
            >
              <HeartPulse className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">건강 · 장기</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('physiognomy');
                setSelectedRegion(null);
              }}
              className={`flex items-center justify-center gap-0.5 sm:gap-1 py-2 px-1 rounded-xl text-[10px] sm:text-[11px] font-bold transition-all ${
                mode === 'physiognomy'
                  ? 'bg-white text-[#9A6B2F] shadow-sm'
                  : 'text-[#7A6A60]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">관상 · 운세</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('chalsaek');
                setSelectedRegion(null);
                setHighlightedRegionId(null);
              }}
              className={`flex items-center justify-center gap-0.5 sm:gap-1 py-2 px-1 rounded-xl text-[10px] sm:text-[11px] font-bold transition-all ${
                mode === 'chalsaek'
                  ? 'bg-white text-[#14233C] shadow-sm'
                  : 'text-[#7A6A60]'
              }`}
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">기색 · 찰색</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('iching');
                setSelectedRegion(null);
                setHighlightedRegionId(null);
              }}
              className={`flex items-center justify-center gap-0.5 sm:gap-1 py-2 px-1 rounded-xl text-[10px] sm:text-[11px] font-bold transition-all ${
                mode === 'iching'
                  ? 'bg-white text-[#9A6B2F] shadow-sm'
                  : 'text-[#7A6A60]'
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">주역 · 학습</span>
            </button>
          </div>

          {/* Sub-view Navigation Pills */}
          {mode !== 'chalsaek' && mode !== 'iching' && (
            <div className="flex gap-1.5 mt-2.5 overflow-x-auto no-scrollbar">
              {SUB_VIEWS.map((tab) => {
                const active = subView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setSubView(tab.id);
                      setSelectedRegion(null);
                      setHighlightedRegionId(null);
                      setIsZoomed(false);
                    }}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-[#261F1B] text-white shadow-xs'
                        : 'bg-white text-[#6B5B51] border border-[#E5DBD0]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          )}
        </header>

        {/* Main Interactive Canvas */}
        <main className="flex-1 px-4 pt-3.5 space-y-3.5">
          {mode === 'chalsaek' ? (
            <Suspense
              fallback={
                <div className="rounded-2xl bg-white border border-[#E5DBD0] p-8 text-center text-xs text-[#7A6A60]">
                  기색 · 찰색 도구를 불러오는 중입니다...
                </div>
              }
            >
              <ChalsaekWizard onOpenGlossary={handleOpenGlobalGlossary} />
            </Suspense>
          ) : mode === 'iching' ? (
            <Suspense
              fallback={
                <div className="rounded-2xl bg-white border border-[#E5DBD0] p-8 text-center text-xs text-[#7A6A60]">
                  주역 관상 학습실을 불러오는 중입니다...
                </div>
              }
            >
              <IChingLearningApp />
            </Suspense>
          ) : (
            <>
              {/* 유년도 Age Slider (Physiognomy + Front Face) */}
          {mode === 'physiognomy' && subView === 'face' && (
            <div className="rounded-2xl bg-white border border-[#E5DBD0] p-3 shadow-xs space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#9A6B2F]" />
                  <span className="text-xs font-bold text-[#261F1B]">유년도(1~75세)</span>
                  <button
                    type="button"
                    onClick={() => setShowThreeJung((v) => !v)}
                    className={`ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border transition-colors ${
                      showThreeJung
                        ? 'bg-[#14233C] text-white border-[#14233C]'
                        : 'bg-[#F5EFE8] text-[#5C4E45] border-[#E5DBD0]'
                    }`}
                  >
                    <Layers className="w-3 h-3" />
                    <span>3정 선</span>
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleAgeChange(yunyeondoAge - 1)}
                    className="w-6 h-6 rounded-full bg-[#F5EFE8] flex items-center justify-center text-[#5C4E45]"
                    aria-label="나이 줄이기"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="min-w-11 text-center text-xs font-extrabold text-[#9A6B2F]">
                    {yunyeondoAge}세
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAgeChange(yunyeondoAge + 1)}
                    className="w-6 h-6 rounded-full bg-[#F5EFE8] flex items-center justify-center text-[#5C4E45]"
                    aria-label="나이 늘리기"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <input
                type="range"
                min={1}
                max={75}
                value={yunyeondoAge}
                onChange={(e) => handleAgeChange(Number(e.target.value))}
                className="w-full accent-[#9A6B2F] cursor-pointer"
                aria-label="유년도 나이 선택 슬라이더"
              />

              <div className="flex items-center justify-between gap-2 bg-[#FBF8F4] rounded-xl px-3 py-2 border border-[#EDE4DA]">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[#9A6B2F] truncate">
                    {currentAgeMapping.label}
                  </div>
                  <div className="text-[11px] text-[#5C4E45] truncate">
                    {currentAgeMapping.description}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAgeRegion}
                  className="shrink-0 text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-[#9A6B2F] text-white"
                >
                  풀이 보기
                </button>
              </div>
            </div>
          )}

          <InteractiveFaceMap
            subView={subView}
            mode={mode}
            regions={currentRegions}
            selectedRegionId={activeMapRegionId}
            isZoomed={isZoomed}
            showThreeJung={showThreeJung}
            onToggleZoom={() => setIsZoomed((z) => !z)}
            onSelectRegion={(region) => {
              setSelectedRegion(region);
              setHighlightedRegionId(region.id);
            }}
          />

          {/* Quick-tap Region Chips for 1-handed mobile use */}
          <div>
            <div className="flex items-center justify-between mb-1.5 px-1">
              <span className="text-xs font-bold text-[#5C4E45]">
                부위 바로 선택 ({currentRegions.length})
              </span>
              <span className="text-[11px] text-[#8A7A70]">
                사진 위를 직접 터치해도 열립니다
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {currentRegions.map((region) => {
                const isSelected = activeMapRegionId === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => {
                      setSelectedRegion(region);
                      setHighlightedRegionId(region.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      isSelected
                        ? mode === 'health'
                          ? 'bg-[#9E3B57] text-white border-[#9E3B57]'
                          : 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                        : 'bg-white text-[#4A3E37] border-[#E5DBD0] hover:border-[#9E3B57]/40'
                    }`}
                  >
                    {region.numberBadge && (
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                          isSelected ? 'bg-white/20 text-white' : 'bg-[#F5EFE8] text-[#7A6A60]'
                        }`}
                      >
                        {region.numberBadge}
                      </span>
                    )}
                    <span>{region.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
            </>
          )}

          {/* 1:1 Consultation CTA Banner */}
          <div className="rounded-2xl bg-[#14233C] text-white p-3.5 flex items-center justify-between gap-3 shadow-sm">
            <div className="min-w-0">
              <div className="text-xs font-extrabold">명산 관상컨설팅 1:1 정밀 상담</div>
              <p className="text-[11px] text-[#D6C7B2] mt-0.5 truncate">
                내 체크 기록을 담아 맞춤 관상·기색 풀이를 받아보세요
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsConsultOpen(true)}
              className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#9A6B2F] text-white text-xs font-bold hover:bg-[#B07C38] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>상담 신청</span>
            </button>
          </div>

          {/* Disclaimer Banner */}
          <div className="rounded-2xl bg-[#F3ECE4] border border-[#E5DBD0] p-3 flex items-start gap-2 text-[11px] text-[#6B5B51] leading-relaxed">
            <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#8A7A70]" />
            <span>
              위 내용은 전통적인 건강 관찰법과 관상학을 바탕으로 한 참고 정보입니다. 정확한 진단과 치료는 전문 의료기관을 통해 받으시기 바랍니다.
            </span>
          </div>

          {/* Copyright Footer */}
          <footer className="pt-2 pb-4 text-center text-[11px] text-[#8A7A70] space-y-0.5">
            <p className="font-semibold text-[#6B5B51]">
              © 2026 명산 관상컨설팅. All rights reserved.
            </p>
            <p>
              본 서비스의 모든 콘텐츠·이미지·디자인의 무단 배포, 복제, 개조를 금합니다.
            </p>
          </footer>
        </main>
      </div>

      {/* Bottom Sheet */}
      <BottomSheet
        region={selectedRegion}
        mode={mode}
        checkedIds={checkedIds}
        onToggleCheck={handleToggleCheck}
        onClose={() => {
          setSelectedRegion(null);
          setIsZoomed(false);
        }}
        onOpenImageModal={(src, title) => setImageModal({ src, title })}
        onOpenGlossary={handleOpenGlobalGlossary}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        regions={ALL_REGIONS}
        onClose={() => setIsSearchOpen(false)}
        onSelectRegion={handleSelectFromSearch}
        onSelectHandShape={(sectionId) => {
          setGuideHandSectionId(sectionId);
          setIsGuideOpen(true);
        }}
      />

      {/* Checklist Modal */}
      <ChecklistModal
        isOpen={isChecklistOpen}
        checkedIds={checkedIds}
        onRemoveItem={handleToggleCheck}
        onClearAll={() => setCheckedIds([])}
        onOpenConsultation={() => setIsConsultOpen(true)}
        onClose={() => setIsChecklistOpen(false)}
      />

      {/* Physiognomy Guide Modal */}
      <PhysiognomyGuideModal
        key={guideHandSectionId ?? 'guide'}
        isOpen={isGuideOpen}
        handSectionId={guideHandSectionId}
        onClose={() => {
          setIsGuideOpen(false);
          setGuideHandSectionId(null);
        }}
      />

      {/* Global Glossary Modal */}
      {isGlobalGlossaryOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setIsGlobalGlossaryOpen(false)}
        >
          <div
            className="w-full max-w-4xl max-h-[88vh] bg-[#FBF8F4] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 bg-white border-b border-[#EDE4DA] flex items-center justify-between">
              <div>
                <h2 className="text-sm font-extrabold text-[#14233C]">
                  관상 · 역학 용어사전
                </h2>
                <p className="text-[11px] text-[#7A6A60]">
                  궁금한 용어를 검색하고 확인한 뒤 닫기 버튼을 누르면 보던 화면으로 돌아갑니다
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsGlobalGlossaryOpen(false)}
                className="p-1.5 rounded-full text-[#7A6A60] hover:bg-[#F5EFE8]"
                aria-label="용어사전 닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <GlossaryView
                selectedTermId={globalGlossaryTermId}
                onSelectTerm={setGlobalGlossaryTermId}
                evidenceFilter="all"
                returnLabel="보던 화면"
                onReturn={() => setIsGlobalGlossaryOpen(false)}
                canStepBackTerm={false}
                onStepBackTerm={() => {}}
              />
            </div>
          </div>
        </div>
      )}

      {/* Consultation Modal */}
      <ConsultationModal
        isOpen={isConsultOpen}
        checkedIds={checkedIds}
        onClose={() => setIsConsultOpen(false)}
      />

      {/* Original Infographic Lightbox */}
      {imageModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setImageModal(null)}
        >
          <div
            className="relative w-full max-w-[520px] max-h-[90vh] bg-white rounded-3xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-[#EDE4DA] flex items-center justify-between">
              <span className="text-sm font-bold text-[#261F1B]">{imageModal.title}</span>
              <button
                type="button"
                onClick={() => setImageModal(null)}
                className="p-1.5 rounded-full text-[#7A6A60] hover:bg-[#F5EFE8]"
                aria-label="이미지 닫기"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-y-auto p-2 bg-[#FBF8F4]">
              <img
                src={imageModal.src}
                alt={imageModal.title}
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
