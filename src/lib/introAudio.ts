import { assetUrl } from './assetUrl';

export const INTRO_AUDIO_SRC = assetUrl('audio/samplecut-sample-0m59s-1m16s.mp3');
export const INTRO_DURATION_SEC = 16.9;

export interface IntroAudioController {
  audio: HTMLAudioElement;
  playFrom: (timeSec: number) => Promise<boolean>;
  setMuted: (muted: boolean) => void;
  getBassEnergy: () => number;
  cleanup: () => void;
}

export function createIntroAudioController(): IntroAudioController {
  const audio = new Audio(INTRO_AUDIO_SRC);
  audio.preload = 'auto';
  audio.crossOrigin = 'anonymous';

  let audioCtx: AudioContext | null = null;
  let analyser: AnalyserNode | null = null;
  let freqData: Uint8Array<ArrayBuffer> | null = null;
  let sourceNode: MediaElementAudioSourceNode | null = null;
  let cleanedUp = false;

  const ensureAnalyser = () => {
    if (audioCtx || cleanedUp) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.78;
      sourceNode = audioCtx.createMediaElementSource(audio);
      sourceNode.connect(analyser);
      analyser.connect(audioCtx.destination);
      freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    } catch {
      // Fallback silently if Web Audio API is unavailable
    }
  };

  const playFrom = async (timeSec: number): Promise<boolean> => {
    if (cleanedUp) return false;
    try {
      ensureAnalyser();
      if (audioCtx && audioCtx.state === 'suspended') {
        await audioCtx.resume();
      }
      if (Math.abs(audio.currentTime - timeSec) > 0.25) {
        audio.currentTime = Math.min(Math.max(timeSec, 0), INTRO_DURATION_SEC - 0.1);
      }
      if (audio.paused) {
        await audio.play();
      }
      return true;
    } catch {
      return false;
    }
  };

  const setMuted = (muted: boolean) => {
    audio.muted = muted;
  };

  const getBassEnergy = (): number => {
    if (!analyser || !freqData || audio.paused || audio.muted) return 0;
    analyser.getByteFrequencyData(freqData);
    // Average lowest 6 bins for sub-bass & kick energy (0..1)
    let sum = 0;
    const bins = Math.min(6, freqData.length);
    for (let i = 0; i < bins; i++) {
      sum += freqData[i];
    }
    return sum / (bins * 255);
  };

  const cleanup = () => {
    if (cleanedUp) return;
    cleanedUp = true;
    try {
      audio.pause();
      audio.currentTime = 0;
      audio.src = '';
    } catch {
      // ignore
    }
    try {
      sourceNode?.disconnect();
      analyser?.disconnect();
      if (audioCtx && audioCtx.state !== 'closed') {
        void audioCtx.close();
      }
    } catch {
      // ignore
    }
  };

  return { audio, playFrom, setMuted, getBassEnergy, cleanup };
}
