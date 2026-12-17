import React, { lazy, Suspense, useState } from 'react';
import {
  BookA,
  BookOpen,
  Compass,
  FileText,
  FlaskConical,
  GraduationCap,
  Grid3X3,
  Hexagon,
  Info,
} from 'lucide-react';
import { EvidenceTag } from '../../types/iching';
import { Module1TheoryEncyclopedia } from './Module1TheoryEncyclopedia';
import { Module2FaceNinePalaces } from './Module2FaceNinePalaces';
import { Module3HexagramSimulator } from './Module3HexagramSimulator';
import { Module5QuizPractice } from './Module5QuizPractice';
import { GlossaryView } from './GlossaryView';
import { GlossaryText } from './GlossaryText';

const Module4ObservationLab = lazy(() =>
  import('./Module4ObservationLab').then((m) => ({
    default: m.Module4ObservationLab,
  })),
);

type ModuleId = 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'glossary';
type ContentModuleId = Exclude<ModuleId, 'glossary'>;

const MODULES: { id: ModuleId; label: string; shortLabel: string; icon: React.ElementType }[] = [
  { id: 'm1', label: '1. 이론 도감', shortLabel: '이론 도감', icon: BookOpen },
  { id: 'm2', label: '2. 구궁·삼정 맵', shortLabel: '구궁·삼정', icon: Grid3X3 },
  { id: 'm3', label: '3. 64괘 시뮬레이터', shortLabel: '64괘 실습', icon: Hexagon },
  { id: 'm4', label: '4. 관찰·비율 노트', shortLabel: '관찰 노트', icon: FileText },
  { id: 'm5', label: '5. 퀴즈·루브릭', shortLabel: '퀴즈 연습', icon: GraduationCap },
  { id: 'glossary', label: '용어 사전', shortLabel: '용어 사전', icon: BookA },
];

export const IChingLearningApp: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleId>('m1');
  const [evidenceFilter, setEvidenceFilter] = useState<'all' | EvidenceTag>('all');
  const [selectedTermId, setSelectedTermId] = useState<string>('geunchwijusin');
  const [termHistory, setTermHistory] = useState<string[]>([]);
  const [isNoticeExpanded, setIsNoticeExpanded] = useState(false);
  const [returnModule, setReturnModule] = useState<{
    id: ContentModuleId;
    label: string;
  } | null>(null);

  const handleOpenGlossaryFromModule = (termId: string) => {
    if (activeModule !== 'glossary') {
      const modMeta = MODULES.find((m) => m.id === activeModule);
      setReturnModule({
        id: activeModule,
        label: modMeta?.label ?? '이전 화면',
      });
      setTermHistory([]);
    } else if (selectedTermId !== termId) {
      setTermHistory((prev) => [...prev, selectedTermId]);
    }
    setSelectedTermId(termId);
    setActiveModule('glossary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectTermInsideGlossary = (termId: string) => {
    if (termId !== selectedTermId) {
      setTermHistory((prev) => [...prev, selectedTermId]);
      setSelectedTermId(termId);
    }
  };

  const handleStepBackTerm = () => {
    setTermHistory((prev) => {
      if (prev.length === 0) return prev;
      const next = [...prev];
      const last = next.pop()!;
      setSelectedTermId(last);
      return next;
    });
  };

  const handleReturnToModule = () => {
    if (returnModule) {
      setActiveModule(returnModule.id);
      setReturnModule(null);
      setTermHistory([]);
    }
  };

  return (
    <div className="space-y-3.5">
      {/* Top Module & Filter Bar */}
      <div className="rounded-2xl bg-white border border-[#E5DBD0] p-3 space-y-2.5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#9A6B2F]" />
            <div>
              <h2 className="text-xs sm:text-sm font-extrabold text-[#14233C]">
                주역 관상법(역학관상법) 인터랙티브 학습실
              </h2>
              <p className="text-[10px] text-[#7A6A60]">
                점선이 표시된 한자·역학 용어를 누르면 용어사전으로 이동해 뜻을 확인하고 돌아올 수 있습니다
              </p>
            </div>
          </div>

          {/* [고전 전승] / [연구 모형] Filter Switch */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F5EFE8] border border-[#E5DBD0]">
            <button
              type="button"
              onClick={() => setEvidenceFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                evidenceFilter === 'all'
                  ? 'bg-[#14233C] text-white'
                  : 'text-[#5C4E45]'
              }`}
            >
              전체 보기
            </button>
            <button
              type="button"
              onClick={() => setEvidenceFilter('classical')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                evidenceFilter === 'classical'
                  ? 'bg-[#8C581A] text-white'
                  : 'text-[#8C581A]'
              }`}
            >
              <BookOpen className="w-3 h-3" />
              <span>고전 전승</span>
            </button>
            <button
              type="button"
              onClick={() => setEvidenceFilter('research')}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                evidenceFilter === 'research'
                  ? 'bg-[#284472] text-white'
                  : 'text-[#284472]'
              }`}
            >
              <FlaskConical className="w-3 h-3" />
              <span>연구 모형</span>
            </button>
          </div>
        </div>

        {/* 6 Module Tabs (Mobile: horizontal scroll pills / Desktop: 6-col grid) */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:grid sm:grid-cols-6 sm:gap-1 sm:overflow-visible sm:pb-0">
          {MODULES.map((m) => {
            const Icon = m.icon;
            const active = activeModule === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  if (m.id !== 'glossary') {
                    setReturnModule(null);
                    setTermHistory([]);
                  }
                  setActiveModule(m.id);
                }}
                className={`shrink-0 flex items-center justify-center gap-1.5 py-2.5 px-3 sm:px-1.5 rounded-xl text-xs font-bold border transition-all min-h-[40px] ${
                  active
                    ? m.id === 'glossary'
                      ? 'bg-[#14233C] text-white border-[#14233C] shadow-xs'
                      : 'bg-[#9A6B2F] text-white border-[#9A6B2F] shadow-xs'
                    : 'bg-[#FBF8F4] text-[#5C4E45] border-[#EDE4DA] hover:border-[#9A6B2F]/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden md:inline truncate">{m.label}</span>
                <span className="md:hidden whitespace-nowrap">{m.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scientific Limitation Notice (Compact on mobile, expandable) */}
      <div className="rounded-2xl bg-[#F4F7FC] border border-[#C6D4EC] px-3.5 py-2 text-[11px] text-[#284472] leading-relaxed">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <span className={isNoticeExpanded ? '' : 'line-clamp-1 sm:line-clamp-none'}>
              <strong>학습 안내:</strong> 얼굴 형태나{' '}
              <GlossaryText text="기색" onOpenGlossary={handleOpenGlossaryFromModule} />만으로 성격·질병·운명을 단정할 수 없습니다. 본 도구는 <strong>[고전 전승]</strong> 문헌 근거와 <strong>[연구 모형]</strong> 알고리즘을 구분해 원리를 탐구합니다.
            </span>
          </div>
          <button
            type="button"
            onClick={() => setIsNoticeExpanded((v) => !v)}
            className="sm:hidden shrink-0 text-[10px] font-extrabold underline text-[#284472]"
          >
            {isNoticeExpanded ? '접기' : '더보기'}
          </button>
        </div>
      </div>

      {/* Active module body (unmounted when inactive to save mobile DOM/memory) */}
      {activeModule === 'm1' && (
        <Module1TheoryEncyclopedia
          evidenceFilter={evidenceFilter}
          onOpenGlossary={handleOpenGlossaryFromModule}
        />
      )}
      {activeModule === 'm2' && (
        <Module2FaceNinePalaces
          evidenceFilter={evidenceFilter}
          onOpenGlossary={handleOpenGlossaryFromModule}
        />
      )}
      {activeModule === 'm3' && (
        <Module3HexagramSimulator onOpenGlossary={handleOpenGlossaryFromModule} />
      )}
      {activeModule === 'm4' && (
        <Suspense
          fallback={
            <div className="rounded-2xl bg-white border border-[#E5DBD0] p-8 text-center text-xs text-[#7A6A60]">
              관찰 · 비율 노트를 불러오는 중입니다...
            </div>
          }
        >
          <Module4ObservationLab onOpenGlossary={handleOpenGlossaryFromModule} />
        </Suspense>
      )}
      {activeModule === 'm5' && (
        <Module5QuizPractice
          evidenceFilter={evidenceFilter}
          onOpenGlossary={handleOpenGlossaryFromModule}
        />
      )}
      {activeModule === 'glossary' && (
        <GlossaryView
          selectedTermId={selectedTermId}
          onSelectTerm={handleSelectTermInsideGlossary}
          evidenceFilter={evidenceFilter}
          returnLabel={returnModule?.label ?? null}
          onReturn={handleReturnToModule}
          canStepBackTerm={termHistory.length > 0}
          onStepBackTerm={handleStepBackTerm}
        />
      )}
    </div>
  );
};
