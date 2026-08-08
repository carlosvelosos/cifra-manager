import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/sorriso-maroto/a-primeira-namorada/

const cifra = `Sorriso Maroto - A Primeira Namorada

<div class="kvMV">[Intro] <b data-chord-name="G9" data-chord-index="0" data-chord-scope-id="inline-chord-0">G9</b>  <b data-chord-name="Em" data-chord-index="1" data-chord-scope-id="inline-chord-1">Em</b>  <b data-chord-name="Bm7" data-chord-index="2" data-chord-scope-id="inline-chord-2">Bm7</b>
</div><div class="kvMV">        <b data-chord-name="C9" data-chord-index="3" data-chord-scope-id="inline-chord-3">C9</b>  <b data-chord-name="Am7" data-chord-index="4" data-chord-scope-id="inline-chord-4">Am7</b>  <b data-chord-name="C7M" data-chord-index="5" data-chord-scope-id="inline-chord-5">C7M</b>  <b data-chord-name="D7" data-chord-index="6" data-chord-scope-id="inline-chord-6">D7</b>

[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="G9" data-chord-index="7" data-chord-scope-id="inline-chord-7">G9</b>                <b data-chord-name="Em9" data-chord-index="8" data-chord-scope-id="inline-chord-8">Em9</b>            <b data-chord-name="Em7/D" data-chord-index="9" data-chord-scope-id="inline-chord-9">Em7/D</b>
Eu não sei se vale a pena, aceitar esse teu jeito
</div><div class="kvMV"> <b data-chord-name="C7M(9)" data-chord-index="10" data-chord-scope-id="inline-chord-10">C7M(9)</b>      <b data-chord-name="G/B" data-chord-index="11" data-chord-scope-id="inline-chord-11">G/B</b>
Todo mundo tem defeitos
</div><div class="kvMV">         <b data-chord-name="Cm7" data-chord-index="12" data-chord-scope-id="inline-chord-12">Cm7</b>           <b data-chord-name="D7/9" data-chord-index="13" data-chord-scope-id="inline-chord-13">D7/9</b>
Por favor não tô querendo te julgar
</div><div class="kvMV"> <b data-chord-name="G9" data-chord-index="14" data-chord-scope-id="inline-chord-14">G9</b>            <b data-chord-name="Em9" data-chord-index="15" data-chord-scope-id="inline-chord-15">Em9</b>             <b data-chord-name="Em7/D" data-chord-index="16" data-chord-scope-id="inline-chord-16">Em7/D</b>
Somos muito diferentes e por mais que a gente tente
</div><div class="kvMV"><b data-chord-name="C7M(9)" data-chord-index="17" data-chord-scope-id="inline-chord-17">C7M(9)</b>        <b data-chord-name="G/B" data-chord-index="18" data-chord-scope-id="inline-chord-18">G/B</b>        <b data-chord-name="Cm7" data-chord-index="19" data-chord-scope-id="inline-chord-19">Cm7</b>               <b data-chord-name="Dsus4" data-chord-index="20" data-chord-scope-id="inline-chord-20">Dsus4</b>
A cabeça dá um nó, e vai ficar pior se a gente não parar

[Segunda Parte]

</div><div class="kvMV">    <b data-chord-name="Bm7" data-chord-index="21" data-chord-scope-id="inline-chord-21">Bm7</b>       <b data-chord-name="Em7" data-chord-index="22" data-chord-scope-id="inline-chord-22">Em7</b>             <b data-chord-name="C9" data-chord-index="23" data-chord-scope-id="inline-chord-23">C9</b>
Vai doer, mas não tem jeito fácil de terminar
</div><div class="kvMV">  <b data-chord-name="Bm7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Bm7</b>        <b data-chord-name="Em7" data-chord-index="25" data-chord-scope-id="inline-chord-25">Em7</b>           <b data-chord-name="C9" data-chord-index="26" data-chord-scope-id="inline-chord-26">C9</b>    <b data-chord-name="C9" data-chord-index="27" data-chord-scope-id="inline-chord-27">C9</b>   <b data-chord-name="Cm7" data-chord-index="28" data-chord-scope-id="inline-chord-28">Cm7</b>
Vou sofrer, mas te amo e não quero te machucar

[Pré-Refrão]

</div><div class="kvMV"> <b data-chord-name="F7" data-chord-index="29" data-chord-scope-id="inline-chord-29">F7</b>    <b data-chord-name="Bb7M" data-chord-index="30" data-chord-scope-id="inline-chord-30">Bb7M</b>
Não fique assim
</div><div class="kvMV">  <b data-chord-name="Gm" data-chord-index="31" data-chord-scope-id="inline-chord-31">Gm</b>           <b data-chord-name="Eb7M" data-chord-index="32" data-chord-scope-id="inline-chord-32">Eb7M</b>       <b data-chord-name="Cm7" data-chord-index="33" data-chord-scope-id="inline-chord-33">Cm7</b>
Eu também to tentando ser forte e não chorar
</div><div class="kvMV"><b data-chord-name="F7" data-chord-index="34" data-chord-scope-id="inline-chord-34">F7</b>     <b data-chord-name="Bb7M" data-chord-index="35" data-chord-scope-id="inline-chord-35">Bb7M</b>
Olha pra mim
</div><div class="kvMV">   <b data-chord-name="Gm" data-chord-index="36" data-chord-scope-id="inline-chord-36">Gm</b>                <b data-chord-name="Am" data-chord-index="37" data-chord-scope-id="inline-chord-37">Am</b>   <b data-chord-name="Bm7" data-chord-index="38" data-chord-scope-id="inline-chord-38">Bm7</b>   <b data-chord-name="C7M" data-chord-index="39" data-chord-scope-id="inline-chord-39">C7M</b>  <b data-chord-name="Dsus4" data-chord-index="40" data-chord-scope-id="inline-chord-40">Dsus4</b>
Vai ficar tudo bem quando a dor passar

[Refrão]

</div><div class="kvMV">         <b data-chord-name="G9" data-chord-index="41" data-chord-scope-id="inline-chord-41">G9</b>          <b data-chord-name="G9(4)" data-chord-index="42" data-chord-scope-id="inline-chord-42">G9(4)</b>  <b data-chord-name="G9" data-chord-index="43" data-chord-scope-id="inline-chord-43">G9</b>
Vai ser sempre a primeira namorada
</div><div class="kvMV">   <b data-chord-name="Em" data-chord-index="44" data-chord-scope-id="inline-chord-44">Em</b>                  <b data-chord-name="Em7/D" data-chord-index="45" data-chord-scope-id="inline-chord-45">Em7/D</b>
Esse amor não vai sair de mim por nada
</div><div class="kvMV">    <b data-chord-name="C7M" data-chord-index="46" data-chord-scope-id="inline-chord-46">C7M</b>            <b data-chord-name="G/B" data-chord-index="47" data-chord-scope-id="inline-chord-47">G/B</b>
E nem pense em se afastar de mim
</div><div class="kvMV">         <b data-chord-name="Cm7" data-chord-index="48" data-chord-scope-id="inline-chord-48">Cm7</b>               <b data-chord-name="Dsus4" data-chord-index="49" data-chord-scope-id="inline-chord-49">Dsus4</b>
Vai ser muito ruim se eu não puder te ver
</div><div class="kvMV">      <b data-chord-name="G9" data-chord-index="50" data-chord-scope-id="inline-chord-50">G9</b>              <b data-chord-name="G9(4)" data-chord-index="51" data-chord-scope-id="inline-chord-51">G9(4)</b> <b data-chord-name="G9" data-chord-index="52" data-chord-scope-id="inline-chord-52">G9</b>
É normal que agente tenha se enganado
</div><div class="kvMV">     <b data-chord-name="Em" data-chord-index="53" data-chord-scope-id="inline-chord-53">Em</b>                 <b data-chord-name="Em7/D" data-chord-index="54" data-chord-scope-id="inline-chord-54">Em7/D</b>
Nossa história aconteceu no tempo errado
</div><div class="kvMV">  <b data-chord-name="C7M" data-chord-index="55" data-chord-scope-id="inline-chord-55">C7M</b>            <b data-chord-name="G/B" data-chord-index="56" data-chord-scope-id="inline-chord-56">G/B</b>
Eu não sou bom em me despedir
</div><div class="kvMV">           <b data-chord-name="Cm7" data-chord-index="57" data-chord-scope-id="inline-chord-57">Cm7</b>             <b data-chord-name="Dsus4" data-chord-index="58" data-chord-scope-id="inline-chord-58">Dsus4</b>
Vai ser melhor eu ir pra não me arrepender
</div><div class="kvMV">      <b data-chord-name="C" data-chord-index="59" data-chord-scope-id="inline-chord-59">C</b>  <b data-chord-name="G" data-chord-index="60" data-chord-scope-id="inline-chord-60">G</b>  <b data-chord-name="Bb" data-chord-index="61" data-chord-scope-id="inline-chord-61">Bb</b>  <b data-chord-name="C" data-chord-index="62" data-chord-scope-id="inline-chord-62">C</b>  <b data-chord-name="A" data-chord-index="63" data-chord-scope-id="inline-chord-63">A</b>
Tente entender
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function APrimeiraNamoradaPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/sorriso-maroto/a-primeira-namorada/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="sorriso-maroto"
        songSlug="a-primeira-namorada"
      />
      <FloatingMenu />
    </>
  );
}
