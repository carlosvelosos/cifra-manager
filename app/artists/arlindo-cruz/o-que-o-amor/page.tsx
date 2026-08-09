import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/arlindo-cruz/o-que-o-amor/

const cifra = `Arlindo Cruz - O Que O Amor

<div class="kvMV">[Intro] <b data-chord-name="Dm7" data-chord-index="0" data-chord-scope-id="inline-chord-0">Dm7</b>  <b data-chord-name="G7" data-chord-index="1" data-chord-scope-id="inline-chord-1">G7</b>  <b data-chord-name="C7M" data-chord-index="2" data-chord-scope-id="inline-chord-2">C7M</b>  <b data-chord-name="E7" data-chord-index="3" data-chord-scope-id="inline-chord-3">E7</b>
</div><div class="kvMV">        <b data-chord-name="F" data-chord-index="4" data-chord-scope-id="inline-chord-4">F</b>  <b data-chord-name="G7/F" data-chord-index="5" data-chord-scope-id="inline-chord-5">G7/F</b>  <b data-chord-name="Bm7(5-)" data-chord-index="6" data-chord-scope-id="inline-chord-6">Bm7(5-)</b>  <b data-chord-name="E7" data-chord-index="7" data-chord-scope-id="inline-chord-7">E7</b>

</div><div class="kvMV"><b data-chord-name="Am9" data-chord-index="8" data-chord-scope-id="inline-chord-8">Am9</b>     <b data-chord-name="Am7M" data-chord-index="9" data-chord-scope-id="inline-chord-9">Am7M</b>                 <b data-chord-name="Am7(9)" data-chord-index="10" data-chord-scope-id="inline-chord-10">Am7(9)</b>     <b data-chord-name="Am6(9)" data-chord-index="11" data-chord-scope-id="inline-chord-11">Am6(9)</b>
    Se perguntar o que é o amor pra mim
</div><div class="kvMV"><b data-chord-name="Dm7" data-chord-index="12" data-chord-scope-id="inline-chord-12">Dm7</b>                <b data-chord-name="G7" data-chord-index="13" data-chord-scope-id="inline-chord-13">G7</b>
    Não sei responder
</div><div class="kvMV"> <b data-chord-name="C7M" data-chord-index="14" data-chord-scope-id="inline-chord-14">C7M</b>             <b data-chord-name="E7" data-chord-index="15" data-chord-scope-id="inline-chord-15">E7</b>
Não sei explicar
</div><div class="kvMV"><b data-chord-name="Am9" data-chord-index="16" data-chord-scope-id="inline-chord-16">Am9</b>      <b data-chord-name="Am7M" data-chord-index="17" data-chord-scope-id="inline-chord-17">Am7M</b>              <b data-chord-name="Am7(9)" data-chord-index="18" data-chord-scope-id="inline-chord-18">Am7(9)</b>        <b data-chord-name="Am6(9)" data-chord-index="19" data-chord-scope-id="inline-chord-19">Am6(9)</b>
    Mas sei que o amor nasceu dentro de mim
</div><div class="kvMV"><b data-chord-name="Dm7" data-chord-index="20" data-chord-scope-id="inline-chord-20">Dm7</b>              <b data-chord-name="G7/F" data-chord-index="21" data-chord-scope-id="inline-chord-21">G7/F</b>
    Me fez renascer
</div><div class="kvMV"><b data-chord-name="Em7(5-)" data-chord-index="22" data-chord-scope-id="inline-chord-22">Em7(5-)</b>          <b data-chord-name="A7" data-chord-index="23" data-chord-scope-id="inline-chord-23">A7</b>
    Me fez despertar
</div><div class="kvMV">      <b data-chord-name="Dm7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Dm7</b>
Me disseram uma vez, que o danado do amor
</div><div class="kvMV"> <b data-chord-name="C7M" data-chord-index="25" data-chord-scope-id="inline-chord-25">C7M</b>       <b data-chord-name="Am" data-chord-index="26" data-chord-scope-id="inline-chord-26">Am</b>
Pode ser fatal
</div><div class="kvMV"><b data-chord-name="Dm7" data-chord-index="27" data-chord-scope-id="inline-chord-27">Dm7</b>              <b data-chord-name="Bb7M" data-chord-index="28" data-chord-scope-id="inline-chord-28">Bb7M</b>        <b data-chord-name="A7M" data-chord-index="29" data-chord-scope-id="inline-chord-29">A7M</b>  <b data-chord-name="A6" data-chord-index="30" data-chord-scope-id="inline-chord-30">A6</b>
    Dor sem ter remedio pra curar
</div><div class="kvMV">     <b data-chord-name="Dm7" data-chord-index="31" data-chord-scope-id="inline-chord-31">Dm7</b>
Me disseram tambem
</div><div class="kvMV">                       <b data-chord-name="C7M" data-chord-index="32" data-chord-scope-id="inline-chord-32">C7M</b>            <b data-chord-name="Am" data-chord-index="33" data-chord-scope-id="inline-chord-33">Am</b>
Que o amor faz o bem e que vence o mau
</div><div class="kvMV">   <b data-chord-name="B7" data-chord-index="34" data-chord-scope-id="inline-chord-34">B7</b>                                   <b data-chord-name="Bm7(5-)" data-chord-index="35" data-chord-scope-id="inline-chord-35">Bm7(5-)</b> <b data-chord-name="E7" data-chord-index="36" data-chord-scope-id="inline-chord-36">E7</b>  <b data-chord-name="Am7" data-chord-index="37" data-chord-scope-id="inline-chord-37">Am7</b>
Até hoje ninguem conseguiu definir o que é o   amor

</div><div class="kvMV">               <b data-chord-name="A7" data-chord-index="38" data-chord-scope-id="inline-chord-38">A7</b>           <b data-chord-name="D7(9)" data-chord-index="39" data-chord-scope-id="inline-chord-39">D7(9)</b>
Quando a gente ama, brilha mais que o sol
</div><div class="kvMV">   <b data-chord-name="Dm7(9)" data-chord-index="40" data-chord-scope-id="inline-chord-40">Dm7(9)</b>  <b data-chord-name="G" data-chord-index="41" data-chord-scope-id="inline-chord-41">G</b>        <b data-chord-name="C7M" data-chord-index="42" data-chord-scope-id="inline-chord-42">C7M</b>  <b data-chord-name="E7(9-)" data-chord-index="43" data-chord-scope-id="inline-chord-43">E7(9-)</b>     <b data-chord-name="Am7(9)" data-chord-index="44" data-chord-scope-id="inline-chord-44">Am7(9)</b>
É muita luz, é emo_ção, O amor
</div><div class="kvMV">               <b data-chord-name="A7" data-chord-index="45" data-chord-scope-id="inline-chord-45">A7</b>           <b data-chord-name="D7(4)" data-chord-index="46" data-chord-scope-id="inline-chord-46">D7(4)</b>     <b data-chord-name="D7" data-chord-index="47" data-chord-scope-id="inline-chord-47">D7</b>
Quando a gente ama, é o clarão do luar
</div><div class="kvMV">     <b data-chord-name="Dm7" data-chord-index="48" data-chord-scope-id="inline-chord-48">Dm7</b>  <b data-chord-name="G7" data-chord-index="49" data-chord-scope-id="inline-chord-49">G7</b>   <b data-chord-name="C7M" data-chord-index="50" data-chord-scope-id="inline-chord-50">C7M</b>    <b data-chord-name="E7" data-chord-index="51" data-chord-scope-id="inline-chord-51">E7</b>     <b data-chord-name="Am7" data-chord-index="52" data-chord-scope-id="inline-chord-52">Am7</b>
Que vem abençoar, O nosso amor

</div><div class="kvMV">               <b data-chord-name="A7" data-chord-index="53" data-chord-scope-id="inline-chord-53">A7</b>           <b data-chord-name="D7(9)" data-chord-index="54" data-chord-scope-id="inline-chord-54">D7(9)</b>
Quando a gente ama, brilha mais que o sol
</div><div class="kvMV"><b data-chord-name="Dm7" data-chord-index="55" data-chord-scope-id="inline-chord-55">Dm7</b>      <b data-chord-name="G7" data-chord-index="56" data-chord-scope-id="inline-chord-56">G7</b>      <b data-chord-name="C7M" data-chord-index="57" data-chord-scope-id="inline-chord-57">C7M</b>  <b data-chord-name="E7" data-chord-index="58" data-chord-scope-id="inline-chord-58">E7</b>      <b data-chord-name="Am7(9)" data-chord-index="59" data-chord-scope-id="inline-chord-59">Am7(9)</b>
É muita luz, é emoção, O amor
</div><div class="kvMV">               <b data-chord-name="A7" data-chord-index="60" data-chord-scope-id="inline-chord-60">A7</b>           <b data-chord-name="D7(4)" data-chord-index="61" data-chord-scope-id="inline-chord-61">D7(4)</b>     <b data-chord-name="D7" data-chord-index="62" data-chord-scope-id="inline-chord-62">D7</b>
Quando a gente ama, é o clarão do luar
</div><div class="kvMV">     <b data-chord-name="Dm7" data-chord-index="63" data-chord-scope-id="inline-chord-63">Dm7</b>  <b data-chord-name="G7" data-chord-index="64" data-chord-scope-id="inline-chord-64">G7</b>   <b data-chord-name="C7M" data-chord-index="65" data-chord-scope-id="inline-chord-65">C7M</b>    <b data-chord-name="E7" data-chord-index="66" data-chord-scope-id="inline-chord-66">E7</b>     <b data-chord-name="Am7" data-chord-index="67" data-chord-scope-id="inline-chord-67">Am7</b>
Que vem abençoar, O nosso amor
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function OQueOAmorPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/arlindo-cruz/o-que-o-amor/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="arlindo-cruz" songSlug="o-que-o-amor" />
      <FloatingMenu />
    </>
  );
}
