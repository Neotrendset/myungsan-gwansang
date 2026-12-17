import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision';

let sharedLandmarkerPromise: Promise<FaceLandmarker> | null = null;

/**
 * Shared singleton FaceLandmarker loader so ChalsaekWizard and Module4ObservationLab
 * reuse the same WASM & model instance without duplicate network downloads.
 */
export async function getSharedFaceLandmarker(): Promise<FaceLandmarker> {
  if (!sharedLandmarkerPromise) {
    sharedLandmarkerPromise = (async () => {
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
    })().catch((err) => {
      sharedLandmarkerPromise = null;
      throw err;
    });
  }
  return sharedLandmarkerPromise;
}
