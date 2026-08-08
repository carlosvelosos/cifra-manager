import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/delacruz/fatalmente/

const cifra = `Delacruz - Fatalmente

<div class="kvMV">[Intro] <b data-chord-name="A7M" data-chord-index="0" data-chord-scope-id="inline-chord-0">A7M</b>  <b data-chord-name="C7M" data-chord-index="1" data-chord-scope-id="inline-chord-1">C7M</b>  <b data-chord-name="Bb7M" data-chord-index="2" data-chord-scope-id="inline-chord-2">Bb7M</b>
</div><div class="kvMV">        <b data-chord-name="A7M" data-chord-index="3" data-chord-scope-id="inline-chord-3">A7M</b>  <b data-chord-name="C7M" data-chord-index="4" data-chord-scope-id="inline-chord-4">C7M</b>  <b data-chord-name="Bb7M" data-chord-index="5" data-chord-scope-id="inline-chord-5">Bb7M</b>

</div><div class="kvMV"><b data-chord-name="A7M" data-chord-index="6" data-chord-scope-id="inline-chord-6">A7M</b>       <b data-chord-name="A5+" data-chord-index="7" data-chord-scope-id="inline-chord-7">A5+</b>          <b data-chord-name="Dm6" data-chord-index="8" data-chord-scope-id="inline-chord-8">Dm6</b>                  <b data-chord-name="A7M" data-chord-index="9" data-chord-scope-id="inline-chord-9">A7M</b>
Passei a vida inteira procurando alguém como você
</div><div class="kvMV">         <b data-chord-name="A5+" data-chord-index="10" data-chord-scope-id="inline-chord-10">A5+</b>          <b data-chord-name="Dm6" data-chord-index="11" data-chord-scope-id="inline-chord-11">Dm6</b>                      <b data-chord-name="A7M" data-chord-index="12" data-chord-scope-id="inline-chord-12">A7M</b>
Nunca imaginei que um dia eu fosse me arrepender
</div><div class="kvMV">          <b data-chord-name="A5+" data-chord-index="13" data-chord-scope-id="inline-chord-13">A5+</b>               <b data-chord-name="Dm6" data-chord-index="14" data-chord-scope-id="inline-chord-14">Dm6</b>                    <b data-chord-name="A7M" data-chord-index="15" data-chord-scope-id="inline-chord-15">A7M</b>
Você tão linda assim não passava essa imagem para mim
</div><div class="kvMV">           <b data-chord-name="A5+" data-chord-index="16" data-chord-scope-id="inline-chord-16">A5+</b>            <b data-chord-name="Dm6" data-chord-index="17" data-chord-scope-id="inline-chord-17">Dm6</b>                      <b data-chord-name="A7M" data-chord-index="18" data-chord-scope-id="inline-chord-18">A7M</b>
Achei que nossa história nunca podesse chegar ao fim

</div><div class="kvMV">        <b data-chord-name="Bm7" data-chord-index="19" data-chord-scope-id="inline-chord-19">Bm7</b>    <b data-chord-name="C#m7" data-chord-index="20" data-chord-scope-id="inline-chord-20">C#m7</b>                    <b data-chord-name="D7M" data-chord-index="21" data-chord-scope-id="inline-chord-21">D7M</b>
Mas chegou, acabou, é hora de dizer adeus
</div><div class="kvMV">              <b data-chord-name="Dm6" data-chord-index="22" data-chord-scope-id="inline-chord-22">Dm6</b>                      <b data-chord-name="A7M" data-chord-index="23" data-chord-scope-id="inline-chord-23">A7M</b>
Vacilou terminou, e o culpado não foi eu
</div><div class="kvMV">       <b data-chord-name="Bm7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Bm7</b>     <b data-chord-name="C#m7" data-chord-index="25" data-chord-scope-id="inline-chord-25">C#m7</b>    <b data-chord-name="C#7" data-chord-index="26" data-chord-scope-id="inline-chord-26">C#7</b>             <b data-chord-name="Bm7" data-chord-index="27" data-chord-scope-id="inline-chord-27">Bm7</b>
Mas chegou, acabou, é hora de dizer adeus
</div><div class="kvMV">               <b data-chord-name="Dm6" data-chord-index="28" data-chord-scope-id="inline-chord-28">Dm6</b>         <b data-chord-name="E7" data-chord-index="29" data-chord-scope-id="inline-chord-29">E7</b>            <b data-chord-name="A7M" data-chord-index="30" data-chord-scope-id="inline-chord-30">A7M</b>
Vacilou, terminou, e o culpado não fui eu

</div><div class="kvMV">      <b data-chord-name="A7(4/9)" data-chord-index="31" data-chord-scope-id="inline-chord-31">A7(4/9)</b>                      <b data-chord-name="D7M" data-chord-index="32" data-chord-scope-id="inline-chord-32">D7M</b>          <b data-chord-name="G13" data-chord-index="33" data-chord-scope-id="inline-chord-33">G13</b>
Me entreguei de corpo inteiro e mesmo assim você quis outro
</div><div class="kvMV">     <b data-chord-name="A7M" data-chord-index="34" data-chord-scope-id="inline-chord-34">A7M</b>
 Alguém
</div><div class="kvMV">           <b data-chord-name="A7(4/9)" data-chord-index="35" data-chord-scope-id="inline-chord-35">A7(4/9)</b>        <b data-chord-name="D7M" data-chord-index="36" data-chord-scope-id="inline-chord-36">D7M</b>         <b data-chord-name="G13" data-chord-index="37" data-chord-scope-id="inline-chord-37">G13</b>           <b data-chord-name="A7M" data-chord-index="38" data-chord-scope-id="inline-chord-38">A7M</b>
O que aconteceu comigo eu não desejo pra mais ninguém
</div><div class="kvMV">          <b data-chord-name="A7(4/9)" data-chord-index="39" data-chord-scope-id="inline-chord-39">A7(4/9)</b>       <b data-chord-name="D#m7" data-chord-index="40" data-chord-scope-id="inline-chord-40">D#m7</b>          <b data-chord-name="Dm6" data-chord-index="41" data-chord-scope-id="inline-chord-41">Dm6</b>         <b data-chord-name="A7M" data-chord-index="42" data-chord-scope-id="inline-chord-42">A7M</b>
Eu sei que um dia você vai chegar pedindo pra voltar
</div><div class="kvMV">                          <b data-chord-name="Dm6" data-chord-index="43" data-chord-scope-id="inline-chord-43">Dm6</b>                       <b data-chord-name="A7M" data-chord-index="44" data-chord-scope-id="inline-chord-44">A7M</b>
Sinto muito é tarde, fatalmente terá outra em seu lugar

</div><div class="kvMV">[Final] <b data-chord-name="A7M" data-chord-index="45" data-chord-scope-id="inline-chord-45">A7M</b>  <b data-chord-name="C7M" data-chord-index="46" data-chord-scope-id="inline-chord-46">C7M</b>  <b data-chord-name="Bb7M" data-chord-index="47" data-chord-scope-id="inline-chord-47">Bb7M</b>
</div><div class="kvMV">        <b data-chord-name="A7M" data-chord-index="48" data-chord-scope-id="inline-chord-48">A7M</b>  <b data-chord-name="C7M" data-chord-index="49" data-chord-scope-id="inline-chord-49">C7M</b>  <b data-chord-name="Bb7M" data-chord-index="50" data-chord-scope-id="inline-chord-50">Bb7M</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function FatalmentePage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/delacruz/fatalmente/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="delacruz"
        songSlug="fatalmente"
      />
      <FloatingMenu />
    </>
  );
}
