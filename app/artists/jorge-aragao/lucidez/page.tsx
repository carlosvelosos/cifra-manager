import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-aragao/lucidez/

const cifra = `Jorge Aragao - Lucidez

<div class="kvMV">[Intro] <b data-chord-name="E7M(9)" data-chord-index="0" data-chord-scope-id="inline-chord-0">E7M(9)</b>  <b data-chord-name="F#7" data-chord-index="1" data-chord-scope-id="inline-chord-1">F#7</b>  <b data-chord-name="F#m7" data-chord-index="2" data-chord-scope-id="inline-chord-2">F#m7</b>
</div><div class="kvMV">        <b data-chord-name="B7(4/9)" data-chord-index="3" data-chord-scope-id="inline-chord-3">B7(4/9)</b>  <b data-chord-name="E7M(9)" data-chord-index="4" data-chord-scope-id="inline-chord-4">E7M(9)</b>  <b data-chord-name="B7(4/9)" data-chord-index="5" data-chord-scope-id="inline-chord-5">B7(4/9)</b>
</div><div class="kvMV">        <b data-chord-name="E7M(9)" data-chord-index="6" data-chord-scope-id="inline-chord-6">E7M(9)</b>  <b data-chord-name="F#7" data-chord-index="7" data-chord-scope-id="inline-chord-7">F#7</b>  <b data-chord-name="F#m7" data-chord-index="8" data-chord-scope-id="inline-chord-8">F#m7</b>
</div><div class="kvMV">        <b data-chord-name="B7(4/9)" data-chord-index="9" data-chord-scope-id="inline-chord-9">B7(4/9)</b>  <b data-chord-name="E7M(9)" data-chord-index="10" data-chord-scope-id="inline-chord-10">E7M(9)</b>  <b data-chord-name="B7(4/9)" data-chord-index="11" data-chord-scope-id="inline-chord-11">B7(4/9)</b>

[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="E7M(9)" data-chord-index="12" data-chord-scope-id="inline-chord-12">E7M(9)</b>                        <b data-chord-name="F#7" data-chord-index="13" data-chord-scope-id="inline-chord-13">F#7</b>
       Por favor, não me olhe assim
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="14" data-chord-scope-id="inline-chord-14">F#m7</b>             <b data-chord-name="B7(4/9)" data-chord-index="15" data-chord-scope-id="inline-chord-15">B7(4/9)</b>       <b data-chord-name="E7M(9)" data-chord-index="16" data-chord-scope-id="inline-chord-16">E7M(9)</b>     <b data-chord-name="F#m7" data-chord-index="17" data-chord-scope-id="inline-chord-17">F#m7</b>  <b data-chord-name="B7(4/9)" data-chord-index="18" data-chord-scope-id="inline-chord-18">B7(4/9)</b>
     Se não for,    vou viver só para mim
</div><div class="kvMV"><b data-chord-name="E7M(9)" data-chord-index="19" data-chord-scope-id="inline-chord-19">E7M(9)</b>                     <b data-chord-name="F#7" data-chord-index="20" data-chord-scope-id="inline-chord-20">F#7</b>
       Aliás, se isso acontecer
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="21" data-chord-scope-id="inline-chord-21">F#m7</b>                       <b data-chord-name="E7M(9)" data-chord-index="22" data-chord-scope-id="inline-chord-22">E7M(9)</b>
     Tanto faz, já me fiz por merecer

</div><div class="kvMV">                  <b data-chord-name="F#7" data-chord-index="23" data-chord-scope-id="inline-chord-23">F#7</b>
Mas cuidado, não vá se entregar
</div><div class="kvMV">                <b data-chord-name="Am6" data-chord-index="24" data-chord-scope-id="inline-chord-24">Am6</b>
Nosso caso não pode vazar
</div><div class="kvMV">                 <b data-chord-name="E7M(9)" data-chord-index="25" data-chord-scope-id="inline-chord-25">E7M(9)</b>
E tão bom se querer
</div><div class="kvMV">       <b data-chord-name="G#7" data-chord-index="26" data-chord-scope-id="inline-chord-26">G#7</b>
Sem saber
</div><div class="kvMV">      <b data-chord-name="A7M" data-chord-index="27" data-chord-scope-id="inline-chord-27">A7M</b>      <b data-chord-name="Am6" data-chord-index="28" data-chord-scope-id="inline-chord-28">Am6</b>  <b data-chord-name="D7(9)" data-chord-index="29" data-chord-scope-id="inline-chord-29">D7(9)</b>
Como vai terminar

</div><div class="kvMV"><b data-chord-name="G#m7" data-chord-index="30" data-chord-scope-id="inline-chord-30">G#m7</b>    <b data-chord-name="C#7" data-chord-index="31" data-chord-scope-id="inline-chord-31">C#7</b>  <b data-chord-name="F#m7" data-chord-index="32" data-chord-scope-id="inline-chord-32">F#m7</b>
Onde a luci_dez se aninhar
</div><div class="kvMV"> <b data-chord-name="Am7" data-chord-index="33" data-chord-scope-id="inline-chord-33">Am7</b>     <b data-chord-name="D7(9)" data-chord-index="34" data-chord-scope-id="inline-chord-34">D7(9)</b>
Pode deixar
</div><div class="kvMV">  <b data-chord-name="G#m7" data-chord-index="35" data-chord-scope-id="inline-chord-35">G#m7</b>    <b data-chord-name="C#7" data-chord-index="36" data-chord-scope-id="inline-chord-36">C#7</b>  <b data-chord-name="F#m7" data-chord-index="37" data-chord-scope-id="inline-chord-37">F#m7</b>
Quando a soli_dão apertar
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="38" data-chord-scope-id="inline-chord-38">Am7</b>         <b data-chord-name="D7(9)" data-chord-index="39" data-chord-scope-id="inline-chord-39">D7(9)</b>
Olhe pro lado
</div><div class="kvMV"><b data-chord-name="G#m" data-chord-index="40" data-chord-scope-id="inline-chord-40">G#m</b>         <b data-chord-name="C#7" data-chord-index="41" data-chord-scope-id="inline-chord-41">C#7</b>  <b data-chord-name="C7" data-chord-index="42" data-chord-scope-id="inline-chord-42">C7</b>  <b data-chord-name="B7(4/9)" data-chord-index="43" data-chord-scope-id="inline-chord-43">B7(4/9)</b>
Olhe pro lado
</div><div class="kvMV">                 <b data-chord-name="E7M(9)" data-chord-index="44" data-chord-scope-id="inline-chord-44">E7M(9)</b>
Que estarei por lá

</div><div class="kvMV">( <b data-chord-name="F#7" data-chord-index="45" data-chord-scope-id="inline-chord-45">F#7</b>  <b data-chord-name="F#m7" data-chord-index="46" data-chord-scope-id="inline-chord-46">F#m7</b>  <b data-chord-name="E7M(9)" data-chord-index="47" data-chord-scope-id="inline-chord-47">E7M(9)</b> )

</div><div class="kvMV">                  <b data-chord-name="F#7" data-chord-index="48" data-chord-scope-id="inline-chord-48">F#7</b>
Mas cuidado, não vá se entregar
</div><div class="kvMV">                <b data-chord-name="Am6" data-chord-index="49" data-chord-scope-id="inline-chord-49">Am6</b>
Nosso caso não pode vazar
</div><div class="kvMV">                 <b data-chord-name="E7M(9)" data-chord-index="50" data-chord-scope-id="inline-chord-50">E7M(9)</b>
E tão bom se querer
</div><div class="kvMV">       <b data-chord-name="G#7" data-chord-index="51" data-chord-scope-id="inline-chord-51">G#7</b>
Sem saber
</div><div class="kvMV">      <b data-chord-name="A7M" data-chord-index="52" data-chord-scope-id="inline-chord-52">A7M</b>      <b data-chord-name="Am6" data-chord-index="53" data-chord-scope-id="inline-chord-53">Am6</b>  <b data-chord-name="D7(9)" data-chord-index="54" data-chord-scope-id="inline-chord-54">D7(9)</b>
Como vai terminar

</div><div class="kvMV"><b data-chord-name="G#m7" data-chord-index="55" data-chord-scope-id="inline-chord-55">G#m7</b>    <b data-chord-name="C#7" data-chord-index="56" data-chord-scope-id="inline-chord-56">C#7</b>  <b data-chord-name="F#m7" data-chord-index="57" data-chord-scope-id="inline-chord-57">F#m7</b>
Onde a luci_dez se aninhar
</div><div class="kvMV"> <b data-chord-name="Am7" data-chord-index="58" data-chord-scope-id="inline-chord-58">Am7</b>     <b data-chord-name="D7(9)" data-chord-index="59" data-chord-scope-id="inline-chord-59">D7(9)</b>
Pode deixar
</div><div class="kvMV">  <b data-chord-name="G#m7" data-chord-index="60" data-chord-scope-id="inline-chord-60">G#m7</b>    <b data-chord-name="C#7" data-chord-index="61" data-chord-scope-id="inline-chord-61">C#7</b>  <b data-chord-name="F#m7" data-chord-index="62" data-chord-scope-id="inline-chord-62">F#m7</b>
Quando a soli_dão apertar
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="63" data-chord-scope-id="inline-chord-63">Am7</b>         <b data-chord-name="D7(9)" data-chord-index="64" data-chord-scope-id="inline-chord-64">D7(9)</b>
Olhe pro lado
</div><div class="kvMV"><b data-chord-name="G#m" data-chord-index="65" data-chord-scope-id="inline-chord-65">G#m</b>         <b data-chord-name="C#7" data-chord-index="66" data-chord-scope-id="inline-chord-66">C#7</b>  <b data-chord-name="C7" data-chord-index="67" data-chord-scope-id="inline-chord-67">C7</b>  <b data-chord-name="B7(4/9)" data-chord-index="68" data-chord-scope-id="inline-chord-68">B7(4/9)</b>
Olhe pro lado
</div><div class="kvMV">                 <b data-chord-name="E7M(9)" data-chord-index="69" data-chord-scope-id="inline-chord-69">E7M(9)</b>
Que estarei por lá

</div><div class="kvMV">[Final] <b data-chord-name="F#7" data-chord-index="70" data-chord-scope-id="inline-chord-70">F#7</b>  <b data-chord-name="F#m7" data-chord-index="71" data-chord-scope-id="inline-chord-71">F#m7</b>  <b data-chord-name="E7M(9)" data-chord-index="72" data-chord-scope-id="inline-chord-72">E7M(9)</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function LucidezPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-aragao/lucidez/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-aragao"
        songSlug="lucidez"
      />
      <FloatingMenu />
    </>
  );
}
