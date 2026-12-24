import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";
import songData from "@/data/songs/charlie-brown-jr/ela-vai-voltar-todos-os-defeitos-de-uma-mulher-perfeita.json";

const [title, ...restOfCifra] = songData.cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function ElaVaiVoltarTodosOsDefeitosDeUmaMulherPerfeitaPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", songData.url || "");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="charlie-brown-jr" songSlug="ela-vai-voltar-todos-os-defeitos-de-uma-mulher-perfeita" />
      <FloatingMenu />
    </>
  );
}
