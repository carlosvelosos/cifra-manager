import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-aragao/papel-de-pao/

const cifra = `Jorge Aragao - Papel De Pao

<div class="kvMV">[Intro] <b data-chord-name="Cm7" data-chord-index="0" data-chord-scope-id="inline-chord-0">Cm7</b>

</div><div class="kvMV"><b data-chord-name="Cm" data-chord-index="1" data-chord-scope-id="inline-chord-1">Cm</b>             <b data-chord-name="G7" data-chord-index="2" data-chord-scope-id="inline-chord-2">G7</b>        <b data-chord-name="Cm" data-chord-index="3" data-chord-scope-id="inline-chord-3">Cm</b>    <b data-chord-name="C7" data-chord-index="4" data-chord-scope-id="inline-chord-4">C7</b>
Eu nem sei dizer o que senti
</div><div class="kvMV">            <b data-chord-name="Fm7" data-chord-index="5" data-chord-scope-id="inline-chord-5">Fm7</b>     <b data-chord-name="Bb7" data-chord-index="6" data-chord-scope-id="inline-chord-6">Bb7</b>   <b data-chord-name="Eb7M" data-chord-index="7" data-chord-scope-id="inline-chord-7">Eb7M</b>   <b data-chord-name="Cm" data-chord-index="8" data-chord-scope-id="inline-chord-8">Cm</b>
Quando eu acordei e não lhe vi
</div><div class="kvMV">                <b data-chord-name="Fm" data-chord-index="9" data-chord-scope-id="inline-chord-9">Fm</b>    <b data-chord-name="F#º" data-chord-index="10" data-chord-scope-id="inline-chord-10">F#º</b>
Confesso que chorei
</div><div class="kvMV">         <b data-chord-name="Cm/G" data-chord-index="11" data-chord-scope-id="inline-chord-11">Cm/G</b>       <b data-chord-name="Ab" data-chord-index="12" data-chord-scope-id="inline-chord-12">Ab</b>
Não suportei a dor
</div><div class="kvMV">       <b data-chord-name="Fm" data-chord-index="13" data-chord-scope-id="inline-chord-13">Fm</b>    <b data-chord-name="Ab6" data-chord-index="14" data-chord-scope-id="inline-chord-14">Ab6</b>           <b data-chord-name="G7(4)" data-chord-index="15" data-chord-scope-id="inline-chord-15">G7(4)</b>   <b data-chord-name="G7" data-chord-index="16" data-chord-scope-id="inline-chord-16">G7</b>
É doloroso se perder um grande amor

</div><div class="kvMV"><b data-chord-name="Cm" data-chord-index="17" data-chord-scope-id="inline-chord-17">Cm</b>        <b data-chord-name="G7" data-chord-index="18" data-chord-scope-id="inline-chord-18">G7</b>             <b data-chord-name="Cm" data-chord-index="19" data-chord-scope-id="inline-chord-19">Cm</b>  <b data-chord-name="C7" data-chord-index="20" data-chord-scope-id="inline-chord-20">C7</b>
Mais alucinado eu fiquei
</div><div class="kvMV">              <b data-chord-name="Fm" data-chord-index="21" data-chord-scope-id="inline-chord-21">Fm</b>   <b data-chord-name="Bb7" data-chord-index="22" data-chord-scope-id="inline-chord-22">Bb7</b>      <b data-chord-name="Eb7M" data-chord-index="23" data-chord-scope-id="inline-chord-23">Eb7M</b>   <b data-chord-name="Cm" data-chord-index="24" data-chord-scope-id="inline-chord-24">Cm</b>
Quando li o bilhete que encontrei

</div><div class="kvMV">   <b data-chord-name="Fm" data-chord-index="25" data-chord-scope-id="inline-chord-25">Fm</b>      <b data-chord-name="Bb7" data-chord-index="26" data-chord-scope-id="inline-chord-26">Bb7</b>  <b data-chord-name="Eb7M" data-chord-index="27" data-chord-scope-id="inline-chord-27">Eb7M</b>  <b data-chord-name="G7" data-chord-index="28" data-chord-scope-id="inline-chord-28">G7</b>       <b data-chord-name="Cm" data-chord-index="29" data-chord-scope-id="inline-chord-29">Cm</b>
Estava escrito num papel de pão
</div><div class="kvMV">      <b data-chord-name="Dm7(5-)" data-chord-index="30" data-chord-scope-id="inline-chord-30">Dm7(5-)</b>  <b data-chord-name="G7" data-chord-index="31" data-chord-scope-id="inline-chord-31">G7</b>  <b data-chord-name="Gm7(5-)" data-chord-index="32" data-chord-scope-id="inline-chord-32">Gm7(5-)</b>  <b data-chord-name="C7" data-chord-index="33" data-chord-scope-id="inline-chord-33">C7</b>
Foi o que arrasou meu coração
</div><div class="kvMV">          <b data-chord-name="Fm" data-chord-index="34" data-chord-scope-id="inline-chord-34">Fm</b>    <b data-chord-name="Bb7" data-chord-index="35" data-chord-scope-id="inline-chord-35">Bb7</b>    <b data-chord-name="Eb7M" data-chord-index="36" data-chord-scope-id="inline-chord-36">Eb7M</b>  <b data-chord-name="G7" data-chord-index="37" data-chord-scope-id="inline-chord-37">G7</b>    <b data-chord-name="Cm" data-chord-index="38" data-chord-scope-id="inline-chord-38">Cm</b>
Ainda me lembro bem estava escrito assim
</div><div class="kvMV">          <b data-chord-name="C#" data-chord-index="39" data-chord-scope-id="inline-chord-39">C#</b>             <b data-chord-name="G7" data-chord-index="40" data-chord-scope-id="inline-chord-40">G7</b>     <b data-chord-name="Cm" data-chord-index="41" data-chord-scope-id="inline-chord-41">Cm</b>
Não me procure nosso amor chegou ao fim
</div><div class="kvMV">      <b data-chord-name="C7" data-chord-index="42" data-chord-scope-id="inline-chord-42">C7</b>
Ao fim, estava
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function PapelDePaoPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-aragao/papel-de-pao/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-aragao"
        songSlug="papel-de-pao"
      />
      <FloatingMenu />
    </>
  );
}
