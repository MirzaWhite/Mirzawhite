"use client";

import { Volume2, VolumeX } from "lucide-react";
import { useRef, useState } from "react";

export function CinematicAudio() {
  const [enabled, setEnabled] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);

  const toggle = async () => {
    if (!enabled) {
      const context = new AudioContext();
      const master = context.createGain();
      master.gain.value = 0.035;
      master.connect(context.destination);

      const noiseBuffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) data[i] = (Math.random() * 2 - 1) * 0.18;
      const noise = context.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;

      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 420;

      const oscillator = context.createOscillator();
      oscillator.type = "sine";
      oscillator.frequency.value = 48;
      const pulse = context.createGain();
      pulse.gain.value = 0.012;

      noise.connect(filter).connect(master);
      oscillator.connect(pulse).connect(master);
      noise.start();
      oscillator.start();

      contextRef.current = context;
      masterRef.current = master;
      setEnabled(true);
      return;
    }

    if (masterRef.current && contextRef.current) {
      masterRef.current.gain.exponentialRampToValueAtTime(0.0001, contextRef.current.currentTime + 0.35);
      window.setTimeout(() => contextRef.current?.close(), 420);
    }
    setEnabled(false);
  };

  return (
    <button
      aria-label="Toggle cinematic ambience"
      onClick={toggle}
      className="fixed bottom-5 right-5 z-50 grid size-12 place-items-center rounded-full border border-white/10 bg-black/40 text-porcelain backdrop-blur-xl transition hover:border-resonance/60 hover:text-resonance"
    >
      {enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
}
