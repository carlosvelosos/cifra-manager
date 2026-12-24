"use client"; // Make it a client component

import { useMemo, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { artistsData } from "@/lib/artists-data";
import { GENRES, type GenreId } from "@/lib/genres";
import { GenreBadge } from "@/components/genre-badge";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const Sidebar = ({ isOpen, onToggle }: SidebarProps) => {
  const pathname = usePathname();
  const [selectedGenre, setSelectedGenre] = useState<GenreId | null>(null);

  const filteredArtists = useMemo(() => {
    if (!selectedGenre) return artistsData;
    return artistsData
      .map((artist) => {
        const artistHasGenre = artist.genres.includes(selectedGenre);
        const matchingSongs = artistHasGenre
          ? artist.songs
          : artist.songs.filter((song) => song.genres.includes(selectedGenre));
        if (!artistHasGenre && matchingSongs.length === 0) {
          return null;
        }
        return { ...artist, songs: matchingSongs };
      })
      .filter((artist): artist is (typeof artistsData)[number] => artist !== null);
  }, [selectedGenre]);

  const rootLink = (active: boolean) =>
    `block px-0 py-2 text-sm font-semibold uppercase tracking-wider rounded-md hover:font-bold hover:scale-110 transition-all origin-left ${
      active ? "font-bold scale-110 text-gray-900" : "text-gray-500"
    }`;

  const subLink = (active: boolean) =>
    `block px-3 ml-2 py-1 rounded-md hover:font-bold hover:scale-110 transition-all text-sm origin-left ${
      active ? "font-bold scale-110 text-gray-900" : "text-gray-700"
    }`;

  const accordionLabel = (active: boolean) =>
    `text-sm font-semibold uppercase tracking-wider ${
      active ? "font-bold text-gray-900" : "text-gray-500"
    }`;

  return (
    <>
      {/* Overlay when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 transition-opacity duration-300"
          onClick={onToggle}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full bg-white/95 backdrop-blur-sm border-r border-gray-200 shadow-lg w-100 z-40
                   flex flex-col
                   transform transition-transform duration-300 ease-in-out
                   ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="p-6 flex-grow overflow-y-auto">
          <div className="flex justify-between items-center mb-10">
            <h1 className="text-xl font-bold text-gray-800">CifraManager</h1>
            <button
              onClick={onToggle}
              className="text-gray-500 hover:text-gray-700"
              title="Close sidebar"
            >
              <X size={20} />
            </button>
          </div>
          <nav>
            <ul className="space-y-2 [&:has(a:hover)_a:not(:hover)]:opacity-40 [&:has(a:hover)_a]:transition-opacity">
              {/* HOME */}
              <li>
                <Link prefetch={false} href="/" className={rootLink(pathname === "/")}>
                  Home
                </Link>
              </li>

              <Separator className="my-4" />

              {/* CIFRAS */}
              <li>
                <Accordion type="single" collapsible className="border-none">
                  <AccordionItem value="cifras" className="border-none">
                    <AccordionTrigger className="py-2 hover:no-underline [&>svg]:ml-auto [&>svg]:shrink-0">
                      <span
                        className={accordionLabel(
                          pathname.startsWith("/artists"),
                        )}
                      >
                        Cifras
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-0 pt-1">
                      {/* Compact genre filter pills */}
                      <div className="px-3 pb-2.5 pt-1 flex flex-wrap gap-1">
                        <button
                          type="button"
                          onClick={() => setSelectedGenre(null)}
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                            selectedGenre === null
                              ? "bg-gray-900 text-white border-gray-900"
                              : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                          }`}
                        >
                          All
                        </button>
                        {GENRES.map((genre) => (
                          <GenreBadge
                            key={genre.id}
                            genreId={genre.id}
                            size="xs"
                            active={selectedGenre === genre.id}
                            onClick={() =>
                              setSelectedGenre((prev) =>
                                prev === genre.id ? null : genre.id,
                              )
                            }
                          />
                        ))}
                      </div>

                      <Accordion
                        type="single"
                        collapsible
                        className="border-none"
                      >
                        {filteredArtists.map((artist) => (
                          <AccordionItem
                            key={artist.id}
                            value={artist.id}
                            className="border-none"
                          >
                            <AccordionTrigger className="py-2 pl-3 hover:no-underline [&>svg]:ml-auto [&>svg]:shrink-0">
                              <Link prefetch={false}
                                href={artist.href}
                                onClick={(e) => e.stopPropagation()}
                                className={`text-left text-sm font-semibold uppercase tracking-wider rounded-md hover:font-bold hover:scale-110 transition-all origin-left inline-block ${
                                  pathname === artist.href
                                    ? "font-bold scale-110 text-gray-900"
                                    : "text-gray-500"
                                }`}
                              >
                                {artist.name}
                              </Link>
                            </AccordionTrigger>
                            <AccordionContent className="pb-0 pt-1 mb-30">
                              <ul className="space-y-1">
                                {artist.songs.map((song) => (
                                  <li key={song.href}>
                                    <Link prefetch={false}
                                      href={song.href}
                                      className={subLink(
                                        pathname === song.href,
                                      )}
                                    >
                                      {song.title}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </li>

              {/* GENRES */}
              <li>
                <Link
                  prefetch={false}
                  href="/genres"
                  className={rootLink(pathname === "/genres")}
                >
                  Genres
                </Link>
              </li>

              {/* CHORDS */}
              <li>
                <Link prefetch={false}
                  href="/chords"
                  className={rootLink(pathname === "/chords")}
                >
                  Chords
                </Link>
              </li>

              {/* CREATE FROM URL */}
              <li>
                <Link prefetch={false}
                  href="/create-from-urls"
                  className={rootLink(pathname === "/create-from-urls")}
                >
                  Create from URL
                </Link>
              </li>

              {/* PLAYLIST TOOLS */}
              <li>
                <Accordion type="single" collapsible className="border-none">
                  <AccordionItem value="playlist-tools" className="border-none">
                    <AccordionTrigger className="py-2 hover:no-underline [&>svg]:ml-auto [&>svg]:shrink-0">
                      <span
                        className={accordionLabel(
                          pathname.startsWith("/playlist"),
                        )}
                      >
                        Playlist Tools
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-0 pt-1">
                      <ul className="space-y-1">
                        <li>
                          <Link prefetch={false}
                            href="/playlist-samba-pagode"
                            className={subLink(
                              pathname === "/playlist-samba-pagode",
                            )}
                          >
                            Samba & Pagode
                          </Link>
                        </li>
                        <li>
                          <Link prefetch={false}
                            href="/playlist"
                            className={subLink(pathname === "/playlist")}
                          >
                            Playlist Explorer
                          </Link>
                        </li>
                        <li>
                          <Link prefetch={false}
                            href="/playlist-minimal"
                            className={subLink(
                              pathname === "/playlist-minimal",
                            )}
                          >
                            Minimal Viewer
                          </Link>
                        </li>
                        <li>
                          <Link prefetch={false}
                            href="/playlist-artists"
                            className={subLink(
                              pathname === "/playlist-artists",
                            )}
                          >
                            Playlist Artists
                          </Link>
                        </li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </li>

              {/* VIDEO SETLISTS */}
              <li>
                <Link
                  prefetch={false}
                  href="/videos"
                  className={rootLink(pathname.startsWith("/videos"))}
                >
                  Video Setlists
                </Link>
              </li>

              <Separator className="my-4" />

              {/* DOCUMENTATION */}
              <li>
                <Link prefetch={false} href="/docs" className={rootLink(pathname === "/docs")}>
                  Documentation
                </Link>
              </li>

              {/* KEYBOARD SHORTCUTS */}
              <li>
                <Link prefetch={false}
                  href="/keyboard-shortcuts"
                  className={rootLink(pathname === "/keyboard-shortcuts")}
                >
                  Keyboard Shortcuts
                </Link>
              </li>

              {/* SUPPORT */}
              <li>
                <Link prefetch={false}
                  href="/support"
                  className={rootLink(pathname === "/support")}
                >
                  Support
                </Link>
              </li>

              <Separator className="my-4" />

              {/* BETA */}
              <li>
                <Accordion type="single" collapsible className="border-none">
                  <AccordionItem value="beta" className="border-none">
                    <AccordionTrigger className="py-2 hover:no-underline [&>svg]:ml-auto [&>svg]:shrink-0">
                      <span
                        className={accordionLabel(
                          pathname.startsWith("/test") ||
                            pathname.startsWith("/playground"),
                        )}
                      >
                        Beta
                      </span>
                    </AccordionTrigger>
                    <AccordionContent className="pb-0 pt-1">
                      <ul className="space-y-1">
                        <li>
                          <Link prefetch={false}
                            href="/playground/download-song"
                            className={subLink(
                              pathname === "/playground/download-song",
                            )}
                          >
                            Download Song
                          </Link>
                        </li>
                        <li>
                          <Link prefetch={false}
                            href="/playground/fetch-html"
                            className={subLink(
                              pathname === "/playground/fetch-html",
                            )}
                          >
                            Fetch HTML
                          </Link>
                        </li>
                        <li>
                          <Link prefetch={false}
                            href="/test"
                            className={subLink(pathname === "/test")}
                          >
                            Search Test
                          </Link>
                        </li>
                        <li>
                          <Link prefetch={false}
                            href="/test-filter-menu"
                            className={subLink(
                              pathname === "/test-filter-menu",
                            )}
                          >
                            Filter Menu Test
                          </Link>
                        </li>
                        <li>
                          <Link prefetch={false}
                            href="/test-floating-menu"
                            className={subLink(
                              pathname === "/test-floating-menu",
                            )}
                          >
                            Floating Menu Test
                          </Link>
                        </li>
                      </ul>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </li>
            </ul>
          </nav>
        </div>
        <div className="p-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            © {new Date().getFullYear()} CifraManager
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
