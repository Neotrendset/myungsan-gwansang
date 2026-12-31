import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight, BookMarked } from 'lucide-react';
import { FaceRegion } from '../types/face';
import { GUIDE_ARTICLES, GuideSection } from '../data/physiognomyGuideData';

interface SearchModalProps {
  isOpen: boolean;
  regions: FaceRegion[];
  onClose: () => void;
  onSelectRegion: (region: FaceRegion) => void;
  onSelectGuideSection: (sectionId: string) => void;
}

interface GuideResult {
  label: string;
  section: GuideSection;
  snippet: string;
}

const GUIDE_SECTIONS = GUIDE_ARTICLES.flatMap(({ label, intro, sections }) =>
  [intro, ...sections].map((section) => ({ label, section })),
);

const stripSpaces = (text: string) => text.toLowerCase().replace(/\s+/g, '');

const QUICK_TAGS = ['다크서클', '입술', '코끝', '이마', '간', '신장', '위장', '재백궁', '명궁', '혀', '손 모양', '치아'];

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  regions,
  onClose,
  onSelectRegion,
  onSelectGuideSection,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return regions.slice(0, 8);
    return regions.filter((r) => {
      const hay = [
        r.name,
        r.subName ?? '',
        r.palace ?? '',
        ...(r.healthOrgans ?? []),
        r.healthSummary ?? '',
        ...(r.healthSymptoms?.map((s) => `${s.condition} ${s.meaning}`) ?? []),
        ...(r.physiognomyTraits?.map((t) => `${t.feature} ${t.interpretation}`) ?? []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, regions]);

  const guideResults = useMemo(() => {
    const q = stripSpaces(query);
    if (!q) return { byTitle: [], byBody: [] };
    const byTitle: GuideResult[] = [];
    const byBody: typeof byTitle = [];
    for (const { label, section } of GUIDE_SECTIONS) {
      const matched = section.paragraphs.find((p) => stripSpaces(p).includes(q));
      const result = { label, section, snippet: matched ?? section.paragraphs[0] };
      if (stripSpaces(`${label} ${section.title}`).includes(q)) byTitle.push(result);
      else if (matched) byBody.push(result);
    }
    return { byTitle, byBody };
  }, [query]);

  if (!isOpen) return null;

  const resultCount =
    results.length + guideResults.byTitle.length + guideResults.byBody.length;

  const renderGuideResult = ({ label, section, snippet }: GuideResult) => (
    <button
      key={section.id}
      type="button"
      onClick={() => {
        onSelectGuideSection(section.id);
        onClose();
      }}
      className="w-full text-left bg-white border border-[#EDE4DA] rounded-2xl p-3.5 hover:border-[#9A6B2F]/50 transition-colors flex items-center justify-between gap-3"
    >
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#261F1B]">{section.title}</span>
          <span className="shrink-0 inline-flex items-center gap-1 text-[11px] font-medium text-[#9A6B2F] bg-[#9A6B2F]/10 px-2 py-0.5 rounded-full">
            <BookMarked className="w-3 h-3" />
            {label}
          </span>
        </div>
        <p className="text-xs text-[#7A6A60] mt-1 line-clamp-2">{snippet}</p>
      </div>
      <ArrowRight className="w-4 h-4 text-[#A6978D] shrink-0" />
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-center items-end sm:items-center">
      <div className="w-full max-w-[480px] h-[85vh] sm:h-[75vh] bg-[#FBF8F4] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        <div className="p-4 bg-white border-b border-[#EDE4DA] flex items-center gap-2">
          <Search className="w-5 h-5 text-[#7A6A60] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="증상, 장기, 관상 용어 검색 (예: 다크서클, 위장, 재백궁, 주걱형)"
            className="flex-1 text-sm bg-transparent outline-none text-[#261F1B] placeholder:text-[#A6978D]"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-[#7A6A60] hover:bg-[#F5EFE8]"
            aria-label="검색 닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Tags */}
        <div className="px-4 py-2.5 flex gap-1.5 overflow-x-auto no-scrollbar border-b border-[#EDE4DA] bg-white/60">
          {QUICK_TAGS.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setQuery(tag)}
              className="shrink-0 text-xs font-medium px-2.5 py-1 rounded-full bg-white border border-[#E5DBD0] text-[#5C4E45] hover:border-[#9E3B57]"
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
          {resultCount === 0 ? (
            <div className="text-center py-12 text-sm text-[#8A7A70]">
              &ldquo;{query}&rdquo;에 해당하는 내용을 찾지 못했습니다.
            </div>
          ) : (
            <>
            {guideResults.byTitle.map(renderGuideResult)}
            {results.map((region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => {
                  onSelectRegion(region);
                  onClose();
                }}
                className="w-full text-left bg-white border border-[#EDE4DA] rounded-2xl p-3.5 hover:border-[#9E3B57]/50 transition-colors flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#261F1B]">{region.name}</span>
                    {region.palace && (
                      <span className="text-[11px] font-medium text-[#9A6B2F] bg-[#9A6B2F]/10 px-2 py-0.5 rounded-full truncate">
                        {region.palace.split('·')[0].trim()}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#7A6A60] mt-1 line-clamp-2">
                    {region.healthSummary || region.physiognomySummary}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#A6978D] shrink-0" />
              </button>
            ))}
            {guideResults.byBody.map(renderGuideResult)}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
