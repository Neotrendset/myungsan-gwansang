import React, { useMemo } from 'react';
import { GLOSSARY_ENTRIES } from '../../data/glossaryData';

export type OpenGlossaryHandler = (termId: string) => void;

interface GlossaryTermProps {
  id: string;
  children: React.ReactNode;
  onOpenGlossary: OpenGlossaryHandler;
}

export const GlossaryTerm: React.FC<GlossaryTermProps> = ({
  id,
  children,
  onOpenGlossary,
}) => {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onOpenGlossary(id);
      }}
      className="inline text-left font-bold text-[#8C581A] underline decoration-dotted decoration-[#9A6B2F]/70 underline-offset-3 hover:bg-[#FDF6EC] hover:text-[#14233C] rounded-xs px-0.5 transition-colors cursor-pointer"
      title="클릭하여 용어사전 보기"
    >
      {children}
    </button>
  );
};

// Build longest-first token -> entryId map (only terms/aliases >= 2 chars to avoid false positives)
const TERM_MAP = (() => {
  const pairs: { token: string; id: string }[] = [];
  for (const entry of GLOSSARY_ENTRIES) {
    if (entry.term.length >= 2) {
      pairs.push({ token: entry.term, id: entry.id });
    }
    if (entry.aliases) {
      for (const alias of entry.aliases) {
        if (alias.length >= 2) {
          pairs.push({ token: alias, id: entry.id });
        }
      }
    }
  }
  pairs.sort((a, b) => b.token.length - a.token.length);
  const map = new Map<string, string>();
  for (const p of pairs) {
    if (!map.has(p.token)) map.set(p.token, p.id);
  }
  return map;
})();

const ESCAPED_TOKENS = Array.from(TERM_MAP.keys()).map((t) =>
  t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
);
const TERM_REGEX = new RegExp(`(${ESCAPED_TOKENS.join('|')})`, 'g');

interface GlossaryTextProps {
  text: string;
  onOpenGlossary?: OpenGlossaryHandler;
}

export const GlossaryText: React.FC<GlossaryTextProps> = ({
  text,
  onOpenGlossary,
}) => {
  const parts = useMemo(() => {
    if (!onOpenGlossary || !text) return [text];
    return text.split(TERM_REGEX);
  }, [text, onOpenGlossary]);

  if (!onOpenGlossary) return <>{text}</>;

  return (
    <>
      {parts.map((part, idx) => {
        const termId = TERM_MAP.get(part);
        if (termId) {
          return (
            <GlossaryTerm
              key={`${termId}-${idx}`}
              id={termId}
              onOpenGlossary={onOpenGlossary}
            >
              {part}
            </GlossaryTerm>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};
