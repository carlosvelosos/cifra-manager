"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Music,
  Search,
  ExternalLink,
  Download,
  Copy,
  Check,
  Guitar,
  Sparkles,
  ArrowUpDown,
  ListFilter,
  PlayCircle,
  FileText,
  Youtube,
  Radio,
} from "lucide-react";
import { sambaPagodePlaylist, PlaylistTrack } from "@/lib/samba-pagode-playlist-data";

type SortOption = "original" | "title-asc" | "title-desc" | "artist-asc";
type FilterOption = "all" | "local" | "external";

export default function SambaPagodePlaylistPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("original");
  const [filterBy, setFilterBy] = useState<FilterOption>("all");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  // Filter and sort tracks
  const processedTracks = useMemo(() => {
    let list = [...sambaPagodePlaylist.tracks];

    // Filter by search
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      list = list.filter(
        (track) =>
          track.title.toLowerCase().includes(query) ||
          track.artist.toLowerCase().includes(query)
      );
    }

    // Filter by type
    if (filterBy === "local") {
      list = list.filter((t) => t.localHref !== null);
    } else if (filterBy === "external") {
      list = list.filter((t) => t.localHref === null);
    }

    // Sort
    if (sortBy === "title-asc") {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "title-desc") {
      list.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "artist-asc") {
      list.sort((a, b) => a.artist.localeCompare(b.artist));
    } else {
      list.sort((a, b) => a.id - b.id);
    }

    return list;
  }, [searchTerm, sortBy, filterBy]);

  const stats = useMemo(() => {
    const total = sambaPagodePlaylist.tracks.length;
    const local = sambaPagodePlaylist.tracks.filter((t) => t.localHref !== null).length;
    const external = total - local;
    const uniqueArtists = new Set(sambaPagodePlaylist.tracks.map((t) => t.artist)).size;
    return { total, local, external, uniqueArtists };
  }, []);

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    setTimeout(() => setCopiedUrl(null), 2000);
  };

  const handleCopyAllUrls = () => {
    const allUrls = sambaPagodePlaylist.tracks
      .map((t) => `${t.artist} - ${t.title}: ${t.url}`)
      .join("\n");
    navigator.clipboard.writeText(allUrls);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handleExportJson = () => {
    const playlistJson = {
      name: sambaPagodePlaylist.title,
      description: sambaPagodePlaylist.description,
      tracks: {
        total: sambaPagodePlaylist.tracks.length,
        items: sambaPagodePlaylist.tracks.map((t) => ({
          track: {
            id: String(t.id),
            name: t.title,
            artists: [{ name: t.artist }],
            external_urls: { spotify: t.url },
            localHref: t.localHref,
          },
        })),
      },
    };

    const blob = new Blob([JSON.stringify(playlistJson, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `samba-pagode-classics.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 pt-4 px-2 sm:px-4">
      {/* HEADER BANNER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 p-6 sm:p-8 text-white shadow-xl"
      >
        <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none">
          <Guitar size={320} />
        </div>

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-amber-400/30 text-amber-100 hover:bg-amber-400/40 border-amber-300/30 backdrop-blur-md">
              <Radio className="w-3.5 h-3.5 mr-1" /> Samba & Pagode
            </Badge>
            <Badge className="bg-white/20 text-white border-white/20 backdrop-blur-md">
              {stats.total} Músicas
            </Badge>
            <Badge className="bg-emerald-400/30 text-emerald-100 border-emerald-300/30 backdrop-blur-md">
              {stats.local} Cifras Locais
            </Badge>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Samba & Pagode Classics
            </h1>
            <p className="text-amber-100/90 text-sm sm:text-base max-w-2xl">
              {sambaPagodePlaylist.description}
            </p>
          </div>

          {/* Quick stats & action buttons */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-amber-500/40">
            <div className="flex items-center gap-4 text-xs sm:text-sm text-amber-100/80">
              <span>🎤 {stats.uniqueArtists} Artistas</span>
              <span>•</span>
              <span>⚡ {stats.local} Prontas para Tocar</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleCopyAllUrls}
                className="bg-white/90 hover:bg-white text-amber-950 text-xs font-semibold shadow-sm"
              >
                {copiedAll ? (
                  <>
                    <Check className="w-4 h-4 mr-1 text-emerald-600" /> Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-1" /> Copiar URLs
                  </>
                )}
              </Button>

              <Button
                variant="secondary"
                size="sm"
                onClick={handleExportJson}
                className="bg-amber-950/40 hover:bg-amber-950/60 text-white border border-amber-400/30 text-xs font-semibold"
              >
                <Download className="w-4 h-4 mr-1" /> Exportar JSON
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* CONTROLS SECTION */}
      <Card className="p-4 sm:p-6 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-gray-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* SEARCH BAR */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="Buscar por música ou artista..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-gray-50/80 dark:bg-slate-800/80 border-gray-200 dark:border-slate-700"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                Limpar
              </button>
            )}
          </div>

          {/* FILTER CHIPS */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center mr-1">
              <ListFilter className="w-3.5 h-3.5 mr-1" /> Filtrar:
            </span>
            <Button
              variant={filterBy === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterBy("all")}
              className="text-xs rounded-full h-8"
            >
              Todas ({stats.total})
            </Button>
            <Button
              variant={filterBy === "local" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterBy("local")}
              className="text-xs rounded-full h-8"
            >
              Locais ({stats.local})
            </Button>
            <Button
              variant={filterBy === "external" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterBy("external")}
              className="text-xs rounded-full h-8"
            >
              CifraClub ({stats.external})
            </Button>
          </div>

          {/* SORT DROPDOWN */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-gray-500 dark:text-gray-400 flex items-center">
              <ArrowUpDown className="w-3.5 h-3.5 mr-1" /> Ordem:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="text-xs bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500"
            >
              <option value="original">Ordem Original (#1-79)</option>
              <option value="title-asc">Música (A-Z)</option>
              <option value="title-desc">Música (Z-A)</option>
              <option value="artist-asc">Artista (A-Z)</option>
            </select>
          </div>
        </div>

        {/* ACTIVE FILTER SUMMARY */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-gray-100 dark:border-slate-800">
          <span>
            Exibindo <strong>{processedTracks.length}</strong> de{" "}
            <strong>{stats.total}</strong> músicas
          </span>
          {searchTerm && (
            <span>
              Filtro ativo: &quot;{searchTerm}&quot;
            </span>
          )}
        </div>
      </Card>

      {/* TRACK LISTING GRID */}
      {processedTracks.length === 0 ? (
        <Card className="p-12 text-center space-y-3 bg-white/50 dark:bg-slate-900/50">
          <Music className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto" />
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
            Nenhuma música encontrada
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Tente buscar com outro termo ou alterar os filtros acima.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchTerm("");
              setFilterBy("all");
              setSortBy("original");
            }}
          >
            Redefinir Filtros
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {processedTracks.map((track, index) => (
              <motion.div
                key={track.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: Math.min(index * 0.02, 0.3) }}
              >
                <Card className="h-full flex flex-col justify-between p-4 bg-white/90 dark:bg-slate-900/90 hover:bg-white dark:hover:bg-slate-900 border-gray-200/80 dark:border-slate-800 hover:border-amber-400/50 dark:hover:border-amber-500/50 transition-all duration-200 hover:shadow-md group">
                  <div className="space-y-3">
                    {/* TOP LINE: INDEX & TAGS */}
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center justify-center text-xs font-bold text-amber-700 dark:text-amber-400 bg-amber-100 dark:bg-amber-950/60 w-6 h-6 rounded-full border border-amber-200 dark:border-amber-800/60">
                        {track.id}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {track.note && (
                          <Badge
                            variant="outline"
                            className="text-[10px] py-0 px-1.5 border-gray-300 dark:border-slate-700 text-gray-600 dark:text-gray-400"
                          >
                            {track.note === "YouTube" ? (
                              <span className="flex items-center text-red-500">
                                <Youtube className="w-3 h-3 mr-0.5" /> YT
                              </span>
                            ) : (
                              <span>{track.note}</span>
                            )}
                          </Badge>
                        )}

                        {track.localHref ? (
                          <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20 text-[10px] py-0 px-1.5 font-medium">
                            <Sparkles className="w-2.5 h-2.5 mr-0.5" /> Cifra Local
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="text-[10px] py-0 px-1.5 text-gray-500">
                            CifraClub
                          </Badge>
                        )}
                      </div>
                    </div>

                    {/* TRACK TITLE & ARTIST */}
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-gray-100 text-base leading-snug group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                        {track.title}
                      </h3>
                      <p className="text-xs text-gray-500 dark:text-gray-400 font-medium line-clamp-1">
                        {track.artist}
                      </p>
                    </div>
                  </div>

                  <Separator className="my-3 opacity-60" />

                  {/* ACTION BUTTONS */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    {track.localHref ? (
                      <Link
                        href={track.localHref}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-amber-500 hover:bg-amber-600 text-white shadow-sm transition-colors"
                      >
                        <Guitar className="w-3.5 h-3.5" /> Abrir Cifra
                      </Link>
                    ) : (
                      <a
                        href={track.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md bg-gray-100 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-slate-700 text-gray-800 dark:text-gray-200 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-amber-600" /> Cifra Club
                      </a>
                    )}

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleCopyUrl(track.url)}
                      className="h-8 w-8 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                      title="Copiar URL do Cifra Club"
                    >
                      {copiedUrl === track.url ? (
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
