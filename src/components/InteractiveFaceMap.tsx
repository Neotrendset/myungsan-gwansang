import React from 'react';
import { ZoomIn, ZoomOut } from 'lucide-react';
import { AppMode, FaceRegion, SubViewType } from '../types/face';
import { VIEW_CONFIG } from '../data/faceData';

interface InteractiveFaceMapProps {
  subView: SubViewType;
  mode: AppMode;
  regions: FaceRegion[];
  selectedRegionId: string | null;
  isZoomed: boolean;
  showThreeJung?: boolean;
  onToggleZoom: () => void;
  onSelectRegion: (region: FaceRegion) => void;
}

export const InteractiveFaceMap: React.FC<InteractiveFaceMapProps> = ({
  subView,
  mode,
  regions,
  selectedRegionId,
  isZoomed,
  showThreeJung = false,
  onToggleZoom,
  onSelectRegion,
}) => {
  const config = VIEW_CONFIG[subView];
  const imageSrc =
    subView === 'face' && mode === 'physiognomy'
      ? '/images/face-physiognomy.png'
      : config.image;
  const accentColor = mode === 'health' ? '#9E3B57' : '#9A6B2F';
  const accentFill = mode === 'health' ? 'rgba(158, 59, 87, 0.22)' : 'rgba(154, 107, 47, 0.22)';
  const idleFill = mode === 'health' ? 'rgba(158, 59, 87, 0.06)' : 'rgba(154, 107, 47, 0.06)';

  const getRegionCoords = (region: FaceRegion) =>
    subView === 'face' && mode === 'physiognomy' && region.physiognomyCoords
      ? region.physiognomyCoords
      : region.coords;

  const activeRegion = regions.find((r) => r.id === selectedRegionId);
  const primaryCoord = activeRegion ? getRegionCoords(activeRegion)[0] : undefined;
  const originX = primaryCoord ? (primaryCoord.cx / config.width) * 100 : 50;
  const originY = primaryCoord ? (primaryCoord.cy / config.height) * 100 : 50;
  const shouldZoom = isZoomed && Boolean(primaryCoord);

  return (
    <div className="relative w-full max-w-[420px] mx-auto select-none">
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgb(38,31,27,0.08)] border border-[#E9E0D6]">
        {/* Focus Zoom Toggle Button */}
        {selectedRegionId && (
          <button
            type="button"
            onClick={onToggleZoom}
            className="absolute top-3 right-3 z-20 flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/92 backdrop-blur-xs border border-[#E5DBD0] shadow-sm text-[11px] font-bold text-[#261F1B] hover:bg-white"
            aria-label={shouldZoom ? '전체 보기' : '선택 부위 확대'}
          >
            {shouldZoom ? (
              <>
                <ZoomOut className="w-3.5 h-3.5 text-[#9E3B57]" />
                <span>전체 보기</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3.5 h-3.5 text-[#9E3B57]" />
                <span>부위 확대</span>
              </>
            )}
          </button>
        )}

        <div
          className="relative w-full transition-transform duration-300 ease-out"
          style={{
            transformOrigin: `${originX}% ${originY}%`,
            transform: shouldZoom ? 'scale(1.75)' : 'scale(1)',
          }}
        >
          <img
            src={imageSrc}
            alt={config.title}
            className="w-full h-auto block pointer-events-none"
            draggable={false}
          />

          <svg
            viewBox={`0 0 ${config.width} ${config.height}`}
            className="absolute inset-0 w-full h-full touch-manipulation"
            aria-label={config.title}
          >
            {/* 3정(三停) Horizontal Guide Lines */}
            {subView === 'face' && mode === 'physiognomy' && showThreeJung && (
              <g className="pointer-events-none">
                <line x1="50" y1="312" x2="670" y2="312" stroke="#9A6B2F" strokeWidth="2.5" strokeDasharray="8 6" />
                <line x1="50" y1="578" x2="670" y2="578" stroke="#9A6B2F" strokeWidth="2.5" strokeDasharray="8 6" />
                <rect x="20" y="205" width="128" height="28" rx="14" fill="rgba(20, 35, 60, 0.82)" />
                <text x="84" y="224" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">상정 (15~30세)</text>
                <rect x="20" y="425" width="128" height="28" rx="14" fill="rgba(20, 35, 60, 0.82)" />
                <text x="84" y="444" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">중정 (31~50세)</text>
                <rect x="20" y="675" width="128" height="28" rx="14" fill="rgba(20, 35, 60, 0.82)" />
                <text x="84" y="694" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">하정 (51세~)</text>
              </g>
            )}
            {regions.map((region) => {
              const isSelected = region.id === selectedRegionId;
              return (
                <g
                  key={region.id}
                  onClick={() => onSelectRegion(region)}
                  className="cursor-pointer group"
                  role="button"
                  tabIndex={0}
                  aria-label={`${region.name} 선택`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectRegion(region);
                    }
                  }}
                >
                  {getRegionCoords(region).map((coord, idx) => (
                    <React.Fragment key={`${region.id}-${idx}`}>
                      {isSelected && (
                        <ellipse
                          cx={coord.cx}
                          cy={coord.cy}
                          rx={(coord.rx ?? 36) + 8}
                          ry={(coord.ry ?? 28) + 8}
                          fill="none"
                          stroke={accentColor}
                          strokeWidth={3}
                          className="hotspot-pulse"
                        />
                      )}
                      <ellipse
                        cx={coord.cx}
                        cy={coord.cy}
                        rx={coord.rx ?? 36}
                        ry={coord.ry ?? 28}
                        fill={isSelected ? accentFill : idleFill}
                        stroke={isSelected ? accentColor : 'rgba(255,255,255,0.45)'}
                        strokeWidth={isSelected ? 3 : 1.5}
                        strokeDasharray={isSelected ? undefined : '5 4'}
                        className="transition-all duration-200 hover:fill-black/10"
                      />
                      {subView === 'face' && mode === 'physiognomy' && region.palace && idx === 0 && (
                        <g className="pointer-events-none">
                          <rect
                            x={coord.cx - 46}
                            y={coord.cy - 13}
                            width={92}
                            height={24}
                            rx={12}
                            fill={isSelected ? '#9A6B2F' : 'rgba(38, 31, 27, 0.72)'}
                          />
                          <text
                            x={coord.cx}
                            y={coord.cy + 3}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="13"
                            fontWeight="600"
                          >
                            {region.palace.split('(')[0].split('·')[0].trim()}
                          </text>
                        </g>
                      )}
                    </React.Fragment>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
};
