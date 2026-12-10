import React from 'react';
import { AppMode, FaceRegion, SubViewType } from '../types/face';
import { VIEW_CONFIG } from '../data/faceData';

interface InteractiveFaceMapProps {
  subView: SubViewType;
  mode: AppMode;
  regions: FaceRegion[];
  selectedRegionId: string | null;
  onSelectRegion: (region: FaceRegion) => void;
}

export const InteractiveFaceMap: React.FC<InteractiveFaceMapProps> = ({
  subView,
  mode,
  regions,
  selectedRegionId,
  onSelectRegion,
}) => {
  const config = VIEW_CONFIG[subView];
  const accentColor = mode === 'health' ? '#9E3B57' : '#9A6B2F';
  const accentFill = mode === 'health' ? 'rgba(158, 59, 87, 0.22)' : 'rgba(154, 107, 47, 0.22)';
  const idleFill = mode === 'health' ? 'rgba(158, 59, 87, 0.06)' : 'rgba(154, 107, 47, 0.06)';

  return (
    <div className="relative w-full max-w-[420px] mx-auto select-none">
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgb(38,31,27,0.08)] border border-[#E9E0D6]">
        <img
          src={config.image}
          alt={config.title}
          className="w-full h-auto block pointer-events-none"
          draggable={false}
        />

        <svg
          viewBox={`0 0 ${config.width} ${config.height}`}
          className="absolute inset-0 w-full h-full touch-manipulation"
          aria-label={config.title}
        >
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
                {region.coords.map((coord, idx) => (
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
  );
};
