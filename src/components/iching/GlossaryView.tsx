import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookA, Link2, Search } from 'lucide-react';
import { GLOSSARY_ENTRIES, GlossaryCategory } from '../../data/glossaryData';
import { EvidenceTag } from '../../types/iching';
import { EvidenceBadge } from './EvidenceBadge';

const CATEGORIES: ('전체' | GlossaryCategory)[] = [
  '전체',
  '기초 원리',
  '팔괘·구궁',
  '64괘·변역',
  '오행·생극',
  '부위·오관',
  '기색·관찰',
];

interface GlossaryViewProps {
  selectedTermId: string;
  onSelectTerm: (termId: string) => void;
  evidenceFilter: 'all' | EvidenceTag;
  returnLabel: string | null;
  onReturn: () => void;
  canStepBackTerm: boolean;
  onStepBackTerm: () => void;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  selectedTermId,
  onSelectTerm,
  evidenceFilter,
  returnLabel,
  onReturn,
  canStepBackTerm,
  onStepBackTerm,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'전체' | GlossaryCategory>('전체');

  const filteredEntries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (evidenceFilter !== 'all' && entry.tag !== evidenceFilter) return false;
      if (category !== '전체' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.hanja.toLowerCase().includes(q) ||
        entry.shortDef.toLowerCase().includes(q) ||
        entry.detail.toLowerCase().includes(q)
      );
    });
  }, [query, category, evidenceFilter]);

  const activeEntry = useMemo(() => {
    return (
      GLOSSARY_ENTRIES.find((e) => e.id === selectedTermId) ??
      filteredEntries[0] ??
      GLOSSARY_ENTRIES[0]
    );
  }, [selectedTermId, filteredEntries]);

  return (
    <div className="space-y-3.5">
      {/* Return Navigation Bar */}
      {(returnLabel || canStepBackTerm) && (
        <div className="rounded-2xl bg-[#14233C] text-white p-3 flex flex-wrap items-center justify-between gap-2 shadow-sm">
          <div className="flex items-center gap-2">
            {returnLabel && (
              <button
                type="button"
                onClick={onReturn}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#9A6B2F] text-white text-xs font-extrabold hover:bg-[#B07C38] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{returnLabel}(으)로 돌아가기</span>
              </button>
            )}
            {canStepBackTerm && (
              <button
                type="button"
                onClick={onStepBackTerm}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/15 text-white text-xs font-bold hover:bg-white/25 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>직전 용어</span>
              </button>
            )}
          </div>
          <span className="text-[11px] text-[#D6C7B2]">
            용어를 확인한 뒤 언제든 보던 화면으로 돌아갈 수 있습니다
          </span>
        </div>
      )}

      {/* Search & Category Filter */}
      <div className="rounded-2xl bg-white border border-[#E5DBD0] p-3.5 space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-[#8A7A70] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="용어(한글·한자) 또는 설명 검색... (예: 호괘, 인당)"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FBF8F4] border border-[#E5DBD0] text-base sm:text-xs text-[#261F1B] focus:outline-none focus:border-[#9A6B2F]"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 px-3 py-1 rounded-full text-[11px] font-bold border transition-all ${
                category === cat
                  ? 'bg-[#14233C] text-white border-[#14233C]'
                  : 'bg-[#FBF8F4] text-[#5C4E45] border-[#E5DBD0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-column Glossary Layout (Mobile: Detail first, List below) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Left on Desktop / Second on Mobile: Term List */}
        <div className="order-2 lg:order-1 lg:col-span-5 rounded-2xl bg-white border border-[#E5DBD0] p-3 space-y-1.5 max-h-[340px] lg:max-h-[460px] overflow-y-auto">
          <div className="flex items-center justify-between px-1 pb-1 border-b border-[#EDE4DA]">
            <span className="text-xs font-extrabold text-[#14233C] flex items-center gap-1.5">
              <BookA className="w-3.5 h-3.5 text-[#9A6B2F]" />
              수록 용어 ({filteredEntries.length})
            </span>
          </div>

          {filteredEntries.length === 0 ? (
            <p className="text-xs text-[#7A6A60] py-6 text-center">
              검색 조건에 맞는 용어가 없습니다.
            </p>
          ) : (
            filteredEntries.map((entry) => {
              const isSelected = activeEntry.id === entry.id;
              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => onSelectTerm(entry.id)}
                  className={`w-full text-left rounded-xl p-2.5 border transition-all ${
                    isSelected
                      ? 'bg-[#FDF6EC] border-[#9A6B2F] shadow-2xs'
                      : 'bg-[#FBF8F4] border-transparent hover:border-[#E5DBD0]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs font-extrabold text-[#14233C]">
                      {entry.term}{' '}
                      <span className="font-normal text-[#7A6A60]">({entry.hanja})</span>
                    </div>
                    <span className="text-[10px] font-semibold text-[#9A6B2F]">
                      {entry.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5C4E45] truncate mt-0.5">
                    {entry.shortDef}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right on Desktop / First on Mobile: Selected Term Detail */}
        <div className="order-1 lg:order-2 lg:col-span-7 rounded-2xl bg-white border border-[#E5DBD0] p-4 sm:p-5 space-y-4">
          <div className="flex items-start justify-between gap-2 border-b border-[#EDE4DA] pb-3">
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F5EFE8] text-[#7A6A60]">
                {activeEntry.category}
              </span>
              <h3 className="text-xl font-extrabold text-[#14233C] mt-1.5">
                {activeEntry.term}{' '}
                <span className="text-base font-bold text-[#9A6B2F]">
                  ({activeEntry.hanja})
                </span>
              </h3>
            </div>
            <EvidenceBadge tag={activeEntry.tag} size="sm" />
          </div>

          <div className="rounded-xl bg-[#FDF6EC] border border-[#E6CFAF] p-3.5 text-xs font-bold text-[#8C581A] leading-relaxed">
            {activeEntry.shortDef}
          </div>

          <p className="text-xs sm:text-[13px] text-[#261F1B] leading-relaxed">
            {activeEntry.detail}
          </p>

          {activeEntry.relatedIds.length > 0 && (
            <div className="pt-2 border-t border-[#EDE4DA] space-y-2">
              <div className="text-[11px] font-bold text-[#5C4E45] flex items-center gap-1">
                <Link2 className="w-3.5 h-3.5 text-[#9A6B2F]" />
                <span>관련 용어 바로 보기</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeEntry.relatedIds.map((relId) => {
                  const rel = GLOSSARY_ENTRIES.find((e) => e.id === relId);
                  if (!rel) return null;
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectTerm(rel.id)}
                      className="px-3 py-1 rounded-full bg-[#F5EFE8] hover:bg-[#9A6B2F] hover:text-white text-[#4A3E37] text-xs font-bold border border-[#E5DBD0] transition-colors cursor-pointer"
                    >
                      {rel.term} ({rel.hanja})
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="text-[11px] text-[#8A7A70] pt-1">
            참고 출처: {activeEntry.source}
          </div>
        </div>
      </div>
    </div>
  );
};
