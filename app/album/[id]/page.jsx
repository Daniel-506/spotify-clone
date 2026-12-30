"use client";

import { useParams } from "next/navigation";
import { albums } from "@/lib/data";
import TrackList from "@/components/TrackList";
import Image from "next/image";

export default function AlbumPage() {
  // Get the album ID from the URL (e.g. /album/chill-vibes -> "chill-vibes")
  const params = useParams();
  const album = albums.find((a) => a.id === params.id);

  // Show a fallback if the album ID doesn't match any data
  if (!album) {
    return <div className="text-zinc-400">Album not found</div>;
  }

  return (
    <div>
      {/* Album header with cover art and metadata */}
      <div className="mb-8 flex items-end gap-6">
        <div className="relative h-48 w-48 shrink-0 overflow-hidden rounded shadow-lg">
          <Image
            src={album.cover}
            alt={album.title}
            fill
            className="object-cover"
          />
        </div>
        <div>
          <p className="text-sm font-medium uppercase text-zinc-400">Album</p>
          <h1 className="mb-2 text-4xl font-bold">{album.title}</h1>
          <p className="text-zinc-400">
            {album.artist} &middot; {album.tracks.length} songs
          </p>
        </div>
      </div>
      {/* Track listing rendered below the header */}
      <TrackList tracks={album.tracks} />
    </div>
  );
}
