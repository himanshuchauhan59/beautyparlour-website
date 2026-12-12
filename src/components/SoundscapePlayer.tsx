"use client";

import { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Sparkles } from "lucide-react";

export default function SoundscapePlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [mode, setMode] = useState<"stream" | "frequency" | "stillness">("frequency");
  const [isOpen, setIsOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ osc1?: OscillatorNode; osc2?: OscillatorNode; gain?: GainNode; filter?: BiquadFilterNode } | null>(null);

  // Safely stop audio synthesis
  const stopAudio = () => {
    try {
      if (nodesRef.current) {
        const { osc1, osc2, gain } = nodesRef.current;
        if (gain && audioCtxRef.current) {
          gain.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.5);
          setTimeout(() => {
            try {
              osc1?.stop();
              osc2?.stop();
              osc1?.disconnect();
              osc2?.disconnect();
              gain.disconnect();
            } catch {
              // Ignore already stopped
            }
          }, 600);
        }
      }
      nodesRef.current = null;
    } catch {
      // Audio context cleanup
    }
  };

  // Start soothing ambient synthesis using harmonic waves
  const startAudio = (selectedMode: "stream" | "frequency" | "stillness") => {
    stopAudio();

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      masterGain.gain.setTargetAtTime(0.06, ctx.currentTime, 1.2); // Very gentle volume

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(selectedMode === "stream" ? 380 : 260, ctx.currentTime);

      // Create warm harmonic oscillators (Binaural 432Hz & gentle fifth harmonic)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();

      if (selectedMode === "frequency") {
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(432, ctx.currentTime); // 432 Hz healing tone
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(216, ctx.currentTime); // Sub-octave warm drone
      } else if (selectedMode === "stream") {
        osc1.type = "triangle";
        osc1.frequency.setValueAtTime(144, ctx.currentTime);
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(288, ctx.currentTime);
      } else {
        // Stillness mode: very low meditative warmth
        osc1.type = "sine";
        osc1.frequency.setValueAtTime(108, ctx.currentTime);
        osc2.type = "sine";
        osc2.frequency.setValueAtTime(162, ctx.currentTime);
      }

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      osc1.start();
      osc2.start();

      nodesRef.current = { osc1, osc2, gain: masterGain, filter };
    } catch {
      // Audio not supported in environment
    }
  };

  const toggleSoundscape = () => {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
    } else {
      startAudio(mode);
      setIsPlaying(true);
    }
  };

  const changeMode = (newMode: "stream" | "frequency" | "stillness") => {
    setMode(newMode);
    if (isPlaying) {
      startAudio(newMode);
    }
  };

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (!isPlaying) toggleSoundscape();
        }}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-[11px] cursor-pointer ${
          isPlaying
            ? "bg-[#1C1917] text-[#FAF7F2] border-[#AA8B62] shadow-sm"
            : "bg-[#EAE2D5]/50 hover:bg-[#EAE2D5] text-[#715A3B] border-[#C2A784]/30"
        }`}
        aria-label="Toggle Sanctuary Ambiance Soundscape"
        title="Sanctuary Acoustic Soundscape"
      >
        {isPlaying ? (
          <>
            <div className="flex items-end gap-0.5 h-3">
              <span className="w-0.5 bg-[#C2A784] animate-eq-1"></span>
              <span className="w-0.5 bg-[#C2A784] animate-eq-2"></span>
              <span className="w-0.5 bg-[#C2A784] animate-eq-3"></span>
            </div>
            <span className="uppercase tracking-wider font-medium text-[10px] hidden sm:inline">Soundscape Active</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#AA8B62]" />
            <span className="uppercase tracking-wider font-medium text-[10px] hidden sm:inline">Play Ambiance</span>
          </>
        )}
      </button>

      {/* Floating Sound Controller Popover */}
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-64 p-4 rounded-xl bg-white/95 backdrop-blur-md border border-[#C2A784]/40 shadow-xl z-50 text-[#1C1917] animate-in fade-in-50 zoom-in-95">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#EAE2D5]">
            <div className="flex items-center gap-1.5 text-xs font-medium text-[#715A3B]">
              <Sparkles className="w-3.5 h-3.5 text-[#AA8B62]" />
              <span className="uppercase tracking-wider text-[10px]">Acoustic Immersion</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#8C827A] hover:text-[#1C1917] text-xs cursor-pointer"
            >
              ✕
            </button>
          </div>

          <p className="text-[11px] text-[#78716C] mb-3 font-light leading-snug">
            Multi-sensory acoustic frequency designed to lower cortisol and harmonize with your private suite visit.
          </p>

          <div className="space-y-1.5 mb-3">
            {[
              { id: "frequency", label: "432Hz Cellular Tone", sub: "Harmonic restorative relaxation" },
              { id: "stream", label: "Kyoto Water Cascade", sub: "Gentle cranial mist rhythm" },
              { id: "stillness", label: "Atelier Deep Silence", sub: "Sub-octave meditative drone" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => changeMode(item.id as "stream" | "frequency" | "stillness")}
                className={`w-full text-left p-2 rounded-md text-xs transition-colors cursor-pointer ${
                  mode === item.id
                    ? "bg-[#FAF7F2] border border-[#AA8B62] font-medium text-[#1C1917]"
                    : "hover:bg-[#FAF7F2] text-[#57534E]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium">{item.label}</span>
                  {mode === item.id && isPlaying && <Volume2 className="w-3 h-3 text-[#AA8B62]" />}
                </div>
                <p className="text-[10px] text-[#8C827A] font-light">{item.sub}</p>
              </button>
            ))}
          </div>

          <button
            onClick={toggleSoundscape}
            className="w-full py-2 rounded-sm bg-[#1C1917] hover:bg-[#AA8B62] text-[#FAF7F2] text-[11px] uppercase tracking-wider font-medium transition-colors text-center cursor-pointer"
          >
            {isPlaying ? "Pause Soundscape" : "Play Soundscape"}
          </button>
        </div>
      )}
    </div>
  );
}

