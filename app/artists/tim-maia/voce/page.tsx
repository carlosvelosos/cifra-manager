import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/tim-maia/voce/

const cifra = `Tim Maia - Voce

<div class="kvMV">[Primeira Parte]

</div><div class="kvMV">      <b data-chord-name="Em" data-chord-index="0" data-chord-scope-id="inline-chord-0">Em</b>
De repente a dor
</div><div class="kvMV">        <b data-chord-name="Em/D" data-chord-index="1" data-chord-scope-id="inline-chord-1">Em/D</b>
De esperar terminou
</div><div class="kvMV">  <b data-chord-name="Am" data-chord-index="2" data-chord-scope-id="inline-chord-2">Am</b>      <b data-chord-name="Am7" data-chord-index="3" data-chord-scope-id="inline-chord-3">Am7</b>
E o amor veio enfim
</div><div class="kvMV">        <b data-chord-name="Am" data-chord-index="4" data-chord-scope-id="inline-chord-4">Am</b>
Eu que sempre sonhei
</div><div class="kvMV">        <b data-chord-name="B7" data-chord-index="5" data-chord-scope-id="inline-chord-5">B7</b>
Mas não acreditei
</div><div class="kvMV">      <b data-chord-name="Em" data-chord-index="6" data-chord-scope-id="inline-chord-6">Em</b>     <b data-chord-name="F#m7(5-)" data-chord-index="7" data-chord-scope-id="inline-chord-7">F#m7(5-)</b>  <b data-chord-name="B7" data-chord-index="8" data-chord-scope-id="inline-chord-8">B7</b>
Muito em mim

</div><div class="kvMV">      <b data-chord-name="Em" data-chord-index="9" data-chord-scope-id="inline-chord-9">Em</b>
Vi o tempo passar
</div><div class="kvMV">     <b data-chord-name="Em/D" data-chord-index="10" data-chord-scope-id="inline-chord-10">Em/D</b>
O inverno chegar
</div><div class="kvMV">    <b data-chord-name="Am" data-chord-index="11" data-chord-scope-id="inline-chord-11">Am</b>            <b data-chord-name="Am7" data-chord-index="12" data-chord-scope-id="inline-chord-12">Am7</b>
Outra vez mas desta vez
</div><div class="kvMV">       <b data-chord-name="Am" data-chord-index="13" data-chord-scope-id="inline-chord-13">Am</b>         <b data-chord-name="Am/G" data-chord-index="14" data-chord-scope-id="inline-chord-14">Am/G</b>
Todo pranto sumiu
</div><div class="kvMV">      <b data-chord-name="F7" data-chord-index="15" data-chord-scope-id="inline-chord-15">F7</b>
Um encanto surgiu
</div><div class="kvMV">      <b data-chord-name="B7" data-chord-index="16" data-chord-scope-id="inline-chord-16">B7</b>  Riff 1
Meu amor

[Tab - Riff 1]
</div><div class="kvMV"><div class="tabs"><span class="tab">E|-----------------------------------------------------| 
B|-----------------------------------------------------| 
G|----------------------------------4--4---------------| 
D|-4---4------4---4-----4---4-------2--2---------------| 
A|-2---0------0---2-----2---0-------4--4---------------| 
E|--------2--------------------2-----------------------| 
</span></div>                                       ↓  ↑

[Refrão]

</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="17" data-chord-scope-id="inline-chord-17">E</b>
Você
</div><div class="kvMV">               <b data-chord-name="F#m7" data-chord-index="18" data-chord-scope-id="inline-chord-18">F#m7</b>
É mais do que sei
</div><div class="kvMV">               <b data-chord-name="G#m7" data-chord-index="19" data-chord-scope-id="inline-chord-19">G#m7</b>
É mais que pensei
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="20" data-chord-scope-id="inline-chord-20">F#m7</b>  <b data-chord-name="B7" data-chord-index="21" data-chord-scope-id="inline-chord-21">B7</b>
É mais que esperava, baby
</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="22" data-chord-scope-id="inline-chord-22">E</b>
Você
</div><div class="kvMV">          <b data-chord-name="F#m7" data-chord-index="23" data-chord-scope-id="inline-chord-23">F#m7</b>
É algo assim
</div><div class="kvMV">            <b data-chord-name="G#m7" data-chord-index="24" data-chord-scope-id="inline-chord-24">G#m7</b>
É tudo pra mim
</div><div class="kvMV">              <b data-chord-name="F#m7" data-chord-index="25" data-chord-scope-id="inline-chord-25">F#m7</b>  <b data-chord-name="B7" data-chord-index="26" data-chord-scope-id="inline-chord-26">B7</b>
É como eu sonhava, baby

</div><div class="kvMV"><b data-chord-name="E" data-chord-index="27" data-chord-scope-id="inline-chord-27">E</b>           <b data-chord-name="A" data-chord-index="28" data-chord-scope-id="inline-chord-28">A</b>
  Sou feliz   agora
</div><div class="kvMV"><b data-chord-name="E" data-chord-index="29" data-chord-scope-id="inline-chord-29">E</b>             <b data-chord-name="A" data-chord-index="30" data-chord-scope-id="inline-chord-30">A</b>         <b data-chord-name="G#m7" data-chord-index="31" data-chord-scope-id="inline-chord-31">G#m7</b>
  Não, não vá   embora não
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="32" data-chord-scope-id="inline-chord-32">F#m7</b>                      <b data-chord-name="G#m7" data-chord-index="33" data-chord-scope-id="inline-chord-33">G#m7</b>  <b data-chord-name="F#m7" data-chord-index="34" data-chord-scope-id="inline-chord-34">F#m7</b>  <b data-chord-name="B7" data-chord-index="35" data-chord-scope-id="inline-chord-35">B7</b>
     Não, não, não, não, não

[Tab - Riff 2]
</div><div class="kvMV"><div class="tabs"><span class="tab">E|-----------------------------------------------------| 
B|-----------------------------------------------------| 
G|-----------------------------------------------------| 
D|-----------------------------------------------------| 
A|-2h4-2-----------------------------------------------| 
E|-------4-2-------------------------------------------| 
</span></div>
</div><div class="kvMV">( <b data-chord-name="E7" data-chord-index="36" data-chord-scope-id="inline-chord-36">E7</b>  <b data-chord-name="A7" data-chord-index="37" data-chord-scope-id="inline-chord-37">A7</b>  <b data-chord-name="E7" data-chord-index="38" data-chord-scope-id="inline-chord-38">E7</b>  <b data-chord-name="A7" data-chord-index="39" data-chord-scope-id="inline-chord-39">A7</b> )

[Refrão]

</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="40" data-chord-scope-id="inline-chord-40">E</b>
Você
</div><div class="kvMV">               <b data-chord-name="F#m7" data-chord-index="41" data-chord-scope-id="inline-chord-41">F#m7</b>
É mais do que sei
</div><div class="kvMV">               <b data-chord-name="G#m7" data-chord-index="42" data-chord-scope-id="inline-chord-42">G#m7</b>
É mais que pensei
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="43" data-chord-scope-id="inline-chord-43">F#m7</b>  <b data-chord-name="B7" data-chord-index="44" data-chord-scope-id="inline-chord-44">B7</b>
É mais que esperava, baby
</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="45" data-chord-scope-id="inline-chord-45">E</b>
Você
</div><div class="kvMV">          <b data-chord-name="F#m7" data-chord-index="46" data-chord-scope-id="inline-chord-46">F#m7</b>
É algo assim
</div><div class="kvMV">            <b data-chord-name="G#m7" data-chord-index="47" data-chord-scope-id="inline-chord-47">G#m7</b>
É tudo pra mim
</div><div class="kvMV">              <b data-chord-name="F#m7" data-chord-index="48" data-chord-scope-id="inline-chord-48">F#m7</b>  <b data-chord-name="B7" data-chord-index="49" data-chord-scope-id="inline-chord-49">B7</b>
É como eu sonhava, baby

</div><div class="kvMV"><b data-chord-name="E" data-chord-index="50" data-chord-scope-id="inline-chord-50">E</b>           <b data-chord-name="A" data-chord-index="51" data-chord-scope-id="inline-chord-51">A</b>
  Sou feliz   agora
</div><div class="kvMV"><b data-chord-name="E" data-chord-index="52" data-chord-scope-id="inline-chord-52">E</b>             <b data-chord-name="A" data-chord-index="53" data-chord-scope-id="inline-chord-53">A</b>         <b data-chord-name="G#m7" data-chord-index="54" data-chord-scope-id="inline-chord-54">G#m7</b>
  Não, não vá   embora não
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="55" data-chord-scope-id="inline-chord-55">F#m7</b>                      <b data-chord-name="G#m7" data-chord-index="56" data-chord-scope-id="inline-chord-56">G#m7</b>  <b data-chord-name="F#m7" data-chord-index="57" data-chord-scope-id="inline-chord-57">F#m7</b>  <b data-chord-name="B7" data-chord-index="58" data-chord-scope-id="inline-chord-58">B7</b>
     Não, não, não, não, não

( Riff 2 )
</div><div class="kvMV">( <b data-chord-name="E7" data-chord-index="59" data-chord-scope-id="inline-chord-59">E7</b>  <b data-chord-name="A7" data-chord-index="60" data-chord-scope-id="inline-chord-60">A7</b> )

[Segunda Parte]

</div><div class="kvMV">               <b data-chord-name="E7" data-chord-index="61" data-chord-scope-id="inline-chord-61">E7</b>   <b data-chord-name="A7" data-chord-index="62" data-chord-scope-id="inline-chord-62">A7</b>
Não, não vá embora
</div><div class="kvMV">               <b data-chord-name="E7" data-chord-index="63" data-chord-scope-id="inline-chord-63">E7</b>   <b data-chord-name="A7" data-chord-index="64" data-chord-scope-id="inline-chord-64">A7</b>
Não, não vá embora
</div><div class="kvMV">               <b data-chord-name="E7" data-chord-index="65" data-chord-scope-id="inline-chord-65">E7</b>   <b data-chord-name="A7" data-chord-index="66" data-chord-scope-id="inline-chord-66">A7</b>
Não, não vá embora
</div><div class="kvMV">               <b data-chord-name="E7" data-chord-index="67" data-chord-scope-id="inline-chord-67">E7</b>
Não, não vá embora

</div><div class="kvMV">                  <b data-chord-name="A7" data-chord-index="68" data-chord-scope-id="inline-chord-68">A7</b>
Vou morrer de saudade
</div><div class="kvMV">                  <b data-chord-name="E7" data-chord-index="69" data-chord-scope-id="inline-chord-69">E7</b>
Vou morrer de saudade
</div><div class="kvMV">                  <b data-chord-name="A7" data-chord-index="70" data-chord-scope-id="inline-chord-70">A7</b>
Vou morrer de saudade

</div><div class="kvMV">           <b data-chord-name="E7" data-chord-index="71" data-chord-scope-id="inline-chord-71">E7</b>
Não, vá embora
</div><div class="kvMV">           <b data-chord-name="A7" data-chord-index="72" data-chord-scope-id="inline-chord-72">A7</b>
Não, vá embora
</div><div class="kvMV">             <b data-chord-name="E7" data-chord-index="73" data-chord-scope-id="inline-chord-73">E7</b>
Não vá, não vá
</div><div class="kvMV">                  <b data-chord-name="A7" data-chord-index="74" data-chord-scope-id="inline-chord-74">A7</b>
Vou morrer de saudade
</div><div class="kvMV">                  <b data-chord-name="E7" data-chord-index="75" data-chord-scope-id="inline-chord-75">E7</b>
Vou morrer de saudade
</div><div class="kvMV">          <b data-chord-name="A7" data-chord-index="76" data-chord-scope-id="inline-chord-76">A7</b>
Não vá embora
</div><div class="kvMV">             <b data-chord-name="E7" data-chord-index="77" data-chord-scope-id="inline-chord-77">E7</b>
Não vá, não vá
</div><div class="kvMV">                  <b data-chord-name="A7" data-chord-index="78" data-chord-scope-id="inline-chord-78">A7</b>
Vou morrer de saudade
</div><div class="kvMV">                  <b data-chord-name="E7" data-chord-index="79" data-chord-scope-id="inline-chord-79">E7</b>
Vou morrer de saudade
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function VocePage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/tim-maia/voce/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="tim-maia"
        songSlug="voce"
      />
      <FloatingMenu />
    </>
  );
}
