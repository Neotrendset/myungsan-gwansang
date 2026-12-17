import React from 'react';
import { BookOpen, FlaskConical } from 'lucide-react';
import { EvidenceTag } from '../../types/iching';

interface EvidenceBadgeProps {
  tag: EvidenceTag;
  size?: 'xs' | 'sm';
}

export const EvidenceBadge: React.FC<EvidenceBadgeProps> = ({ tag, size = 'xs' }) => {
  const isClassical = tag === 'classical';
  const padding = size === 'xs' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-[11px]';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-bold border shrink-0 ${padding} ${
        isClassical
          ? 'bg-[#FDF6EC] text-[#8C581A] border-[#E6CFAF]'
          : 'bg-[#EEF2FA] text-[#284472] border-[#C6D4EC]'
      }`}
    >
      {isClassical ? (
        <BookOpen className="w-3 h-3" />
      ) : (
        <FlaskConical className="w-3 h-3" />
      )}
      <span>{isClassical ? '고전 전승' : '연구 모형'}</span>
    </span>
  );
};
