import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-aragao/malandro/

const cifra = `Jorge Aragao - Malandro

<div class="kvMV">[Intro]

</div><div class="kvMV"><b data-chord-name="D6(9)" data-chord-index="0" data-chord-scope-id="inline-chord-0">D6(9)</b>  <b data-chord-name="Db7" data-chord-index="1" data-chord-scope-id="inline-chord-1">Db7</b>     <b data-chord-name="F#m7(5-)" data-chord-index="2" data-chord-scope-id="inline-chord-2">F#m7(5-)</b>   <b data-chord-name="B7" data-chord-index="3" data-chord-scope-id="inline-chord-3">B7</b>        <b data-chord-name="E7(9)" data-chord-index="4" data-chord-scope-id="inline-chord-4">E7(9)</b>  <b data-chord-name="A7" data-chord-index="5" data-chord-scope-id="inline-chord-5">A7</b>
Lá laiá laiá laiá laiá laiá laiá laiá
</div><div class="kvMV"><b data-chord-name="D6(9)" data-chord-index="6" data-chord-scope-id="inline-chord-6">D6(9)</b>  <b data-chord-name="Db7" data-chord-index="7" data-chord-scope-id="inline-chord-7">Db7</b>     <b data-chord-name="F#m7(5-)" data-chord-index="8" data-chord-scope-id="inline-chord-8">F#m7(5-)</b>   <b data-chord-name="B7" data-chord-index="9" data-chord-scope-id="inline-chord-9">B7</b>        <b data-chord-name="E7(9)" data-chord-index="10" data-chord-scope-id="inline-chord-10">E7(9)</b>  <b data-chord-name="A7" data-chord-index="11" data-chord-scope-id="inline-chord-11">A7</b>
Lá laiá laiá laiá laiá laiá laiá laiá

[Primeira Parte]

</div><div class="kvMV">   <b data-chord-name="D6(9)" data-chord-index="12" data-chord-scope-id="inline-chord-12">D6(9)</b>
Malandro
</div><div class="kvMV"><b data-chord-name="Db7" data-chord-index="13" data-chord-scope-id="inline-chord-13">Db7</b>                               <b data-chord-name="F#m7(5-)" data-chord-index="14" data-chord-scope-id="inline-chord-14">F#m7(5-)</b>
    Eu ando querendo falar com você
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="15" data-chord-scope-id="inline-chord-15">B7</b>                         <b data-chord-name="Em7(5-)" data-chord-index="16" data-chord-scope-id="inline-chord-16">Em7(5-)</b>
   Você tá sabendo que Zeca morreu
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="17" data-chord-scope-id="inline-chord-17">A7</b>                                     <b data-chord-name="D6(9)" data-chord-index="18" data-chord-scope-id="inline-chord-18">D6(9)</b>  <b data-chord-name="A7" data-chord-index="19" data-chord-scope-id="inline-chord-19">A7</b>
   Por causa de brigas que teve com a lei

</div><div class="kvMV">   <b data-chord-name="D6(9)" data-chord-index="20" data-chord-scope-id="inline-chord-20">D6(9)</b>
Malandro
</div><div class="kvMV"><b data-chord-name="Db7" data-chord-index="21" data-chord-scope-id="inline-chord-21">Db7</b>                                 <b data-chord-name="F#m7(5-)" data-chord-index="22" data-chord-scope-id="inline-chord-22">F#m7(5-)</b>
    Eu sei que você nem se liga no fato
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="23" data-chord-scope-id="inline-chord-23">B7</b>                            <b data-chord-name="Em7(5-)" data-chord-index="24" data-chord-scope-id="inline-chord-24">Em7(5-)</b>
   De ser capoeira muleque mulato
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="25" data-chord-scope-id="inline-chord-25">A7</b>                                <b data-chord-name="Am7" data-chord-index="26" data-chord-scope-id="inline-chord-26">Am7</b>  <b data-chord-name="D7(9)" data-chord-index="27" data-chord-scope-id="inline-chord-27">D7(9)</b>
   Perdido no mundo morrendo de amor ô ô

</div><div class="kvMV">   <b data-chord-name="G7M" data-chord-index="28" data-chord-scope-id="inline-chord-28">G7M</b>
Malandro
</div><div class="kvMV"><b data-chord-name="A/G" data-chord-index="29" data-chord-scope-id="inline-chord-29">A/G</b>                                <b data-chord-name="F#m7" data-chord-index="30" data-chord-scope-id="inline-chord-30">F#m7</b>
    Sou eu que te falo em nome daquela
</div><div class="kvMV"><b data-chord-name="B7(9)" data-chord-index="31" data-chord-scope-id="inline-chord-31">B7(9)</b>                                <b data-chord-name="Em7(9)" data-chord-index="32" data-chord-scope-id="inline-chord-32">Em7(9)</b>
      Que na passarela é porta-estandarte
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="33" data-chord-scope-id="inline-chord-33">A7</b>                              <b data-chord-name="Am7" data-chord-index="34" data-chord-scope-id="inline-chord-34">Am7</b>  <b data-chord-name="D7(9)" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7(9)</b>
   E lá na favela tem nome de flor

</div><div class="kvMV">   <b data-chord-name="G7M" data-chord-index="36" data-chord-scope-id="inline-chord-36">G7M</b>
Malandro
</div><div class="kvMV"><b data-chord-name="A/G" data-chord-index="37" data-chord-scope-id="inline-chord-37">A/G</b>                                 <b data-chord-name="F#m7" data-chord-index="38" data-chord-scope-id="inline-chord-38">F#m7</b>
    Só peço favor que te tenhas cuidado
</div><div class="kvMV"><b data-chord-name="B7(9)" data-chord-index="39" data-chord-scope-id="inline-chord-39">B7(9)</b>                                      <b data-chord-name="Em7(9)" data-chord-index="40" data-chord-scope-id="inline-chord-40">Em7(9)</b>
      As coisas não andam tão bem pro seu lado
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="41" data-chord-scope-id="inline-chord-41">A7</b>                             <b data-chord-name="D6(9)" data-chord-index="42" data-chord-scope-id="inline-chord-42">D6(9)</b>
   Assim você mata rosinha de dor

</div><div class="kvMV"><b data-chord-name="D6(9)" data-chord-index="43" data-chord-scope-id="inline-chord-43">D6(9)</b> <b data-chord-name="Db7" data-chord-index="44" data-chord-scope-id="inline-chord-44">Db7</b>     <b data-chord-name="F#m7(5-)" data-chord-index="45" data-chord-scope-id="inline-chord-45">F#m7(5-)</b>   <b data-chord-name="B7" data-chord-index="46" data-chord-scope-id="inline-chord-46">B7</b>        <b data-chord-name="E7(9)" data-chord-index="47" data-chord-scope-id="inline-chord-47">E7(9)</b>  <b data-chord-name="A7" data-chord-index="48" data-chord-scope-id="inline-chord-48">A7</b>
Lá laiá laiá laiá laiá laiá laiá laiá
</div><div class="kvMV"><b data-chord-name="D6(9)" data-chord-index="49" data-chord-scope-id="inline-chord-49">D6(9)</b> <b data-chord-name="Db7" data-chord-index="50" data-chord-scope-id="inline-chord-50">Db7</b>     <b data-chord-name="F#m7(5-)" data-chord-index="51" data-chord-scope-id="inline-chord-51">F#m7(5-)</b>   <b data-chord-name="B7" data-chord-index="52" data-chord-scope-id="inline-chord-52">B7</b>        <b data-chord-name="E7(9)" data-chord-index="53" data-chord-scope-id="inline-chord-53">E7(9)</b>  <b data-chord-name="A7" data-chord-index="54" data-chord-scope-id="inline-chord-54">A7</b>
Lá laiá laiá laiá laiá laiá laiá laiá

</div><div class="kvMV"><b data-chord-name="Gm/Bb" data-chord-index="55" data-chord-scope-id="inline-chord-55">Gm/Bb</b>  <b data-chord-name="Eb7M" data-chord-index="56" data-chord-scope-id="inline-chord-56">Eb7M</b>  <b data-chord-name="D7M" data-chord-index="57" data-chord-scope-id="inline-chord-57">D7M</b>
Ma____lan__dro
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function MalandroPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-aragao/malandro/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-aragao"
        songSlug="malandro"
      />
      <FloatingMenu />
    </>
  );
}
