import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";
import songData from "@/data/songs/grupo-pixote/brilho-de-cristal.json";

const [title, ...restOfCifra] = songData.cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function BrilhoDeCristalPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", songData.url || "");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="grupo-pixote" songSlug="brilho-de-cristal" />
      <FloatingMenu />
    </>
  );
}
