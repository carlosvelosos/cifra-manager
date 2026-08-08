import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-aragao/ja-e/

const cifra = `Jorge Aragao - Ja E

<div class="kvMV">[Intro] <b data-chord-name="D6(9)" data-chord-index="0" data-chord-scope-id="inline-chord-0">D6(9)</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">E|-------------------------------| 
B|-3-2-0-2-0---------------------| 
G|-----------2-4-2-0-2-0---------| 
D|-----------------------4-2-0---| 
A|-----------------------------2-| 
E|-------------------------------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="G7M" data-chord-index="1" data-chord-scope-id="inline-chord-1">G7M</b>
Não sei como aconteceu
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="2" data-chord-scope-id="inline-chord-2">A7</b>
Dava tudo pra saber
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="3" data-chord-scope-id="inline-chord-3">F#m7</b>
Onde você se escondeu
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="4" data-chord-scope-id="inline-chord-4">Am7</b>               <b data-chord-name="D7" data-chord-index="5" data-chord-scope-id="inline-chord-5">D7</b>
Tô pensando em te escrever
</div><div class="kvMV"><b data-chord-name="G7M" data-chord-index="6" data-chord-scope-id="inline-chord-6">G7M</b>
Uma carta de amor
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="7" data-chord-scope-id="inline-chord-7">A7</b>
Em forma de um coração
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="8" data-chord-scope-id="inline-chord-8">F#m7</b>
Ou quem sabe lhe dizer
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="9" data-chord-scope-id="inline-chord-9">Am7</b>         <b data-chord-name="D7" data-chord-index="10" data-chord-scope-id="inline-chord-10">D7</b>
Que a nossa união
</div><div class="kvMV">    <b data-chord-name="G7M" data-chord-index="11" data-chord-scope-id="inline-chord-11">G7M</b>           <b data-chord-name="A7" data-chord-index="12" data-chord-scope-id="inline-chord-12">A7</b>                     <b data-chord-name="F#m7" data-chord-index="13" data-chord-scope-id="inline-chord-13">F#m7</b>
Foi linda ... pra gente acabar assim ... ainda
</div><div class="kvMV">   <b data-chord-name="Am7" data-chord-index="14" data-chord-scope-id="inline-chord-14">Am7</b>           <b data-chord-name="D7" data-chord-index="15" data-chord-scope-id="inline-chord-15">D7</b>   <b data-chord-name="G7M" data-chord-index="16" data-chord-scope-id="inline-chord-16">G7M</b>          <b data-chord-name="A7" data-chord-index="17" data-chord-scope-id="inline-chord-17">A7</b>
Se dependesse de mim linda ... pra gente
</div><div class="kvMV">              <b data-chord-name="F#m7" data-chord-index="18" data-chord-scope-id="inline-chord-18">F#m7</b>  <b data-chord-name="Am7" data-chord-index="19" data-chord-scope-id="inline-chord-19">Am7</b>  <b data-chord-name="D7" data-chord-index="20" data-chord-scope-id="inline-chord-20">D7</b>
Acabar assim ainda

</div><div class="kvMV">               <b data-chord-name="G7M" data-chord-index="21" data-chord-scope-id="inline-chord-21">G7M</b>
Pra onde você for
</div><div class="kvMV">              <b data-chord-name="A7" data-chord-index="22" data-chord-scope-id="inline-chord-22">A7</b>
Lá pra mim já é
</div><div class="kvMV"> <b data-chord-name="F#m7(5-)" data-chord-index="23" data-chord-scope-id="inline-chord-23">F#m7(5-)</b>
Irei
</div><div class="kvMV">           <b data-chord-name="B7" data-chord-index="24" data-chord-scope-id="inline-chord-24">B7</b>
Se você quiser
</div><div class="kvMV">            <b data-chord-name="Em7" data-chord-index="25" data-chord-scope-id="inline-chord-25">Em7</b>  <b data-chord-name="F#m7" data-chord-index="26" data-chord-scope-id="inline-chord-26">F#m7</b>
A saudade é dor
</div><div class="kvMV">           <b data-chord-name="G7M" data-chord-index="27" data-chord-scope-id="inline-chord-27">G7M</b>
Volta meu amor
</div><div class="kvMV">  <b data-chord-name="A7" data-chord-index="28" data-chord-scope-id="inline-chord-28">A7</b>            <b data-chord-name="Am7" data-chord-index="29" data-chord-scope-id="inline-chord-29">Am7</b>  <b data-chord-name="D7" data-chord-index="30" data-chord-scope-id="inline-chord-30">D7</b>
Assim que você puder

</div><div class="kvMV">              <b data-chord-name="G7M" data-chord-index="31" data-chord-scope-id="inline-chord-31">G7M</b>
Pra onde você for
</div><div class="kvMV">              <b data-chord-name="A7" data-chord-index="32" data-chord-scope-id="inline-chord-32">A7</b>
Lá pra mim já é
</div><div class="kvMV"> <b data-chord-name="F#m7(5-)" data-chord-index="33" data-chord-scope-id="inline-chord-33">F#m7(5-)</b>
Irei
</div><div class="kvMV">           <b data-chord-name="B7" data-chord-index="34" data-chord-scope-id="inline-chord-34">B7</b>
Se você quiser
</div><div class="kvMV">            <b data-chord-name="Em7" data-chord-index="35" data-chord-scope-id="inline-chord-35">Em7</b>  <b data-chord-name="F#m7" data-chord-index="36" data-chord-scope-id="inline-chord-36">F#m7</b>
A saudade é dor
</div><div class="kvMV">           <b data-chord-name="G7M" data-chord-index="37" data-chord-scope-id="inline-chord-37">G7M</b>
Volta meu amor
</div><div class="kvMV">  <b data-chord-name="A7(4/9)" data-chord-index="38" data-chord-scope-id="inline-chord-38">A7(4/9)</b>   <b data-chord-name="D6(9)" data-chord-index="39" data-chord-scope-id="inline-chord-39">D6(9)</b>
Assim que puder
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function JaEPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-aragao/ja-e/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-aragao"
        songSlug="ja-e"
      />
      <FloatingMenu />
    </>
  );
}
