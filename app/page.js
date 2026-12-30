import AlbumCard from "@/components/AlbumCard";
import { albums } from "@/lib/data";

export default function Home() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">Good evening</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {albums.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </div>
    </div>
  );
}
