"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect } from "react";
import FloatingMenu from "@/components/floating-menu";
import { Music, Search, User, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { artistsData } from "@/lib/artists-data";
import { GenreBadge } from "@/components/genre-badge";

interface Song {
  title: string;
  href: string;
  slug: string;
}

interface ArtistPageProps {
  artistSlug: string;
  artistDisplayName: string;
  description?: string;
  initialSongs?: Song[];
}

// Helper function to convert folder names to readable titles
function formatSongTitle(folderName: string): string {
  return folderName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function ArtistPageView({
  artistSlug,
  artistDisplayName,
  description,
  initialSongs,
}: ArtistPageProps) {
  const [songs, setSongs] = useState<Song[]>(initialSongs ?? []);
  const [filteredSongs, setFilteredSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(!initialSongs);
  const [searchTerm, setSearchTerm] = useState("");
  const artistGenres =
    artistsData.find((artist) => artist.id === artistSlug)?.genres ?? [];

  useEffect(() => {
    if (initialSongs) {
      setSongs(initialSongs);
      setFilteredSongs(initialSongs);
      setLoading(false);
      return;
    }

    const fetchSongs = async () => {
      console.log("\n🎨 [Artist Page] Fetching songs for:", artistSlug);
      try {
        const apiUrl = `/api/songs/${artistSlug}`;
        console.log("📡 [Artist Page] API URL:", apiUrl);
        console.log(
          "🌐 [Artist Page] Full URL:",
          window.location.origin + apiUrl
        );

        const response = await fetch(apiUrl);
        console.log("📊 [Artist Page] Response status:", response.status);
        console.log("📊 [Artist Page] Response ok:", response.ok);
        console.log(
          "📊 [Artist Page] Response headers:",
          Object.fromEntries(response.headers.entries())
        );

        const data = await response.json();

        console.log("📥 [Artist Page] API Response:", data);
        console.log("📊 [Artist Page] Response type:", typeof data);
        console.log("📊 [Artist Page] Has error:", !!data.error);
        console.log("📊 [Artist Page] Songs count from API:", data.count);
        console.log("📊 [Artist Page] Songs array from API:", data.songs);
        console.log("📊 [Artist Page] Songs array length:", data.songs?.length);

        if (data.error) {
          console.error("❌ [Artist Page] API returned error:", data.error);
          console.error("❌ [Artist Page] Error details:", data.details);
          console.error(
            "❌ [Artist Page] Available artists:",
            data.availableArtists
          );
          return;
        }

        if (data.songs) {
          const formattedSongs = data.songs.map((slug: string) => ({
            title: formatSongTitle(slug),
            href: `/artists/${artistSlug}/${slug}`,
            slug,
          }));

          console.log("✨ [Artist Page] Formatted songs:", formattedSongs);
          console.log(
            "📝 [Artist Page] Setting state with",
            formattedSongs.length,
            "songs"
          );

          setSongs(formattedSongs);
          setFilteredSongs(formattedSongs);
        } else {
          console.warn("⚠️ [Artist Page] No songs in response");
        }
      } catch (error) {
        console.error("❌ [Artist Page] Failed to fetch songs:", error);
        console.error(
          "❌ [Artist Page] Error type:",
          error instanceof Error ? error.constructor.name : typeof error
        );
        console.error(
          "❌ [Artist Page] Error message:",
          error instanceof Error ? error.message : String(error)
        );
        console.error(
          "❌ [Artist Page] Error stack:",
          error instanceof Error ? error.stack : undefined
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, [artistSlug, initialSongs]);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredSongs(songs);
    } else {
      const filtered = songs.filter((song) =>
        song.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredSongs(filtered);
    }
  }, [searchTerm, songs]);

  const handleClearSearch = () => {
    setSearchTerm("");
  };

  if (loading) {
    return (
      <div className="container mx-auto p-4">
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center space-y-4">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-muted-foreground">Loading songs...</p>
          </div>
        </div>
        <FloatingMenu />
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <div className="p-3 bg-primary/10 rounded-full">
            <User className="h-6 w-6 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">
            {artistDisplayName}
          </h1>
        </div>
        {description && (
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        )}
        {artistGenres.length > 0 && (
          <div className="flex items-center justify-center flex-wrap gap-1.5">
            {artistGenres.map((genreId) => (
              <GenreBadge
                key={genreId}
                genreId={genreId}
                size="sm"
                showDot
                href={`/genres?genre=${genreId}`}
              />
            ))}
          </div>
        )}
        <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Music className="h-4 w-4" />
            <span>{songs.length} songs</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4" />
            <span>Updated recently</span>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />{" "}
            <Input
              type="text"
              placeholder="Search songs..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSearchTerm(e.target.value)
              }
              className="pl-10 pr-20"
            />
            {searchTerm && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleClearSearch}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 h-7 px-2"
              >
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Songs List */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Music className="h-5 w-5" />
            <span>
              {searchTerm
                ? `${filteredSongs.length} song${
                    filteredSongs.length !== 1 ? "s" : ""
                  } found`
                : "All Songs"}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredSongs.length === 0 ? (
            <div className="text-center py-12 space-y-4">
              <div className="p-4 bg-muted/30 rounded-full w-16 h-16 mx-auto flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <p className="text-muted-foreground">
                  {searchTerm
                    ? `No songs found matching "${searchTerm}"`
                    : "No songs available"}
                </p>
                {searchTerm && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleClearSearch}
                    className="mt-2"
                  >
                    Clear search
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="grid gap-2">
              {filteredSongs.map((song, index) => (
                <Link
                  key={song.href}
                  href={song.href}
                  className="block p-4 rounded-lg border border-border/50 hover:border-border hover:bg-accent/50 transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-sm font-medium text-primary">
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                          {song.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {artistDisplayName}
                        </p>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors">
                        <Music className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <FloatingMenu />
    </div>
  );
}

export default function ArtistPage(
  props: Omit<ArtistPageProps, "initialSongs">
) {
  const artistData = artistsData.find((artist) => artist.id === props.artistSlug);
  const songs = artistData?.songs.map((song) => ({
    title: song.title,
    href: song.href,
    slug: song.href.split("/").filter(Boolean).pop() || "",
  })) || [];

  return <ArtistPageView {...props} initialSongs={songs} />;
}
