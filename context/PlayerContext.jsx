"use client";

import { createContext, useContext, useState } from "react";

const PlayerContext = createContext(undefined);

export function PlayerProvider({ children }) {
  // State for the currently selected track
  const [currentTrack, setCurrentTrack] = useState(null);
  // Whether audio is currently playing
  const [isPlaying, setIsPlaying] = useState(false);
  // Volume level from 0 to 1
  const [volume, setVolume] = useState(0.7);
  // The list of tracks available to play next/previous
  const [queue, setQueue] = useState([]);

  // Start playing a specific track and set the queue to its album
  function playTrack(track, trackList) {
    setCurrentTrack(track);
    setQueue(trackList);
    setIsPlaying(true);
  }

  // Toggle between play and pause
  function togglePlay() {
    if (currentTrack) {
      setIsPlaying(!isPlaying);
    }
  }

  // Skip to the next track in the queue (loops around)
  function nextTrack() {
    if (queue.length === 0 || !currentTrack) return;
    const currentIndex = queue.findIndex((t) => t.id === currentTrack.id);
    const nextIndex = (currentIndex + 1) % queue.length;
    setCurrentTrack(queue[nextIndex]);
    setIsPlaying(true);
  }

  // Go back to the previous track in the queue (loops around)
  function prevTrack() {
    if (queue.length === 0 || !currentTrack) return;
    const currentIndex = queue.findIndex((t) => t.id === currentTrack.id);
    const prevIndex = (currentIndex - 1 + queue.length) % queue.length;
    setCurrentTrack(queue[prevIndex]);
    setIsPlaying(true);
  }

  return (
    <PlayerContext.Provider
      value={{
        currentTrack,
        isPlaying,
        volume,
        queue,
        playTrack,
        togglePlay,
        nextTrack,
        prevTrack,
        setVolume,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return context;
}
