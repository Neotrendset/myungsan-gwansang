import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, ClipboardList, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS, RUBRIC_CASES } from '../../data/ichingData';
import { resolveTrigramCandidates } from '../../utils/ichingLogic';
import { EvidenceTag } from '../../types/iching';
import { EvidenceBadge } from './EvidenceBadge';
import { GlossaryText, OpenGlossaryHandler } from './GlossaryText';

interface Module5Props {
  evidenceFilter: 'all' | EvidenceTag;
  onOpenGlossary?: OpenGlossaryHandler;
}

export const Module5QuizPractice: React.FC<Module5Props> = ({
  evidenceFilter,
  onOpenGlossary,
}) => {
  const [subTab, setSubTab] = useState<'quiz' | 'rubric'>('quiz');
  const [levelFilter, setLevelFilter] = useState<'전체' | '기초' | '중급' | '심화'>('전체');
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('iching-quiz-answers-v1');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('iching-quiz-answers-v1', JSON.stringify(answers));
    } catch {
      // ignore storage errors
    }
  }, [answers]);

  // Rubric practice state
  const [caseIdx, setCaseIdx] = useState(0);
  const [topChoice, setTopChoice] = useState<0 | 1>(1);
  const [midChoice, setMidChoice] = useState<0 | 1>(1);
  const [botChoice, setBotChoice] = useState<0 | 1>(1);
  const [rubricSubmitted, setRubricSubmitted] = useState(false);

  const visibleQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      if (evidenceFilter !== 'all' && q.tag !== evidenceFilter) return false;
      if (levelFilter !== '전체' && q.level !== levelFilter) return false;
      if (onlyWrong) {
        const ans = answers[q.id];
        if (ans === undefined || ans === q.correctIndex) return false;
      }
      return true;
    });
  }, [evidenceFilter, levelFilter, onlyWrong, answers]);

  const wrongCount = useMemo(() => {
    return QUIZ_QUESTIONS.filter(
      (q) => answers[q.id] !== undefined && answers[q.id] !== q.correctIndex,
    ).length;
  }, [answers]);

  const score = useMemo(() => {
    let correct = 0;
    let answered = 0;
    for (const q of visibleQuestions) {
      if (answers[q.id] !== undefined) {
        answered++;
        if (answers[q.id] === q.correctIndex) correct++;
      }
    }
    return { correct, answered, total: visibleQuestions.length };
  }, [visibleQuestions, answers]);

  const currentCase = RUBRIC_CASES[caseIdx] ?? RUBRIC_CASES[0];
  const userTrigram = resolveTrigramCandidates(botChoice, midChoice, topChoice)[0];
  const expectedTrigram = resolveTrigramCandidates(
    currentCase.expectedBottom,
    currentCase.expectedMid,
    currentCase.expectedTop,
  )[0];

  const isRubricCorrect =
    topChoice === currentCase.expectedTop &&
    midChoice === currentCase.expectedMid &&
    botChoice === currentCase.expectedBottom;

  return (
    <div className="space-y-4">
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setSubTab('quiz')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
            subTab === 'quiz'
              ? 'bg-[#14233C] text-white border-[#14233C]'
              : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
          }`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span>개념 · 변환 퀴즈</span>
        </button>
        <button
          type="button"
          onClick={() => setSubTab('rubric')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
            subTab === 'rubric'
              ? 'bg-[#14233C] text-white border-[#14233C]'
              : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
          }`}
        >
          <ClipboardList className="w-3.5 h-3.5" />
          <span>관찰 기준표(루브릭) 연습</span>
        </button>
      </div>

      {subTab === 'quiz' && (
        <div className="space-y-3">
          {/* Score & Filter Bar */}
          <div className="rounded-2xl bg-white border border-[#E5DBD0] p-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(['전체', '기초', '중급', '심화'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                    levelFilter === lvl
                      ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                      : 'bg-[#FBF8F4] text-[#5C4E45] border-[#E5DBD0]'
                  }`}
                >
                  {lvl}
                </button>
              ))}
              {wrongCount > 0 && (
                <button
                  type="button"
                  onClick={() => setOnlyWrong((v) => !v)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                    onlyWrong
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-rose-50 text-rose-700 border-rose-200'
                  }`}
                >
                  오답 복습 ({wrongCount})
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#14233C]">
                <Award className="w-4 h-4 text-[#9A6B2F]" />
                점수: {score.correct} / {score.total}
              </span>
              {score.answered > 0 && (
                <button
                  type="button"
                  onClick={() => setAnswers({})}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F5EFE8] text-[11px] font-bold text-[#5C4E45]"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>다시 풀기</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {visibleQuestions.map((q, idx) => {
              const selected = answers[q.id];
              const isAnswered = selected !== undefined;
              const isCorrect = selected === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-[#9A6B2F]">
                      Q{idx + 1}. [{q.level}]
                    </span>
                    <EvidenceBadge tag={q.tag} />
                  </div>

                  <p className="text-xs font-bold text-[#14233C] leading-relaxed">
                    <GlossaryText text={q.question} onOpenGlossary={onOpenGlossary} />
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const chosen = selected === optIdx;
                      const rightOpt = optIdx === q.correctIndex;
                      let btnClass =
                        'bg-[#FBF8F4] text-[#4A3E37] border-[#E5DBD0] hover:border-[#9A6B2F]/50';
                      if (isAnswered) {
                        if (rightOpt) {
                          btnClass = 'bg-emerald-50 text-emerald-900 border-emerald-400';
                        } else if (chosen && !rightOpt) {
                          btnClass = 'bg-rose-50 text-rose-900 border-rose-400';
                        }
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`text-left px-3 py-2 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between gap-2 ${btnClass}`}
                        >
                          <span>{opt}</span>
                          {isAnswered && rightOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {isAnswered && chosen && !rightOpt && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div
                      className={`rounded-xl p-3 text-[11px] leading-relaxed border ${
                        isCorrect
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                          : 'bg-rose-50/70 border-rose-200 text-rose-950'
                      }`}
                    >
                      <div className="font-extrabold mb-0.5">
                        {isCorrect ? '정답입니다!' : '아쉽습니다. 해설을 확인해 보세요.'}
                      </div>
                      <p>
                        <GlossaryText text={q.explanation} onOpenGlossary={onOpenGlossary} />
                      </p>
                      <div className="text-[10px] opacity-75 mt-1">출처: {q.source}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subTab === 'rubric' && (
        <div className="rounded-2xl bg-white border border-[#E5DBD0] p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {RUBRIC_CASES.map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setCaseIdx(idx);
                    setRubricSubmitted(false);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                    caseIdx === idx
                      ? 'bg-[#14233C] text-white border-[#14233C]'
                      : 'bg-[#FBF8F4] text-[#5C4E45] border-[#E5DBD0]'
                  }`}
                >
                  사례 {idx + 1}
                </button>
              ))}
            </div>
            <EvidenceBadge tag="research" />
          </div>

          <div className="rounded-xl bg-[#FDF6EC] border border-[#E6CFAF] p-3.5 space-y-1">
            <div className="text-xs font-extrabold text-[#8C581A]">
              {currentCase.title} ({currentCase.regionName})
            </div>
            <p className="text-xs text-[#4A3E37] leading-relaxed">
              <GlossaryText text={currentCase.description} onOpenGlossary={onOpenGlossary} />
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 space-y-2">
              <div className="font-bold text-[#14233C]">상효 (기색)</div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setTopChoice(0);
                    setRubricSubmitted(false);
                  }}
                  className={`py-1.5 rounded-lg font-bold border text-[11px] ${
                    topChoice === 0
                      ? 'bg-[#14233C] text-white border-[#14233C]'
                      : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
                  }`}
                >
                  어두움 (0)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTopChoice(1);
                    setRubricSubmitted(false);
                  }}
                  className={`py-1.5 rounded-lg font-bold border text-[11px] ${
                    topChoice === 1
                      ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                      : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
                  }`}
                >
                  밝음 (1)
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 space-y-2">
              <div className="font-bold text-[#14233C]">중효 (형상)</div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMidChoice(0);
                    setRubricSubmitted(false);
                  }}
                  className={`py-1.5 rounded-lg font-bold border text-[11px] ${
                    midChoice === 0
                      ? 'bg-[#14233C] text-white border-[#14233C]'
                      : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
                  }`}
                >
                  부드러움 (0)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMidChoice(1);
                    setRubricSubmitted(false);
                  }}
                  className={`py-1.5 rounded-lg font-bold border text-[11px] ${
                    midChoice === 1
                      ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                      : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
                  }`}
                >
                  단단함 (1)
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-[#FBF8F4] border border-[#EDE4DA] p-3 space-y-2">
              <div className="font-bold text-[#14233C]">초효 (구조)</div>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setBotChoice(0);
                    setRubricSubmitted(false);
                  }}
                  className={`py-1.5 rounded-lg font-bold border text-[11px] ${
                    botChoice === 0
                      ? 'bg-[#14233C] text-white border-[#14233C]'
                      : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
                  }`}
                >
                  함몰 (0)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setBotChoice(1);
                    setRubricSubmitted(false);
                  }}
                  className={`py-1.5 rounded-lg font-bold border text-[11px] ${
                    botChoice === 1
                      ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                      : 'bg-white text-[#5C4E45] border-[#E5DBD0]'
                  }`}
                >
                  돌출 (1)
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setRubricSubmitted(true)}
            className="w-full py-2.5 rounded-xl bg-[#14233C] text-white text-xs font-bold hover:bg-[#1E3356]"
          >
            내 판별 결과 확인하기 (현재 조합: {userTrigram.symbol} {userTrigram.name}괘)
          </button>

          {rubricSubmitted && (
            <div
              className={`rounded-xl p-3.5 text-xs border space-y-1 ${
                isRubricCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-rose-50 border-rose-300 text-rose-950'
              }`}
            >
              <div className="font-extrabold">
                {isRubricCorrect
                  ? `정확합니다! (${expectedTrigram.symbol} ${expectedTrigram.name}괘)`
                  : `기준 정답은 ${expectedTrigram.symbol} ${expectedTrigram.name}괘(상:${currentCase.expectedTop} / 중:${currentCase.expectedMid} / 초:${currentCase.expectedBottom})입니다.`}
              </div>
              <p className="text-[11px] leading-relaxed">
                <GlossaryText text={currentCase.explanation} onOpenGlossary={onOpenGlossary} />
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
