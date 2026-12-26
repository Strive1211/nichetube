"use client";

import { useEffect, useRef, useState } from "react";
import PeakMountain from "@/components/PeakMountain";

const CLIMB_DURATION = 5000;

export default function ClimbExperience({ score }) {
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [muted, setMuted] = useState(false);
  const [run, setRun] = useState(0);

  const audioRef = useRef(null);
  const timersRef = useRef([]);
  const mutedRef = useRef(false);
  const startTimeRef = useRef(0);
  const runningRef = useRef(false);

  function clearTimers() {
    timersRef.current.forEach((timer) => {
      clearTimeout(timer);
      clearInterval(timer);
    });

    timersRef.current = [];
  }

  function playTone(
    frequency,
    duration = 0.1,
    volume = 0.035,
    type = "triangle"
  ) {
    const audio = audioRef.current;

    if (!audio || mutedRef.current) return;

    const oscillator = audio.createOscillator();
    const gain = audio.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    const now = audio.currentTime;

    gain.gain.setValueAtTime(0.001, now);

    gain.gain.exponentialRampToValueAtTime(
      volume,
      now + 0.015
    );

    gain.gain.exponentialRampToValueAtTime(
      0.001,
      now + duration
    );

    oscillator.connect(gain);
    gain.connect(audio.destination);

    oscillator.start(now);
    oscillator.stop(now + duration);

    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
  }

  function playMelody(notes, spacing, duration) {
    notes.forEach((frequency, index) => {
      const timer = setTimeout(() => {
        playTone(frequency, duration, 0.04);
      }, index * spacing);

      timersRef.current.push(timer);
    });
  }

  function playStartSound() {
    playMelody([262, 330, 392], 80, 0.12);
  }

  function playClimbSound() {
    const elapsed =
      performance.now() - startTimeRef.current;

    const progress = Math.min(
      elapsed / CLIMB_DURATION,
      1
    );

    const eased = 1 - Math.pow(1 - progress, 2);

    const altitude =
      eased * Math.max(0, Math.min(100, score)) / 100;

    // Pitch increases with the climber's altitude.
    const frequency = 220 * Math.pow(4, altitude);

    // Quantize frequencies into musical notes.
    const semitone = Math.round(
      12 * Math.log2(frequency / 220)
    );

    const note =
      220 * Math.pow(2, semitone / 12);

    playTone(note, 0.13, 0.035, "triangle");

    // Quiet secondary retro tone.
    playTone(note * 2, 0.06, 0.008, "square");
  }

  function playFinishSound() {
    const finalNote =
      220 * Math.pow(
        4,
        Math.max(0, Math.min(100, score)) / 100
      );

    playMelody(
      [
        finalNote,
        finalNote * 1.25,
        finalNote * 1.5,
        finalNote * 2,
      ],
      130,
      0.3
    );
  }

  async function startClimb() {
    if (runningRef.current) return;

    runningRef.current = true;

    clearTimers();

    try {
      const AudioContext =
        window.AudioContext ||
        window.webkitAudioContext;

      if (AudioContext) {
        if (!audioRef.current) {
          audioRef.current = new AudioContext();
        }

        await audioRef.current.resume();
      }
    } catch {
      // Continue silently if audio is unavailable.
    }

    setFinished(false);
    setStarted(true);
    setRun((previous) => previous + 1);

    startTimeRef.current = performance.now();

    playStartSound();

    const climbing = setInterval(() => {
      playClimbSound();
    }, 180);

    timersRef.current.push(climbing);

    const completion = setTimeout(() => {
      clearInterval(climbing);

      runningRef.current = false;

      setFinished(true);

      playFinishSound();
    }, CLIMB_DURATION);

    timersRef.current.push(completion);
  }

  function toggleSound() {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
  }

  useEffect(() => {
    return () => {
      clearTimers();

      if (audioRef.current) {
        audioRef.current.close().catch(() => {});
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <div>

      {/* Sound control */}
      <div className="mb-2 flex justify-end">
        <button
          onClick={toggleSound}
          className="border border-slate-700 px-3 py-1 font-mono text-xs text-slate-400 transition hover:border-amber-400 hover:text-amber-400"
        >
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>

      {/* Before starting */}
      {!started && (
        <div className="flex min-h-[260px] flex-col items-center justify-center border border-slate-800 bg-slate-900 px-4 py-5 text-center">

          <svg
            viewBox="0 0 100 100"
            className="mb-3 h-16 w-16"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <path
              d="M10 90 V80 H20 V70 H30 V60
                 H40 V40 H45 V20 H55 V40
                 H60 V60 H70 V70 H80 V80
                 H90 V90 Z"
              fill="#64748b"
            />

            <path
              d="M45 20 H55 V40 H60 V60
                 H50 V50 H40 V40 H45 Z"
              fill="#e2e8f0"
            />

            <rect
              x="50"
              y="5"
              width="2"
              height="15"
              fill="#ffffff"
            />

            <rect
              x="52"
              y="5"
              width="12"
              height="7"
              fill="#ef4444"
            />
          </svg>

          <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-400">
            Ready for ascent
          </p>

          <h2 className="mt-2 text-xl font-black">
            How high can you climb?
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Your peak awaits.
          </p>

          <button
            onClick={startClimb}
            className="mt-4 border-b-4 border-amber-700 bg-amber-400 px-8 py-3 text-base font-bold text-slate-950 transition hover:bg-amber-300 active:translate-y-1"
          >
            Start climb ↑
          </button>

        </div>
      )}

      {/* Mountain animation */}
      {started && (
        <div>

          <PeakMountain
            key={run}
            score={score}
          />

          {finished && (
            <button
              onClick={startClimb}
              className="mt-2 w-full border border-slate-700 py-2 text-sm font-semibold transition hover:border-amber-400 hover:text-amber-400"
            >
              ↻ Replay ascent
            </button>
          )}

        </div>
      )}

    </div>
  );
}