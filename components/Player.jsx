"use client";

import { usePlayer } from "@/context/PlayerContext";
import { useRef, useEffect, useState } from "react";
import { Play, Pause, SkipBack, SkipForward, Volume2 } from "lucide-react";
import Image from "next/image";

export default function Player() {
  const {
    currentTrack,
    isPlaying,
    togglePlay,
    nextTrack,
    prevTrack,
    volume,
    setVolume,
  } = usePlayer();

  const audioRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState("0:00");
  const [totalDuration, setTotalDuration] = useState("0:00");

  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  function handleTimeUpdate() {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const duration = audioRef.current.duration;
    if (duration) {
      setProgress((current / duration) * 100);
      setCurrentTime(formatTime(current));
      setTotalDuration(formatTime(duration));
    }
  }

  function handleSeek(e) {
    if (!audioRef.current) return;
    const duration = audioRef.current.duration;
    audioRef.current.currentTime = (Number(e.target.value) / 100) * duration;
  }

  function handleEnded() {
    nextTrack();
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }

  return (
    <div className="flex h-20 items-center border-t border-zinc-800 bg-black px-4">
      {/* Track info */}
      <div className="flex w-1/4 items-center gap-3">
        {currentTrack && (
          <>
            <div className="relative h-12 w-12 overflow-hidden rounded">
              <Image
                src={currentTrack.cover}
                alt={currentTrack.title}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-medium">{currentTrack.title}</p>
              <p className="text-xs text-zinc-400">{currentTrack.artist}</p>
            </div>
          </>
        )}
      </div>

      {/* Controls */}
      <div className="flex flex-1 flex-col items-center gap-1">
        <div className="flex items-center gap-4">
          <button
            onClick={prevTrack}
            className="text-zinc-400 hover:text-white"
          >
            <SkipBack size={20} />
          </button>
          <button
            onClick={togglePlay}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black"
          >
            {isPlaying ? (
              <Pause size={16} />
            ) : (
              <Play size={16} className="ml-0.5" />
            )}
          </button>
          <button
            onClick={nextTrack}
            className="text-zinc-400 hover:text-white"
          >
            <SkipForward size={20} />
          </button>
        </div>
        <div className="flex w-full max-w-md items-center gap-2">
          <span className="text-xs text-zinc-400">{currentTime}</span>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleSeek}
            className="flex-1"
          />
          <span className="text-xs text-zinc-400">{totalDuration}</span>
        </div>
      </div>

      {/* Volume */}
      <div className="flex w-1/4 items-center justify-end gap-2">
        <Volume2 size={20} className="text-zinc-400" />
        <input
          type="range"
          min="0"
          max="100"
          value={volume * 100}
          onChange={(e) => setVolume(Number(e.target.value) / 100)}
          className="w-24"
        />
      </div>

      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.src}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
        />
      )}
    </div>
  );
}
