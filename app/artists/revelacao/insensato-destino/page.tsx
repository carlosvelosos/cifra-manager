import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/revelacao/insensato-destino/

const cifra = `Revelacao - Insensato Destino

<div class="kvMV"> <b data-chord-name="G" data-chord-index="0" data-chord-scope-id="inline-chord-0">G</b>               <b data-chord-name="F#m7(b5)" data-chord-index="1" data-chord-scope-id="inline-chord-1">F#m7(b5)</b>     <b data-chord-name="B7" data-chord-index="2" data-chord-scope-id="inline-chord-2">B7</b>
Oh....insensato destino pra quê?
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="3" data-chord-scope-id="inline-chord-3">Em</b>         <b data-chord-name="Em7" data-chord-index="4" data-chord-scope-id="inline-chord-4">Em7</b>        <b data-chord-name="Dm7" data-chord-index="5" data-chord-scope-id="inline-chord-5">Dm7</b>        <b data-chord-name="G7" data-chord-index="6" data-chord-scope-id="inline-chord-6">G7</b>
Tanta desilusão no meu viver
</div><div class="kvMV"><b data-chord-name="C" data-chord-index="7" data-chord-scope-id="inline-chord-7">C</b>         <b data-chord-name="D/C" data-chord-index="8" data-chord-scope-id="inline-chord-8">D/C</b>          <b data-chord-name="Bm7" data-chord-index="9" data-chord-scope-id="inline-chord-9">Bm7</b>           <b data-chord-name="E7" data-chord-index="10" data-chord-scope-id="inline-chord-10">E7</b>
Eu quero apenas ser feliz ao menos uma vez
</div><div class="kvMV"> <b data-chord-name="A7" data-chord-index="11" data-chord-scope-id="inline-chord-11">A7</b>             <b data-chord-name="Cm" data-chord-index="12" data-chord-scope-id="inline-chord-12">Cm</b>           <b data-chord-name="D7" data-chord-index="13" data-chord-scope-id="inline-chord-13">D7</b>
E conseguir o acalanto da paixão
</div><div class="kvMV"><b data-chord-name="C" data-chord-index="14" data-chord-scope-id="inline-chord-14">C</b>      <b data-chord-name="D/C" data-chord-index="15" data-chord-scope-id="inline-chord-15">D/C</b>         <b data-chord-name="Bm7" data-chord-index="16" data-chord-scope-id="inline-chord-16">Bm7</b>           <b data-chord-name="E7(9)" data-chord-index="17" data-chord-scope-id="inline-chord-17">E7(9)</b>       <b data-chord-name="A7" data-chord-index="18" data-chord-scope-id="inline-chord-18">A7</b>
Fui desprezado e magoado por alguém que abordou
</div><div class="kvMV"> <b data-chord-name="D7" data-chord-index="19" data-chord-scope-id="inline-chord-19">D7</b>      <b data-chord-name="Dm7" data-chord-index="20" data-chord-scope-id="inline-chord-20">Dm7</b>    <b data-chord-name="G7" data-chord-index="21" data-chord-scope-id="inline-chord-21">G7</b>
Meu coração
</div><div class="kvMV"><b data-chord-name="C" data-chord-index="22" data-chord-scope-id="inline-chord-22">C</b>       <b data-chord-name="D/C" data-chord-index="23" data-chord-scope-id="inline-chord-23">D/C</b>          <b data-chord-name="Bm7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Bm7</b>        <b data-chord-name="E7(9)" data-chord-index="25" data-chord-scope-id="inline-chord-25">E7(9)</b>        <b data-chord-name="A7" data-chord-index="26" data-chord-scope-id="inline-chord-26">A7</b>
Fui desprezado e magoado por alguém que abordou
</div><div class="kvMV"><b data-chord-name="D7" data-chord-index="27" data-chord-scope-id="inline-chord-27">D7</b>       <b data-chord-name="G" data-chord-index="28" data-chord-scope-id="inline-chord-28">G</b>           <b data-chord-name="D7" data-chord-index="29" data-chord-scope-id="inline-chord-29">D7</b>
Meu coração.......destino

</div><div class="kvMV"><b data-chord-name="Gm" data-chord-index="30" data-chord-scope-id="inline-chord-30">Gm</b>                      <b data-chord-name="Cm" data-chord-index="31" data-chord-scope-id="inline-chord-31">Cm</b>
Destino, por que fazes assim?
</div><div class="kvMV">               <b data-chord-name="F7" data-chord-index="32" data-chord-scope-id="inline-chord-32">F7</b>
Tenha pena de mim
</div><div class="kvMV">              <b data-chord-name="Bb" data-chord-index="33" data-chord-scope-id="inline-chord-33">Bb</b>
Veja bem não mereço sofrer
</div><div class="kvMV">                <b data-chord-name="Am7(b5)" data-chord-index="34" data-chord-scope-id="inline-chord-34">Am7(b5)</b>
Quero apenas um dia poder
</div><div class="kvMV"> <b data-chord-name="D7" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7</b>              <b data-chord-name="Gm" data-chord-index="36" data-chord-scope-id="inline-chord-36">Gm</b>       <b data-chord-name="A#/F" data-chord-index="37" data-chord-scope-id="inline-chord-37">A#/F</b>
Viver num mar de felicidade
</div><div class="kvMV">                  <b data-chord-name="A7" data-chord-index="38" data-chord-scope-id="inline-chord-38">A7</b>   <b data-chord-name="D7" data-chord-index="39" data-chord-scope-id="inline-chord-39">D7</b>   <b data-chord-name="Gm" data-chord-index="40" data-chord-scope-id="inline-chord-40">Gm</b>            <b data-chord-name="D7" data-chord-index="41" data-chord-scope-id="inline-chord-41">D7</b>
Com alguém que me ame de verdade.....oh insensato
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function InsensatoDestinoPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/revelacao/insensato-destino/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="revelacao"
        songSlug="insensato-destino"
      />
      <FloatingMenu />
    </>
  );
}
