import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type PetalConfig = {
  id: number;
  left: string;
  duration: string;
  delay: string;
  drift: string;
  scale: string;
  opacity: string;
  tone: "burgundy" | "blush" | "rose";
};

const PETALS: PetalConfig[] = [
  {
    id: 1,
    left: "4%",
    duration: "15s",
    delay: "-2s",
    drift: "38px",
    scale: "0.62",
    opacity: "0.52",
    tone: "burgundy",
  },
  {
    id: 2,
    left: "9%",
    duration: "18s",
    delay: "-10s",
    drift: "-32px",
    scale: "0.55",
    opacity: "0.65",
    tone: "blush",
  },
  {
    id: 3,
    left: "14%",
    duration: "14s",
    delay: "-6s",
    drift: "26px",
    scale: "0.72",
    opacity: "0.48",
    tone: "rose",
  },
  {
    id: 4,
    left: "19%",
    duration: "20s",
    delay: "-14s",
    drift: "-44px",
    scale: "0.58",
    opacity: "0.55",
    tone: "burgundy",
  },
  {
    id: 5,
    left: "24%",
    duration: "16s",
    delay: "-3s",
    drift: "34px",
    scale: "0.66",
    opacity: "0.62",
    tone: "blush",
  },
  {
    id: 6,
    left: "29%",
    duration: "19s",
    delay: "-11s",
    drift: "-28px",
    scale: "0.52",
    opacity: "0.46",
    tone: "rose",
  },
  {
    id: 7,
    left: "34%",
    duration: "13s",
    delay: "-8s",
    drift: "42px",
    scale: "0.68",
    opacity: "0.54",
    tone: "burgundy",
  },
  {
    id: 8,
    left: "39%",
    duration: "17s",
    delay: "-1s",
    drift: "-36px",
    scale: "0.6",
    opacity: "0.68",
    tone: "blush",
  },
  {
    id: 9,
    left: "44%",
    duration: "21s",
    delay: "-15s",
    drift: "24px",
    scale: "0.54",
    opacity: "0.45",
    tone: "rose",
  },
  {
    id: 10,
    left: "49%",
    duration: "15s",
    delay: "-5s",
    drift: "-30px",
    scale: "0.7",
    opacity: "0.52",
    tone: "burgundy",
  },
  {
    id: 11,
    left: "54%",
    duration: "18s",
    delay: "-12s",
    drift: "36px",
    scale: "0.56",
    opacity: "0.66",
    tone: "blush",
  },
  {
    id: 12,
    left: "59%",
    duration: "14s",
    delay: "-4s",
    drift: "-40px",
    scale: "0.64",
    opacity: "0.5",
    tone: "rose",
  },
  {
    id: 13,
    left: "64%",
    duration: "20s",
    delay: "-9s",
    drift: "28px",
    scale: "0.58",
    opacity: "0.52",
    tone: "burgundy",
  },
  {
    id: 14,
    left: "69%",
    duration: "16s",
    delay: "-13s",
    drift: "-26px",
    scale: "0.72",
    opacity: "0.64",
    tone: "blush",
  },
  {
    id: 15,
    left: "74%",
    duration: "19s",
    delay: "-7s",
    drift: "38px",
    scale: "0.55",
    opacity: "0.48",
    tone: "rose",
  },
  {
    id: 16,
    left: "79%",
    duration: "15s",
    delay: "-2s",
    drift: "-34px",
    scale: "0.65",
    opacity: "0.55",
    tone: "burgundy",
  },
  {
    id: 17,
    left: "84%",
    duration: "17s",
    delay: "-10s",
    drift: "30px",
    scale: "0.6",
    opacity: "0.62",
    tone: "blush",
  },
  {
    id: 18,
    left: "89%",
    duration: "22s",
    delay: "-16s",
    drift: "-38px",
    scale: "0.5",
    opacity: "0.46",
    tone: "rose",
  },
  {
    id: 19,
    left: "94%",
    duration: "14s",
    delay: "-6s",
    drift: "26px",
    scale: "0.68",
    opacity: "0.54",
    tone: "burgundy",
  },
  {
    id: 20,
    left: "97%",
    duration: "18s",
    delay: "-11s",
    drift: "-24px",
    scale: "0.58",
    opacity: "0.6",
    tone: "blush",
  },
];

export function AmbientPetalsLayer() {
  const toneClasses = {
    burgundy: "bg-[var(--primary)]/50",
    blush: "bg-[#DF9AA6]/70",
    rose: "bg-[#B45369]/45",
  } as const;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden select-none"
    >
      {PETALS.map((petal) => (
        <div
          className="animate-petal absolute top-0"
          key={petal.id}
          style={
            {
              left: petal.left,
              "--petal-duration": petal.duration,
              "--petal-delay": petal.delay,
              "--petal-drift": petal.drift,
              "--petal-scale": petal.scale,
              "--petal-opacity": petal.opacity,
            } as React.CSSProperties
          }
        >
          <span
            className={`block h-3.5 w-2.5 rounded-tl-full rounded-br-full ${toneClasses[petal.tone]}`}
          />
        </div>
      ))}
    </div>
  );
}

// Gentle romantic harp/chime progression (D major) synthesized softly with Web Audio API
const CHIME_NOTES_HZ = [
  293.66, 369.99, 440.0, 587.33, 440.0, 369.99, 246.94, 293.66, 369.99, 493.88, 369.99, 293.66,
  196.0, 246.94, 293.66, 392.0, 293.66, 246.94, 220.0, 277.18, 329.63, 440.0, 329.63, 277.18,
];

export function AmbientAudioToggle({
  isPlaying,
  onToggle,
}: {
  isPlaying: boolean;
  onToggle: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const stepRef = useRef(0);
  const [useFallbackSynth, setUseFallbackSynth] = useState(false);

  // Play /audio/wedding-song.m4a; only fall back to chime synth if the media file fails to load or is unsupported.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || useFallbackSynth) return;

    if (!isPlaying) {
      if (!audio.paused) {
        audio.pause();
      }
      return;
    }

    audio.volume = 0.6;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err: unknown) => {
        const name = err instanceof Error ? err.name : "";
        if (name === "NotSupportedError") {
          setUseFallbackSynth(true);
        }
      });
    }
  }, [isPlaying, useFallbackSynth]);

  useEffect(() => {
    if (!useFallbackSynth || !isPlaying || typeof window === "undefined") {
      if (audioCtxRef.current && audioCtxRef.current.state === "running") {
        void audioCtxRef.current.suspend();
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }

    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const playNote = () => {
      if (ctx.state !== "running") return;
      const now = ctx.currentTime;
      const freq = CHIME_NOTES_HZ[stepRef.current % CHIME_NOTES_HZ.length];
      stepRef.current += 1;

      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1100, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.032, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.18, now);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 1.9);
      overtone.stop(now + 1.9);
    };

    playNote();
    const timer = window.setInterval(playNote, 920);
    return () => window.clearInterval(timer);
  }, [isPlaying, useFallbackSynth]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        void audioCtxRef.current.close();
        audioCtxRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <audio
        loop
        onError={() => setUseFallbackSynth(true)}
        preload="auto"
        ref={audioRef}
        src="/audio/wedding-song.m4a"
      />
      <button
        aria-label={isPlaying ? "Mute music" : "Play music"}
        className="fixed right-5 bottom-5 z-[90] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--gold)]/45 bg-[var(--primary)]/90 text-[var(--primary-foreground)] shadow-lg backdrop-blur-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
        onClick={onToggle}
        title={isPlaying ? "Mute background music" : "Play background music"}
        type="button"
      >
        {isPlaying ? (
          <Volume2 aria-hidden="true" className="h-5 w-5" />
        ) : (
          <VolumeX aria-hidden="true" className="h-5 w-5" />
        )}
      </button>
    </>
  );
}
