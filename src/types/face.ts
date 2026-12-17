export type AppMode = 'health' | 'physiognomy' | 'chalsaek' | 'iching';
export type SubViewType = 'face' | 'eye' | 'tongue' | 'ear' | 'nail';

export interface AgeMapping {
  minAge: number;
  maxAge: number;
  regionId: string;
  label: string;
  description: string;
}

export interface HotspotCoord {
  cx: number;
  cy: number;
  rx?: number;
  ry?: number;
  label?: string;
}

export interface HealthSymptom {
  condition: string;
  meaning: string;
  advice?: string;
  source: string;
}

export interface PhysiognomyTrait {
  feature: string;
  interpretation: string;
  source: string;
}

export interface FaceRegion {
  id: string;
  numberBadge?: string;
  name: string;
  subName?: string;
  view: SubViewType;
  coords: HotspotCoord[];
  physiognomyCoords?: HotspotCoord[];
  // Health mode data
  healthOrgans?: string[];
  healthSummary?: string;
  healthSymptoms?: HealthSymptom[];
  // Physiognomy mode data
  palace?: string;
  fiveElements?: string;
  ageRange?: string;
  physiognomySummary?: string;
  physiognomyTraits?: PhysiognomyTrait[];
  mindAdvice?: string;
  // Optional reference infographic image
  referenceImage?: string;
}
