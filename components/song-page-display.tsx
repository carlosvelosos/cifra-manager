import CifraDisplay from "@/components/cifra-display";
import { getSongColumnOverride } from "@/lib/song-layout-config";
import type { CifraStructure } from "@/lib/types/cifra-types";

interface SongPageDisplayProps {
  title: string;
  cifraData: CifraStructure;
  artistSlug: string;
  songSlug: string;
}

export default function SongPageDisplay({
  title,
  cifraData,
  artistSlug,
  songSlug,
}: SongPageDisplayProps) {
  return (
    <CifraDisplay
      title={title}
      cifraData={cifraData}
      artistSlug={artistSlug}
      songSlug={songSlug}
      columnCountOverride={getSongColumnOverride(artistSlug, songSlug)}
    />
  );
}

