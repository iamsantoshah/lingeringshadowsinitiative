'use client';

import { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export default function AmbientSoundEngine() {
  const [isPlaying, setIsPlaying] = useState(false);
  const volume = 0.06;
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);
  const gainNodeRef = useRef<GainNode | null>(null);

  const toggleSound = () => {
    if (isPlaying) {
      if (gainNodeRef.current && audioCtxRef.current) {
        gainNodeRef.current.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.4);
        setTimeout(() => {
          oscillatorsRef.current.forEach((osc) => {
            try {
              osc.stop();
              osc.disconnect();
            } catch {
              // Ignore already-stopped oscillator nodes
            }
          });
          oscillatorsRef.current = [];
          setIsPlaying(false);
        }, 400);
      }
    } else {
      try {
        const AudioContextClass = window.AudioContext
          || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
        masterGain.connect(ctx.destination);
        gainNodeRef.current = masterGain;

        const freqs = [73.42, 110.0, 146.83, 185.0];
        const oscs: OscillatorNode[] = [];

        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const panner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
          const oscGain = ctx.createGain();

          osc.type = idx === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.setValueAtTime(0.08 + idx * 0.04, ctx.currentTime);
          lfoGain.gain.setValueAtTime(0.75, ctx.currentTime);
          lfo.connect(osc.frequency);
          lfo.start();

          oscGain.gain.setValueAtTime(0.022 / (idx + 1), ctx.currentTime);

          if (panner) {
            panner.pan.setValueAtTime(idx % 2 === 0 ? -0.28 : 0.28, ctx.currentTime);
            osc.connect(oscGain);
            oscGain.connect(panner);
            panner.connect(masterGain);
          } else {
            osc.connect(oscGain);
            oscGain.connect(masterGain);
          }

          osc.start();
          oscs.push(osc);
        });

        oscillatorsRef.current = oscs;
        masterGain.gain.setTargetAtTime(volume, ctx.currentTime, 1.2);
        setIsPlaying(true);
      } catch {
        // AudioContext requires user gesture in browsers
      }
    }
  };

  useEffect(() => () => {
    oscillatorsRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // Ignore cleanup errors on already-disposed nodes
      }
    });
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close().catch(() => {});
    }
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 print:hidden">
      <button
        type="button"
        onClick={toggleSound}
        aria-label={isPlaying ? 'Mute ambient reading tone' : 'Play quiet ambient reading tone'}
        title={isPlaying ? 'Mute reading ambience' : 'Quiet reading ambience'}
        className={`group flex items-center gap-2 px-3.5 py-2 rounded-full border transition-all duration-300 text-xs font-sans shadow-paper backdrop-blur-sm ${
          isPlaying
            ? 'bg-charcoal text-paper-white border-lavender-periwinkle'
            : 'bg-paper-white/95 text-umber border-lavender-periwinkle/55 hover:border-lavender-violet hover:text-charcoal'
        }`}
      >
        {isPlaying ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-butter" />
            <span className="font-hand text-xs tracking-wide hidden sm:inline text-paper-white">
              Ambience on
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-umber group-hover:text-lavender-ink transition-colors" />
            <span className="font-hand text-xs tracking-wide hidden sm:inline">
              Ambience
            </span>
          </>
        )}
      </button>
    </div>
  );
}
