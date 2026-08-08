import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/psirico/xenhenhem/

const cifra = `Psirico - Xenhenhem

<div class="kvMV"><b data-chord-name="Gm" data-chord-index="0" data-chord-scope-id="inline-chord-0">Gm</b>                 <b data-chord-name="D#" data-chord-index="1" data-chord-scope-id="inline-chord-1">D#</b>
A minha balada só acaba
</div><div class="kvMV">                     <b data-chord-name="Bb" data-chord-index="2" data-chord-scope-id="inline-chord-2">Bb</b>                      <b data-chord-name="F" data-chord-index="3" data-chord-scope-id="inline-chord-3">F</b>
Quando a cachaça termina, quando o dj vai embora
</div><div class="kvMV">                        <b data-chord-name="Gm" data-chord-index="4" data-chord-scope-id="inline-chord-4">Gm</b>   <b data-chord-name="D" data-chord-index="5" data-chord-scope-id="inline-chord-5">D</b>
Quando eu arrasto uma mina

</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="6" data-chord-scope-id="inline-chord-6">Gm</b>              <b data-chord-name="D" data-chord-index="7" data-chord-scope-id="inline-chord-7">D</b>
E depois, xenhenhém
</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="8" data-chord-scope-id="inline-chord-8">Gm</b>              <b data-chord-name="D" data-chord-index="9" data-chord-scope-id="inline-chord-9">D</b>
E depois, xenhenhém

</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="10" data-chord-scope-id="inline-chord-10">Gm</b>                     <b data-chord-name="D#" data-chord-index="11" data-chord-scope-id="inline-chord-11">D#</b>
Vem minha galera, minha moçada
</div><div class="kvMV">                  <b data-chord-name="Bb" data-chord-index="12" data-chord-scope-id="inline-chord-12">Bb</b>    <b data-chord-name="F" data-chord-index="13" data-chord-scope-id="inline-chord-13">F</b>
Minha turma, meu povão
</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="14" data-chord-scope-id="inline-chord-14">Gm</b>                        <b data-chord-name="D#" data-chord-index="15" data-chord-scope-id="inline-chord-15">D#</b>                   <b data-chord-name="Bb" data-chord-index="16" data-chord-scope-id="inline-chord-16">Bb</b> <b data-chord-name="F" data-chord-index="17" data-chord-scope-id="inline-chord-17">F</b>
Tem mulher boa, gente a toa, coisa linda no salão
</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="18" data-chord-scope-id="inline-chord-18">Gm</b>
Bota, cinto e chapéu
</div><div class="kvMV">       <b data-chord-name="D#" data-chord-index="19" data-chord-scope-id="inline-chord-19">D#</b>
Essa moda é arrochaneja
</div><div class="kvMV"><b data-chord-name="Bb" data-chord-index="20" data-chord-scope-id="inline-chord-20">Bb</b>
Eu vou perguntar
</div><div class="kvMV"><b data-chord-name="Cm" data-chord-index="21" data-chord-scope-id="inline-chord-21">Cm</b>                         <b data-chord-name="D" data-chord-index="22" data-chord-scope-id="inline-chord-22">D</b>
Levante a mão, quem quer cerveja

</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="23" data-chord-scope-id="inline-chord-23">Gm</b>              <b data-chord-name="D" data-chord-index="24" data-chord-scope-id="inline-chord-24">D</b>
E depois, xenhenhém
</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="25" data-chord-scope-id="inline-chord-25">Gm</b>              <b data-chord-name="D" data-chord-index="26" data-chord-scope-id="inline-chord-26">D</b>
E depois, xenhenhém

</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="27" data-chord-scope-id="inline-chord-27">Gm</b>                        <b data-chord-name="D#" data-chord-index="28" data-chord-scope-id="inline-chord-28">D#</b>
Se me traz o amor, mexe comigo
</div><div class="kvMV">              <b data-chord-name="Bb" data-chord-index="29" data-chord-scope-id="inline-chord-29">Bb</b>               <b data-chord-name="F" data-chord-index="30" data-chord-scope-id="inline-chord-30">F</b>
Agora vem me aquecer, estava aflito
</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="31" data-chord-scope-id="inline-chord-31">Gm</b>              <b data-chord-name="D#" data-chord-index="32" data-chord-scope-id="inline-chord-32">D#</b>                     <b data-chord-name="Cm" data-chord-index="33" data-chord-scope-id="inline-chord-33">Cm</b>
Se me traz o amor, nada mais vai me faltar
</div><div class="kvMV">               <b data-chord-name="D" data-chord-index="34" data-chord-scope-id="inline-chord-34">D</b>   <b data-chord-name="D7" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7</b>
Agora é só comemorar

</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="36" data-chord-scope-id="inline-chord-36">Gm</b>              <b data-chord-name="D" data-chord-index="37" data-chord-scope-id="inline-chord-37">D</b>
E depois, xenhenhém

</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="38" data-chord-scope-id="inline-chord-38">Gm</b>              <b data-chord-name="D" data-chord-index="39" data-chord-scope-id="inline-chord-39">D</b>
E depois, xenhenhém
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function XenhenhemPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/psirico/xenhenhem/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="psirico"
        songSlug="xenhenhem"
      />
      <FloatingMenu />
    </>
  );
}
