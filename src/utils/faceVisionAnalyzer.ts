import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';
import { LusterState } from '../data/chalsaekData';

export interface AnalyzedROI {
  zoneId: string;
  x: number; // normalized 0..1
  y: number; // normalized 0..1
  rgb: [number, number, number];
  suggestedColorId: string;
  suggestedLuster: LusterState;
  lusterScore: number; // 0..100
  note: string;
}

export interface FaceAnalysisResult {
  width: number;
  height: number;
  whiteBalanceApplied: boolean;
  rois: AnalyzedROI[];
}

let landmarkerPromise: Promise<FaceLandmarker> | null = null;

async function getFaceLandmarker(): Promise<FaceLandmarker> {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.22-rc.20250304/wasm',
      );
      return FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
          delegate: 'GPU',
        },
        runningMode: 'IMAGE',
        numFaces: 1,
      });
    })();
  }
  return landmarkerPromise;
}

interface PatchStats {
  r: number;
  g: number;
  b: number;
  luma: number;
  redness: number;
  yellowness: number;
  saturation: number;
  lusterScore: number;
}

function samplePatch(
  ctx: CanvasRenderingContext2D,
  nx: number,
  ny: number,
  width: number,
  height: number,
): PatchStats {
  const cx = Math.round(nx * width);
  const cy = Math.round(ny * height);
  const radius = Math.max(6, Math.round(Math.min(width, height) * 0.02));

  const x0 = Math.max(0, cx - radius);
  const y0 = Math.max(0, cy - radius);
  const x1 = Math.min(width - 1, cx + radius);
  const y1 = Math.min(height - 1, cy + radius);
  const w = Math.max(1, x1 - x0 + 1);
  const h = Math.max(1, y1 - y0 + 1);

  const data = ctx.getImageData(x0, y0, w, h).data;
  const lumas: number[] = [];
  let sumR = 0;
  let sumG = 0;
  let sumB = 0;
  let count = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    sumR += r;
    sumG += g;
    sumB += b;
    lumas.push(luma);
    count++;
  }

  if (count === 0) {
    return {
      r: 200,
      g: 170,
      b: 150,
      luma: 175,
      redness: 30,
      yellowness: 35,
      saturation: 0.25,
      lusterScore: 50,
    };
  }

  const r = sumR / count;
  const g = sumG / count;
  const b = sumB / count;
  const meanLuma = 0.299 * r + 0.587 * g + 0.114 * b;

  // Specular highlight / luster estimation: pixels brighter than local mean + smooth gradient
  let specularCount = 0;
  let varianceSum = 0;
  for (const l of lumas) {
    const diff = l - meanLuma;
    varianceSum += diff * diff;
    if (diff > 10) specularCount++;
  }
  const stdDev = Math.sqrt(varianceSum / count);
  const specularRatio = specularCount / count;
  // Balanced luster: bright reflection without harsh dry roughness
  const rawLuster = Math.min(
    100,
    Math.max(0, Math.round(specularRatio * 180 + (meanLuma / 255) * 35 - stdDev * 0.4 + 20)),
  );

  const maxC = Math.max(r, g, b);
  const minC = Math.min(r, g, b);
  const saturation = maxC > 0 ? (maxC - minC) / maxC : 0;

  return {
    r,
    g,
    b,
    luma: meanLuma,
    redness: r - g,
    yellowness: (r + g) / 2 - b,
    saturation,
    lusterScore: rawLuster,
  };
}

function classifyColorAndLuster(
  patch: PatchStats,
  baseline: PatchStats,
): { colorId: string; luster: LusterState; note: string } {
  const dLuma = patch.luma - baseline.luma;
  const dRed = patch.redness - baseline.redness;
  const dYellow = patch.yellowness - baseline.yellowness;
  const luster: LusterState = patch.lusterScore >= 52 ? 'glossy' : 'dull';

  // Relative classification against the person's own skin baseline
  if (dLuma < -28) {
    if (patch.b > patch.r * 0.88) {
      return { colorId: 'blue', luster, note: '기준 피부보다 어둡고 푸른 기운이 감돌음' };
    }
    return {
      colorId: dLuma < -45 ? 'black' : 'dark',
      luster,
      note: '기준 피부보다 명도가 낮고 거무스름한 편',
    };
  }

  if (dRed > 14) {
    if (patch.b > patch.g * 0.95) {
      return { colorId: 'purple', luster, note: '붉은 기운과 푸른 기운이 섞인 자줏빛' };
    }
    return {
      colorId: dRed > 24 ? 'red' : 'pink',
      luster,
      note: dRed > 24 ? '기준 피부보다 붉은 기가 뚜렷함' : '옅은 홍조가 감도는 상태',
    };
  }

  if (dYellow > 12) {
    return { colorId: 'yellow', luster, note: '기준 피부보다 노란빛이 두드러짐' };
  }

  if (dLuma > 18 && patch.saturation < baseline.saturation - 0.04) {
    return {
      colorId: patch.luma > 205 ? 'white' : 'pale',
      luster,
      note: '기준 피부보다 희고 핏기가 옅은 편',
    };
  }

  if (patch.saturation < 0.16) {
    return { colorId: 'hazy', luster, note: '채도가 낮고 다소 흐릿한(몽색) 톤' };
  }

  // Default healthy warm baseline
  return {
    colorId: patch.yellowness >= patch.redness ? 'yellow' : 'pink',
    luster,
    note: '전반적으로 균형 잡힌 피부 톤',
  };
}

export async function analyzeFaceImage(
  img: HTMLImageElement,
  options: { autoWhiteBalance?: boolean } = {},
): Promise<FaceAnalysisResult> {
  const { autoWhiteBalance = true } = options;
  const landmarker = await getFaceLandmarker();

  // Draw scaled image onto offscreen canvas (max 720px for fast pixel sampling)
  const maxDim = 720;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas context unavailable');
  ctx.drawImage(img, 0, 0, width, height);

  const result = landmarker.detect(canvas);
  if (!result.faceLandmarks || result.faceLandmarks.length === 0) {
    throw new Error('얼굴을 인식하지 못했습니다. 정면이 잘 보이는 밝은 사진으로 다시 시도해 주세요.');
  }

  const lm = result.faceLandmarks[0];

  // Optional Sclera-anchored Gray-World White Balance correction
  let whiteBalanceApplied = false;
  if (autoWhiteBalance && lm[133] && lm[362]) {
    // Sample small sclera patches near inner eye corners (slightly outward toward iris)
    const leftScleraX = lm[133].x * 0.7 + lm[33].x * 0.3;
    const leftScleraY = lm[133].y * 0.7 + lm[159].y * 0.3;
    const rightScleraX = lm[362].x * 0.7 + lm[263].x * 0.3;
    const rightScleraY = lm[362].y * 0.7 + lm[386].y * 0.3;

    const s1 = samplePatch(ctx, leftScleraX, leftScleraY, width, height);
    const s2 = samplePatch(ctx, rightScleraX, rightScleraY, width, height);
    const sr = (s1.r + s2.r) / 2;
    const sg = (s1.g + s2.g) / 2;
    const sb = (s1.b + s2.b) / 2;
    const avg = (sr + sg + sb) / 3;

    if (sr > 40 && sg > 40 && sb > 40 && avg > 40) {
      const clampGain = (g: number) => Math.max(0.82, Math.min(1.18, g));
      const gainR = clampGain(avg / sr);
      const gainG = clampGain(avg / sg);
      const gainB = clampGain(avg / sb);

      const imgData = ctx.getImageData(0, 0, width, height);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        d[i] = Math.min(255, Math.round(d[i] * gainR));
        d[i + 1] = Math.min(255, Math.round(d[i + 1] * gainG));
        d[i + 2] = Math.min(255, Math.round(d[i + 2] * gainB));
      }
      ctx.putImageData(imgData, 0, 0);
      whiteBalanceApplied = true;
    }
  }

  // Baseline skin tone from forehead + both cheeks
  const foreheadPatch = samplePatch(ctx, lm[10].x, lm[10].y, width, height);
  const leftCheekPatch = samplePatch(ctx, lm[50].x, lm[50].y, width, height);
  const rightCheekPatch = samplePatch(ctx, lm[280].x, lm[280].y, width, height);
  const baseline: PatchStats = {
    r: (foreheadPatch.r + leftCheekPatch.r + rightCheekPatch.r) / 3,
    g: (foreheadPatch.g + leftCheekPatch.g + rightCheekPatch.g) / 3,
    b: (foreheadPatch.b + leftCheekPatch.b + rightCheekPatch.b) / 3,
    luma: (foreheadPatch.luma + leftCheekPatch.luma + rightCheekPatch.luma) / 3,
    redness: (foreheadPatch.redness + leftCheekPatch.redness + rightCheekPatch.redness) / 3,
    yellowness: (foreheadPatch.yellowness + leftCheekPatch.yellowness + rightCheekPatch.yellowness) / 3,
    saturation: (foreheadPatch.saturation + leftCheekPatch.saturation + rightCheekPatch.saturation) / 3,
    lusterScore: (foreheadPatch.lusterScore + leftCheekPatch.lusterScore + rightCheekPatch.lusterScore) / 3,
  };

  const zoneCoords: { zoneId: string; x: number; y: number }[] = [
    { zoneId: 'myeonggung', x: lm[9].x, y: lm[9].y },
    { zoneId: 'right_angle', x: lm[33].x, y: lm[129].y },
    { zoneId: 'cheeks', x: lm[280].x, y: lm[280].y },
    { zoneId: 'myeongmun', x: lm[234].x * 0.78 + lm[50].x * 0.22, y: lm[234].y },
    { zoneId: 'jangjeon', x: (lm[61].x + lm[206].x) / 2, y: (lm[61].y + lm[206].y) / 2 },
    { zoneId: 'lower_chin', x: (lm[152].x + lm[175].x) / 2, y: (lm[152].y + lm[175].y) / 2 },
  ];

  const rois: AnalyzedROI[] = zoneCoords.map(({ zoneId, x, y }) => {
    const patch = samplePatch(ctx, x, y, width, height);
    const { colorId, luster, note } = classifyColorAndLuster(patch, baseline);
    return {
      zoneId,
      x,
      y,
      rgb: [Math.round(patch.r), Math.round(patch.g), Math.round(patch.b)],
      suggestedColorId: colorId,
      suggestedLuster: luster,
      lusterScore: patch.lusterScore,
      note,
    };
  });

  return { width, height, whiteBalanceApplied, rois };
}
