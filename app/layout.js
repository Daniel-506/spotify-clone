import { Inter } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import Player from "@/components/Player";
import { PlayerProvider } from "@/context/PlayerContext";

// Load the Inter font from Google Fonts
const inter = Inter({ subsets: ["latin"] });

// Page metadata shown in the browser tab
export const metadata = {
  title: "Spotify Clone",
  description: "A Spotify clone built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-black text-white`}>
        {/* PlayerProvider wraps everything so any component can access playback state */}
        <PlayerProvider>
          {/* Full-height flex column: top section + bottom player bar */}
          <div className="flex h-screen flex-col">
            {/* Top section: sidebar + scrollable main content */}
            <div className="flex flex-1 overflow-hidden">
              <Sidebar />
              <main className="flex-1 overflow-y-auto bg-gradient-to-b from-zinc-800 to-black p-6">
                {children}
              </main>
            </div>
            {/* Player bar stays fixed at the bottom across all pages */}
            <Player />
          </div>
        </PlayerProvider>
      </body>
    </html>
  );
}
