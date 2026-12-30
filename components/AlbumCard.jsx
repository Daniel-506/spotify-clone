import Link from "next/link";
import Image from "next/image";

export default function AlbumCard({ album }) {
  return (
    <Link
      href={`/album/${album.id}`}
      className="group rounded-md bg-zinc-800/50 p-4 transition hover:bg-zinc-700/50"
    >
      {/* Album cover image fills the square container */}
      <div className="relative mb-4 aspect-square overflow-hidden rounded-md shadow-lg">
        <Image
          src={album.cover}
          alt={album.title}
          fill
          className="object-cover"
        />
      </div>
      {/* Album title and artist below the image */}
      <h3 className="truncate font-semibold">{album.title}</h3>
      <p className="mt-1 truncate text-sm text-zinc-400">{album.artist}</p>
    </Link>
  );
}
