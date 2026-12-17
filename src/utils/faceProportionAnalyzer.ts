import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';

export interface FaceProportionResult {
  upperRatio: number;
  middleRatio: number;
  lowerRatio: number;
  symmetryScore: number;
  keyPoints: {
    foreheadTop: { x: number; y: number };
    browCenter: { x: number; y: number };
    noseTip: { x: number; y: number };
    chinBottom: { x: number; y: number };
    leftEye: { x: number; y: number };
    rightEye: { x: number; y: number };
    leftCheek: { x: number; y: number };
    rightCheek: { x: number; y: number };
    mouthLeft: { x: number; y: number };
    mouthRight: { x: number; y: number };
  };
}

let landmarkerInstance: Promise<FaceLandmarker> | null = null;

async function getProportionLandmarker(): Promise<FaceLandmarker> {
  if (!landmarkerInstance) {
    landmarkerInstance = (async () => {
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
  return landmarkerInstance;
}

export async function analyzeFaceProportions(
  image: HTMLImageElement,
): Promise<FaceProportionResult> {
  const landmarker = await getProportionLandmarker();
  const result = landmarker.detect(image);
  const lm = result.faceLandmarks?.[0];
  if (!lm || lm.length < 468) {
    throw new Error('정면 얼굴을 인식하지 못했습니다. 정면을 바라본 밝은 사진을 사용해 주세요.');
  }

  // Standard MediaPipe FaceMesh landmark indices
  const foreheadTop = { x: lm[10].x, y: lm[10].y };
  const browCenter = { x: lm[9].x, y: lm[9].y };
  const noseTip = { x: lm[2].x, y: lm[2].y };
  const chinBottom = { x: lm[152].x, y: lm[152].y };
  const leftEye = { x: lm[468]?.x ?? lm[33].x, y: lm[468]?.y ?? lm[33].y };
  const rightEye = { x: lm[473]?.x ?? lm[263].x, y: lm[473]?.y ?? lm[263].y };
  const leftCheek = { x: lm[234].x, y: lm[234].y };
  const rightCheek = { x: lm[454].x, y: lm[454].y };
  const mouthLeft = { x: lm[61].x, y: lm[61].y };
  const mouthRight = { x: lm[291].x, y: lm[291].y };

  // Estimate hairline slightly above landmark 10 for upper-third proportion
  const faceHeight = Math.max(0.05, chinBottom.y - foreheadTop.y);
  const estimatedHairlineY = Math.max(0, foreheadTop.y - faceHeight * 0.12);

  const upperH = Math.max(0.01, browCenter.y - estimatedHairlineY);
  const middleH = Math.max(0.01, noseTip.y - browCenter.y);
  const lowerH = Math.max(0.01, chinBottom.y - noseTip.y);
  const totalH = upperH + middleH + lowerH;

  const upperRatio = Math.round((upperH / totalH) * 100);
  const middleRatio = Math.round((middleH / totalH) * 100);
  const lowerRatio = Math.max(1, 100 - upperRatio - middleRatio);

  // Left-right symmetry relative to nose/brow midline
  const midX = (browCenter.x + noseTip.x) / 2;
  const eyeDiff = Math.abs(Math.abs(leftEye.x - midX) - Math.abs(rightEye.x - midX));
  const cheekDiff = Math.abs(Math.abs(leftCheek.x - midX) - Math.abs(rightCheek.x - midX));
  const mouthDiff = Math.abs(Math.abs(mouthLeft.x - midX) - Math.abs(mouthRight.x - midX));
  const avgDiff = (eyeDiff + cheekDiff + mouthDiff) / 3;
  const symmetryScore = Math.max(50, Math.min(99, Math.round((1 - avgDiff * 8) * 100)));

  return {
    upperRatio,
    middleRatio,
    lowerRatio,
    symmetryScore,
    keyPoints: {
      foreheadTop: { x: foreheadTop.x, y: estimatedHairlineY },
      browCenter,
      noseTip,
      chinBottom,
      leftEye,
      rightEye,
      leftCheek,
      rightCheek,
      mouthLeft,
      mouthRight,
    },
  };
}
