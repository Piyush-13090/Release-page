"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { formatTime } from "@/lib/media";

interface AudioPlayerProps {
  audioUrl: string;
  title: string;
  artist: string;
  formatLabel: string;
  artworkUrl: string;
  artworkAlt: string;
  playTrigger: number;
}

const WAVEFORM_BARS = [
  0.24, 0.36, 0.58, 0.44, 0.78, 0.62, 0.42, 0.88, 0.72, 0.50, 0.34, 0.64,
  0.94, 0.82, 0.58, 0.41, 0.70, 0.86, 0.54, 0.38, 0.62, 0.92, 0.76, 0.48,
  0.68, 0.84, 0.56, 0.40, 0.74, 0.96, 0.79, 0.52, 0.37, 0.66, 0.82, 0.61,
  0.46, 0.72, 0.89, 0.64, 0.43, 0.59, 0.77, 0.51, 0.35, 0.68, 0.85, 0.57,
  0.42, 0.63, 0.74, 0.49, 0.38, 0.55, 0.41, 0.29,
];

export function AudioPlayer({
  audioUrl,
  title,
  artist,
  formatLabel,
  artworkUrl,
  artworkAlt,
  playTrigger,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastTriggerRef = useRef(playTrigger);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);

  // Read metadata immediately if browser cached/loaded it before React hydrated
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.readyState >= 1 && Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration);
    }
  }, [audioUrl]);

  // Sync volume with audio element
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Handle external "LISTEN NOW" trigger
  useEffect(() => {
    if (playTrigger === lastTriggerRef.current) return;
    lastTriggerRef.current = playTrigger;
    const el = audioRef.current;
    if (!el || hasError) return;

    setIsLoading(true);
    el.play()
      .then(() => {
        setIsPlaying(true);
        setIsLoading(false);
      })
      .catch(() => {
        setIsLoading(false);
      });
  }, [playTrigger, hasError]);

  const togglePlay = async () => {
    const el = audioRef.current;
    if (!el || hasError) return;

    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);
    try {
      await el.play();
      setIsPlaying(true);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSeek = (nextTime: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const handleRestart = () => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = 0;
    setCurrentTime(0);
  };

  const handleRetry = () => {
    const el = audioRef.current;
    if (!el) return;
    setHasError(false);
    setIsLoading(true);
    el.load();
  };

  const progressPct = useMemo(() => {
    if (!duration || duration <= 0) return 0;
    return Math.min(100, Math.max(0, (currentTime / duration) * 100));
  }, [currentTime, duration]);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D0E12]/90 p-5 shadow-2xl backdrop-blur-xl sm:p-7">
      <audio
        ref={audioRef}
        src={audioUrl}
        preload="metadata"
        onLoadedMetadata={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) setDuration(el.duration);
          setIsLoading(false);
          setHasError(false);
        }}
        onDurationChange={(e) => {
          const el = e.currentTarget;
          if (Number.isFinite(el.duration) && el.duration > 0) setDuration(el.duration);
        }}
        onCanPlay={() => setIsLoading(false)}
        onWaiting={() => setIsLoading(true)}
        onPlaying={() => {
          setIsPlaying(true);
          setIsLoading(false);
        }}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
        onError={() => {
          setIsLoading(false);
          setIsPlaying(false);
          setHasError(true);
        }}
      />

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
        {/* Square Release Artwork */}
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#060608] sm:h-32 sm:w-32">
          <Image
            src={artworkUrl}
            alt={artworkAlt}
            fill
            sizes="128px"
            className={`object-cover transition-transform duration-700 ${
              isPlaying ? "scale-105" : "scale-100"
            }`}
          />
          {isPlaying && (
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#D8B27A]/40" />
          )}
        </div>

        {/* Track Info + Controls */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.24em] text-[#D8B27A] uppercase">
              {formatLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.2em] text-[#A1A09B] uppercase">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  hasError
                    ? "bg-red-400"
                    : isPlaying
                      ? "animate-pulse bg-[#D8B27A]"
                      : "bg-white/25"
                }`}
              />
              {hasError
                ? "Audio Unavailable"
                : isLoading
                  ? "Buffering"
                  : isPlaying
                    ? "Playing"
                    : "Ready"}
            </span>
          </div>

          <h3 className="mt-1.5 truncate font-serif text-2xl font-normal tracking-wide text-[#F4F2ED] sm:text-[1.75rem]">
            {title}
          </h3>
          <p className="truncate text-xs tracking-wider text-[#A1A09B]">
            {artist}
          </p>

          {/* Waveform Progress Visualizer */}
          <div
            aria-hidden="true"
            className="mt-4 flex h-8 items-end justify-between gap-[3px] sm:gap-1"
          >
            {WAVEFORM_BARS.map((heightFactor, idx) => {
              const barProgress = ((idx + 1) / WAVEFORM_BARS.length) * 100;
              const isPassed = barProgress <= progressPct;
              return (
                <button
                  key={idx}
                  type="button"
                  tabIndex={-1}
                  onClick={() => {
                    if (duration > 0) {
                      handleSeek(((idx + 0.5) / WAVEFORM_BARS.length) * duration);
                    }
                  }}
                  style={{
                    height: `${Math.round(heightFactor * 100)}%`,
                    animation: isPlaying
                      ? `equalizerPulse ${0.85 + (idx % 5) * 0.16}s ease-in-out infinite`
                      : "none",
                  }}
                  className={`w-[3px] flex-1 max-w-[5px] origin-bottom rounded-full transition-colors duration-200 ${
                    isPassed
                      ? "bg-[#D8B27A]"
                      : "bg-white/15 hover:bg-white/30"
                  }`}
                />
              );
            })}
          </div>

          {/* Scrubbable Range + Time */}
          <div className="mt-2.5 flex items-center gap-3">
            <span className="w-11 font-mono text-[11px] tabular-nums text-[#A1A09B]">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              aria-label="Audio playback progress"
              min={0}
              max={duration > 0 ? duration : 100}
              step={0.1}
              value={duration > 0 ? currentTime : 0}
              disabled={hasError || duration <= 0}
              onChange={(e) => handleSeek(Number(e.target.value))}
              style={{
                background: `linear-gradient(to right, #D8B27A ${progressPct}%, rgba(255,255,255,0.14) ${progressPct}%)`,
              }}
              className="studio-range h-[3px] w-full rounded-full disabled:opacity-40"
            />
            <span className="w-11 text-right font-mono text-[11px] tabular-nums text-[#6C6B68]">
              {duration > 0 ? formatTime(duration) : "--:--"}
            </span>
          </div>

          {/* Transport & Volume Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {hasError ? (
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-red-400/35 bg-red-500/10 px-4 py-2 font-mono text-[11px] tracking-[0.16em] text-red-200 uppercase transition-colors hover:bg-red-500/20"
                >
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Retry Audio</span>
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    aria-label={isPlaying ? "Pause audio" : "Play audio"}
                    onClick={togglePlay}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#F4F2ED] text-[#060608] transition-all duration-200 hover:bg-[#ECD0A4] hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECD0A4]"
                  >
                    {isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="ml-0.5 h-4 w-4 fill-current" />
                    )}
                  </button>

                  <button
                    type="button"
                    aria-label="Restart track"
                    onClick={handleRestart}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 text-[#A1A09B] transition-colors hover:border-white/25 hover:text-[#F4F2ED]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </>
              )}
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                onClick={() => setIsMuted((prev) => !prev)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[#A1A09B] transition-colors hover:text-[#F4F2ED]"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                aria-label="Volume"
                min={0}
                max={1}
                step={0.01}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setVolume(next);
                  if (next > 0 && isMuted) setIsMuted(false);
                }}
                style={{
                  background: `linear-gradient(to right, #D8B27A ${(isMuted ? 0 : volume) * 100}%, rgba(255,255,255,0.14) ${(isMuted ? 0 : volume) * 100}%)`,
                }}
                className="studio-range h-[3px] w-24 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

