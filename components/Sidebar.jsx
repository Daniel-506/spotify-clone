import Link from "next/link";
import { Home, Search, Library } from "lucide-react";

export default function Sidebar() {
  return (
    // Hidden on mobile, visible as a 64-unit wide column on medium+ screens
    <aside className="hidden w-64 flex-col gap-2 bg-black p-4 md:flex">
      <nav className="rounded-lg bg-zinc-900 p-4">
        <ul className="space-y-4">
          <li>
            {/* Home link - active style (white text) */}
            <Link
              href="/"
              className="flex items-center gap-4 font-semibold text-white hover:text-white"
            >
              <Home size={24} />
              Home
            </Link>
          </li>
          <li>
            {/* Search link - inactive style (gray text, white on hover) */}
            <Link
              href="/search"
              className="flex items-center gap-4 font-semibold text-zinc-400 hover:text-white"
            >
              <Search size={24} />
              Search
            </Link>
          </li>
          <li>
            {/* Library link */}
            <Link
              href="/"
              className="flex items-center gap-4 font-semibold text-zinc-400 hover:text-white"
            >
              <Library size={24} />
              Your Library
            </Link>
          </li>
        </ul>
      </nav>
    </aside>
  );
}
