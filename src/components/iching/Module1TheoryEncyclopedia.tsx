import React, { useMemo, useState } from 'react';
import { AlertTriangle, BookText, Compass, Layers, Search, Sparkles } from 'lucide-react';
import {
  FIVE_ELEMENT_META,
  FIVE_ORGANS_DETAIL,
  TAIJI_8_ELEMENTS,
  TRIGRAMS,
} from '../../data/ichingData';
import { EvidenceTag, FiveElementId } from '../../types/iching';
import { EvidenceBadge } from './EvidenceBadge';
import { GlossaryText, OpenGlossaryHandler } from './GlossaryText';

interface Module1Props {
  evidenceFilter: 'all' | EvidenceTag;
  onOpenGlossary?: OpenGlossaryHandler;
}

type SubTab = 'taiji' | 'bagua' | 'five' | 'classics';

export const Module1TheoryEncyclopedia: React.FC<Module1Props> = ({
  evidenceFilter,
  onOpenGlossary,
}) => {
  const [subTab, setSubTab] = useState<SubTab>('taiji');
  const [selectedElement, setSelectedElement] = useState<FiveElementId>('wood');
  const [classicQuery, setClassicQuery] = useState('');

  const visibleTaiji = useMemo(() => {
    if (evidenceFilter === 'all') return TAIJI_8_ELEMENTS;
    return TAIJI_8_ELEMENTS.filter((item) => item.tag === evidenceFilter);
  }, [evidenceFilter]);

  const classicPassages = useMemo(() => {
    const list = [
      ...TRIGRAMS.map((t) => ({
        id: `trigram-${t.id}`,
        title: `${t.name}괘(${t.hanja} ${t.symbol}) · ${t.ninePalaceProvince}`,
        source: t.source,
        text: `${t.seolgwaeNote} ${t.classicalSummary}`,
        tag: 'classical' as EvidenceTag,
      })),
      ...FIVE_ORGANS_DETAIL.map((o) => ({
        id: `organ-${o.id}`,
        title: `${o.name} · ${o.officialTitle}`,
        source: o.source,
        text: `관찰 기준: ${o.observationPoint}. 길상: ${o.goodTrait}. 주의: ${o.cautionTrait}.`,
        tag: 'classical' as EvidenceTag,
      })),
      {
        id: 'shen-qi',
        title: '신(神)과 기(氣)의 우열과 사시기색',
        source: '『신상전편』 하권 제33장 (p.255~256)',
        text: '피부 위에 드러난 것은 색(色)이요, 피부 속에 숨어 있는 것은 기(氣)라 한다. 기쁨·노여움·슬픔·놀람이 모두 마음속에서 이르면 색이 변하며, 눈빛과 정신의 맑음(신)이 외형(형)보다 먼저 살필 근본이다.',
        tag: 'classical' as EvidenceTag,
      },
    ];

    const filteredByTag =
      evidenceFilter === 'all' ? list : list.filter((p) => p.tag === evidenceFilter);

    const q = classicQuery.trim().toLowerCase();
    if (!q) return filteredByTag;
    return filteredByTag.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.text.toLowerCase().includes(q) ||
        p.source.toLowerCase().includes(q),
    );
  }, [evidenceFilter, classicQuery]);

  return (
    <div className="space-y-4">
      {/* Sub-tabs */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {[
          { id: 'taiji' as SubTab, label: '태극 8요소', icon: Sparkles },
          { id: 'bagua' as SubTab, label: '두 팔괘 체계 비교', icon: Compass },
          { id: 'five' as SubTab, label: '오행 · 오관 도감', icon: Layers },
          { id: 'classics' as SubTab, label: '고전 원문 색인', icon: BookText },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                active
                  ? 'bg-[#14233C] text-white border-[#14233C] shadow-xs'
                  : 'bg-white text-[#5C4E45] border-[#E5DBD0] hover:border-[#9A6B2F]/40'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 1. 태극 8요소 */}
      {subTab === 'taiji' && (
        <div className="space-y-3">
          <div className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#14233C]">
                근취저신(近取諸身)과 태극 음양 8요소
              </h3>
              <EvidenceBadge tag="classical" />
            </div>
            <p className="text-xs text-[#5C4E45] leading-relaxed">
              <GlossaryText
                text="『주역』 계사전의 “가까이 몸에서 취한다(근취저신)”는 원리에 따라, 관상을 볼 때 살피는 8가지 핵심 기준(형·골·육·신·기·색·동·정)의 음양 균형과 태과·불급을 정리했습니다."
                onOpenGlossary={onOpenGlossary}
              />
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {visibleTaiji.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-2.5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#F5EFE8] text-[#7A6A60]">
                      {item.category}
                    </span>
                    <h4 className="text-sm font-extrabold text-[#261F1B] mt-1">
                      {item.name}
                    </h4>
                  </div>
                  <EvidenceBadge tag={item.tag} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-xl bg-[#FFFDF9] border border-[#EDE4DA] p-2.5">
                    <div className="font-bold text-[#9A6B2F] mb-0.5">양(陽 · 충실/발현)</div>
                    <p className="text-[#4A3E37] leading-relaxed">{item.yangTrait}</p>
                  </div>
                  <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-2.5">
                    <div className="font-bold text-[#14233C] mb-0.5">음(陰 · 부족/침잠)</div>
                    <p className="text-[#4A3E37] leading-relaxed">{item.yinTrait}</p>
                  </div>
                </div>

                <div className="text-[11px] text-[#5C4E45] bg-[#FBF8F4] rounded-xl p-2.5 border border-[#EDE4DA] space-y-1">
                  <div>
                    <strong className="text-[#261F1B]">중화 기준:</strong>{' '}
                    <GlossaryText text={item.balanceNote} onOpenGlossary={onOpenGlossary} />
                  </div>
                  <div>
                    <strong className="text-[#9E3B57]">태과·불급:</strong>{' '}
                    <GlossaryText text={item.excessDeficit} onOpenGlossary={onOpenGlossary} />
                  </div>
                </div>

                <div className="text-[10px] text-[#8A7A70]">{item.source}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. 두 가지 팔괘 체계 비교 */}
      {subTab === 'bagua' && (
        <div className="space-y-3">
          <div className="rounded-2xl bg-[#FFFDF9] border border-[#E6CFAF] p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#14233C]">
                왜 『설괘전』과 얼굴 구궁의 팔괘 위치가 다를까요?
              </h3>
              <EvidenceBadge tag="classical" />
            </div>
            <p className="text-xs text-[#4A3E37] leading-relaxed">
              <GlossaryText
                text="『주역』 설괘전은 팔괘의 고유한 성정(물상)을 인체 기관(건=머리, 리=눈, 태=입 등)에 빗댄 기능적 취상 체계입니다. 반면, 『신상전편』의 구주팔괘간지도(얼굴 구궁)는 후천팔괘의 방위(남=리·위, 북=감·아래, 동=진·우측, 서=태·좌측)를 얼굴 평면 위에 펼쳐 기색과 유년운기 흐름을 살피는 공간·방위 체계이므로 두 체계는 모순되지 않고 상호 보완합니다."
                onOpenGlossary={onOpenGlossary}
              />
            </p>
          </div>

          {/* Mobile Card Stack */}
          <div className="space-y-2.5 md:hidden">
            {TRIGRAMS.map((t) => (
              <div
                key={`mob-${t.id}`}
                className="rounded-2xl bg-white border border-[#E5DBD0] p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-extrabold text-[#14233C]">
                    <span className="text-lg mr-1.5">{t.symbol}</span>
                    {t.name}({t.hanja})
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#F5EFE8] text-[#5C4E45]">
                    {t.elementLabel} · {t.nature}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-2.5">
                    <div className="font-bold text-[#14233C]">『설괘전』 신체 취상</div>
                    <div className="text-[#4A3E37] mt-0.5">{t.seolgwaeBody}</div>
                  </div>
                  <div className="rounded-xl bg-[#FDF6EC] border border-[#E6CFAF] p-2.5">
                    <div className="font-bold text-[#8C581A]">얼굴 구궁 ({t.ninePalaceProvince})</div>
                    <div className="text-[#4A3E37] mt-0.5">
                      {t.direction} · {t.ninePalaceRegion}
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-[#5C4E45] leading-relaxed">{t.seolgwaeNote}</p>
              </div>
            ))}
          </div>

          {/* Desktop 4-col Table */}
          <div className="hidden md:block rounded-2xl bg-white border border-[#E5DBD0] overflow-hidden">
            <div className="grid grid-cols-4 bg-[#F5EFE8] px-3 py-2.5 text-[11px] font-extrabold text-[#4A3E37] border-b border-[#E5DBD0]">
              <div>팔괘 · 오행</div>
              <div>『설괘전』 신체 취상</div>
              <div>얼굴 구궁 방위 (구주)</div>
              <div>핵심 관찰 포인트</div>
            </div>
            <div className="divide-y divide-[#EDE4DA]">
              {TRIGRAMS.map((t) => (
                <div
                  key={t.id}
                  className="grid grid-cols-4 px-3 py-2.5 text-[11px] items-center gap-2 hover:bg-[#FBF8F4]"
                >
                  <div className="font-bold text-[#14233C]">
                    <span className="text-base mr-1">{t.symbol}</span>
                    {t.name}({t.hanja})
                    <div className="text-[10px] text-[#7A6A60] font-normal">
                      {t.elementLabel} · {t.nature}
                    </div>
                  </div>
                  <div className="text-[#4A3E37] font-medium">{t.seolgwaeBody}</div>
                  <div className="text-[#9A6B2F] font-semibold">
                    {t.direction}
                    <div className="text-[10px] text-[#6B5B51] font-normal">
                      {t.ninePalaceProvince} · {t.ninePalaceRegion}
                    </div>
                  </div>
                  <div className="text-[10px] text-[#5C4E45] leading-snug">
                    {t.seolgwaeNote}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. 오행 · 오관 · 오색 도감 */}
      {subTab === 'five' && (
        <div className="space-y-3">
          {/* 상학 vs 중의학 주의 카드 */}
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-950 leading-relaxed space-y-1">
              <div className="font-extrabold">
                학습 주의: 상학(관상)의 오행 배속 vs 한의학(오장오규) 배속 차이
              </div>
              <p className="text-[11px]">
                예를 들어 <strong>코(鼻)</strong>는 한의학 오장오규에서는 폐(金)의 구멍으로 보지만, 관상학 오관·오악론에서는 얼굴 한가운데(중악)에 자리하여 <strong>토(土 · 심변관)</strong>로 봅니다. 또한 <strong>입(口)</strong>은 한의학에서 비(土)의 구멍이나, 상학 오관론에서는 출납을 주관하는 <strong>수(水 · 출납관)</strong> 또는 설괘전 태(金)로 다룹니다. 맥락을 혼동하지 않도록 아래 표에서 나란히 비교하세요.
              </p>
            </div>
          </div>

          {/* 오행 5형 선택기 */}
          <div className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#14233C]">오행(五行)과 오형(五形)</h3>
              <EvidenceBadge tag="classical" />
            </div>

            {/* 오행 5형 비교 일러스트 */}
            <div className="rounded-2xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 space-y-2">
              <img
                src="/images/five-elements-faces.jpg"
                alt="오행 5형 얼굴형 비교 일러스트 (목·화·토·금·수형)"
                className="w-full h-auto rounded-xl object-cover"
              />
              <div className="grid grid-cols-5 gap-1 text-center text-[10px] font-bold text-[#4A3E37]">
                {(['wood', 'fire', 'earth', 'metal', 'water'] as FiveElementId[]).map((el) => (
                  <button
                    key={`img-lbl-${el}`}
                    type="button"
                    onClick={() => setSelectedElement(el)}
                    className={`py-1 rounded-lg transition-colors ${
                      selectedElement === el
                        ? 'bg-[#14233C] text-white'
                        : 'bg-white border border-[#EDE4DA]'
                    }`}
                  >
                    {FIVE_ELEMENT_META[el].name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(FIVE_ELEMENT_META) as FiveElementId[]).map((el) => {
                const meta = FIVE_ELEMENT_META[el];
                const active = selectedElement === el;
                return (
                  <button
                    key={el}
                    type="button"
                    onClick={() => setSelectedElement(el)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                      active
                        ? 'bg-[#14233C] text-white border-[#14233C]'
                        : 'bg-[#FBF8F4] text-[#4A3E37] border-[#E5DBD0]'
                    }`}
                  >
                    {meta.name}
                  </button>
                );
              })}
            </div>

            {(() => {
              const meta = FIVE_ELEMENT_META[selectedElement];
              return (
                <div className={`rounded-2xl border p-4 space-y-2 ${meta.badgeClass}`}>
                  <div className="flex items-center justify-between">
                    <div className="text-base font-extrabold">{meta.name}</div>
                    <div className="text-xs font-bold">
                      {meta.colorName} · {meta.season}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="bg-white/75 rounded-xl p-2.5">
                      <div className="font-bold text-[#261F1B]">관상학적 얼굴형</div>
                      <p className="text-[#4A3E37] mt-0.5">{meta.faceShape}</p>
                    </div>
                    <div className="bg-white/75 rounded-xl p-2.5">
                      <div className="font-bold text-[#261F1B]">상학 배속 vs 한의학 배속</div>
                      <p className="text-[#4A3E37] mt-0.5">
                        <strong>상학:</strong> {meta.physiognomyOrgan}
                        <br />
                        <strong>한의학:</strong> {meta.tcmOrgan}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>

          {/* 오관(五官) 카드 */}
          <div className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#14233C]">
                오관(五官) 관찰 기준 (『신상전편』 제12장)
              </h3>
              <EvidenceBadge tag="classical" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {FIVE_ORGANS_DETAIL.map((organ) => (
                <div
                  key={organ.id}
                  className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-extrabold text-[#261F1B]">
                      {organ.name} ·{' '}
                      <span className="text-[#9A6B2F]">
                        <GlossaryText text={organ.officialTitle} onOpenGlossary={onOpenGlossary} />
                      </span>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-[#E5DBD0]">
                      {FIVE_ELEMENT_META[organ.element].name}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#5C4E45]">
                    <strong>관찰점:</strong> {organ.observationPoint}
                  </p>
                  <p className="text-[11px] text-emerald-800">
                    <strong>길상:</strong> {organ.goodTrait}
                  </p>
                  <p className="text-[11px] text-rose-800">
                    <strong>주의:</strong> {organ.cautionTrait}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 4. 고전 원문 색인 */}
      {subTab === 'classics' && (
        <div className="space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8A7A70] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={classicQuery}
              onChange={(e) => setClassicQuery(e.target.value)}
              placeholder="구주, 팔괘, 심변관, 신기 등 고전 키워드를 검색하세요..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-[#E5DBD0] text-base sm:text-xs text-[#261F1B] focus:outline-none focus:border-[#9A6B2F]"
            />
          </div>

          <div className="space-y-2.5">
            {classicPassages.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl bg-white border border-[#E5DBD0] p-3.5 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-xs font-extrabold text-[#14233C]">{p.title}</h4>
                  <EvidenceBadge tag={p.tag} />
                </div>
                <p className="text-xs text-[#4A3E37] leading-relaxed">
                  <GlossaryText text={p.text} onOpenGlossary={onOpenGlossary} />
                </p>
                <div className="text-[10px] text-[#8A7A70]">{p.source}</div>
              </div>
            ))}
            {classicPassages.length === 0 && (
              <div className="rounded-2xl bg-white border border-[#E5DBD0] p-6 text-center text-xs text-[#7A6A60]">
                조건에 맞는 고전 원문 항목이 없습니다.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
