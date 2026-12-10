import React, { useState } from 'react';
import { X, Copy, Check, MessageCircle, Sparkles } from 'lucide-react';
import { ALL_REGIONS } from '../data/faceData';

interface ConsultationModalProps {
  isOpen: boolean;
  checkedIds: string[];
  onClose: () => void;
}

const TOPICS = ['종합 관상·운세', '재물·사업운', '건강·기색 찰색', '배우자·대인관계'];

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  checkedIds,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [topic, setTopic] = useState(TOPICS[0]);
  const [memo, setMemo] = useState('');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const checkedItems = checkedIds
    .map((key) => {
      const [regionId, condition] = key.split('::');
      const region = ALL_REGIONS.find((r) => r.id === regionId);
      if (!region) return null;
      return `${region.name}: ${condition}`;
    })
    .filter((v): v is string => v !== null);

  let latestChalsaek = '';
  try {
    const raw = localStorage.getItem('chalsaek-history-v1');
    if (raw) {
      const parsed = JSON.parse(raw) as Array<{
        date: string;
        zoneName: string;
        colorName: string;
        verdict: string;
      }>;
      if (parsed.length > 0) {
        const latest = parsed[0];
        latestChalsaek = `${latest.zoneName} · ${latest.colorName} (${latest.verdict}, ${latest.date})`;
      }
    }
  } catch {
    // ignore storage errors
  }

  const handleCopyInquiry = async () => {
    const lines = [
      '[명산 관상컨설팅 · 1:1 상담 신청서]',
      `- 성함(닉네임): ${name.trim() || '미입력'}`,
      `- 나이/연령대: ${age.trim() || '미입력'}`,
      `- 상담 분야: ${topic}`,
      memo.trim() ? `- 문의 내용: ${memo.trim()}` : '',
      checkedItems.length > 0
        ? `- 셀프 체크 증상(${checkedItems.length}건): ${checkedItems.join(' / ')}`
        : '',
      latestChalsaek ? `- 최근 찰색 기록: ${latestChalsaek}` : '',
    ].filter(Boolean);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-[2px] flex justify-center items-end sm:items-center">
      <div className="w-full max-w-[480px] max-h-[86vh] bg-[#FBF8F4] rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden shadow-2xl">
        <div className="p-4 bg-white border-b border-[#EDE4DA] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src="/images/logo.png"
              alt="명산 관상컨설팅"
              className="h-6 w-auto object-contain mix-blend-multiply"
            />
            <div>
              <h2 className="text-sm font-bold text-[#14233C]">1:1 관상 컨설팅 신청</h2>
              <p className="text-[11px] text-[#7A6A60]">
                셀프 체크 결과를 담아 상담 신청서를 작성하세요
              </p>
            </div>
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

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-bold text-[#5C4E45] mb-1">
                성함 (또는 닉네임)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="예: 홍길동"
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E5DBD0] text-xs outline-none focus:border-[#14233C]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#5C4E45] mb-1">
                나이 (유년도 참고)
              </label>
              <input
                type="text"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="예: 38세"
                className="w-full px-3 py-2 rounded-xl bg-white border border-[#E5DBD0] text-xs outline-none focus:border-[#14233C]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5C4E45] mb-1.5">
              궁금한 상담 분야
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                    topic === t
                      ? 'bg-[#14233C] text-white border-[#14233C]'
                      : 'bg-white text-[#4A3E37] border-[#E5DBD0]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#5C4E45] mb-1">
              상담 메모 (선택)
            </label>
            <textarea
              rows={3}
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="궁금한 부위나 현재 고민을 자유롭게 적어주세요."
              className="w-full px-3 py-2 rounded-xl bg-white border border-[#E5DBD0] text-xs outline-none focus:border-[#14233C] resize-none"
            />
          </div>

          {/* Attached summary preview */}
          {(checkedItems.length > 0 || latestChalsaek) && (
            <div className="rounded-2xl bg-white border border-[#EDE4DA] p-3 text-[11px] text-[#5C4E45] space-y-1">
              <div className="flex items-center gap-1 font-bold text-[#9A6B2F]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>자동 첨부되는 내 체크 기록</span>
              </div>
              {checkedItems.length > 0 && (
                <p>• 셀프 체크 증상: {checkedItems.length}건 포함</p>
              )}
              {latestChalsaek && <p>• 최근 찰색 기록: {latestChalsaek}</p>}
            </div>
          )}

          <button
            type="button"
            onClick={handleCopyInquiry}
            className="w-full flex items-center justify-center gap-1.5 py-3 rounded-2xl bg-[#14233C] text-white text-xs font-bold shadow-sm hover:bg-[#1E3356] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-300" />
                <span>신청서가 복사되었습니다! (카톡·문자로 바로 붙여넣기)</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>상담 신청서 내용 복사하기</span>
              </>
            )}
          </button>

          <div className="rounded-2xl bg-[#9A6B2F]/10 border border-[#9A6B2F]/25 p-3 flex items-start gap-2 text-[11px] text-[#5E401B] leading-relaxed">
            <MessageCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#9A6B2F]" />
            <span>
              위 버튼으로 신청서를 복사하신 뒤 <strong>명산 관상컨설팅</strong> 공식 상담 채널(카카오톡·문자·이메일)에 붙여넣어 보내주시면 정밀 상담을 안내해 드립니다.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
