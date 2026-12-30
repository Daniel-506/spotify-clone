"use client";

import { useState, useEffect } from "react";
import { albums } from "@/lib/data";
import { usePlayer } from "@/context/PlayerContext";
import AlbumCard from "@/components/AlbumCard";
import { Play, Search } from "lucide-react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const { playTrack } = usePlayer();

  // Debounce: wait 300ms after the user stops typing before filtering
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  // Filter albums by title or artist
  const filteredAlbums = albums.filter(
    (album) =>
      album.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
      album.artist.toLowerCase().includes(debouncedQuery.toLowerCase()),
  );

  // Flatten all tracks from all albums, then filter by title or artist
  const filteredTracks = albums
    .flatMap((album) => album.tracks)
    .filter(
      (track) =>
        track.title.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
        track.artist.toLowerCase().includes(debouncedQuery.toLowerCase()),
    );

  const hasResults =
    debouncedQuery && (filteredAlbums.length > 0 || filteredTracks.length > 0);
  const noResults =
    debouncedQuery &&
    filteredAlbums.length === 0 &&
    filteredTracks.length === 0;

  return (
    <div>
      {/* Search input with icon */}
      <div className="mb-6 flex items-center gap-3 rounded-full bg-zinc-800 px-4 py-3">
        <Search size={20} className="text-zinc-400" />
        <input
          type="text"
          placeholder="What do you want to listen to?"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent text-white placeholder-zinc-400 outline-none"
        />
      </div>

      {/* No results message */}
      {noResults && (
        <p className="text-zinc-400">
          No results found for &ldquo;{debouncedQuery}&rdquo;
        </p>
      )}

      {/* Grouped results: Albums then Tracks */}
      {hasResults && (
        <div className="space-y-8">
          {filteredAlbums.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl font-bold">Albums</h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {filteredAlbums.map((album) => (
                  <AlbumCard key={album.id} album={album} />
                ))}
              </div>
            </div>
          )}

          {filteredTracks.length > 0 && (
            <div>
              <h2 className="mb-4 text-2xl font-bold">Tracks</h2>
              <div className="space-y-1">
                {filteredTracks.map((track) => (
                  <button
                    key={track.id}
                    onClick={() => playTrack(track, filteredTracks)}
                    className="flex w-full items-center gap-3 rounded px-4 py-2 text-left hover:bg-zinc-800"
                  >
                    <Play size={16} className="text-zinc-400" />
                    <div>
                      <p className="text-sm font-medium text-white">
                        {track.title}
                      </p>
                      <p className="text-xs text-zinc-400">{track.artist}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
