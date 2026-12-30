"use client";

import { usePlayer } from "@/context/PlayerContext";
import { Play } from "lucide-react";

export default function TrackList({ tracks }) {
  // Pull playTrack and currentTrack from the global player context
  const { playTrack, currentTrack } = usePlayer();

  return (
    <div className="space-y-1">
      {/* Column headers */}
      <div className="grid grid-cols-[16px_1fr_80px] gap-4 border-b border-zinc-700 px-4 pb-2 text-sm text-zinc-400">
        <span>#</span>
        <span>Title</span>
        <span className="text-right">Duration</span>
      </div>
      {/* One clickable row per track */}
      {tracks.map((track, index) => {
        const isActive = currentTrack?.id === track.id;
        return (
          <button
            key={track.id}
            onClick={() => playTrack(track, tracks)}
            className={`grid w-full grid-cols-[16px_1fr_80px] gap-4 rounded px-4 py-2 text-left hover:bg-zinc-800 ${
              isActive ? "text-green-500" : "text-white"
            }`}
          >
            {/* Track number or play icon if active */}
            <span className="flex items-center text-sm text-zinc-400">
              {isActive ? (
                <Play size={14} className="fill-green-500 text-green-500" />
              ) : (
                index + 1
              )}
            </span>
            {/* Track title and artist */}
            <div>
              <p
                className={`text-sm font-medium ${isActive ? "text-green-500" : ""}`}
              >
                {track.title}
              </p>
              <p className="text-xs text-zinc-400">{track.artist}</p>
            </div>
            {/* Duration */}
            <span className="text-right text-sm text-zinc-400">
              {track.duration}
            </span>
          </button>
        );
      })}
    </div>
  );
}
