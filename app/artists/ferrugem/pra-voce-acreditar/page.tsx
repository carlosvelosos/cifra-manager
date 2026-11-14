import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/ferrugem/pra-voce-acreditar/

const cifra = `Ferrugem - Pra Voce Acreditar

<div class="kvMV">[Intro] <b data-chord-name="E9" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="E9">E9</b>  <b data-chord-name="E/G#" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="E/G#">E/G#</b>  <b data-chord-name="C#m7" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="C#m7">C#m7</b>  <b data-chord-name="B/D#" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="B/D#">B/D#</b>
</div><div class="kvMV">        <b data-chord-name="E9" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="E9">E9</b>  <b data-chord-name="E/G#" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="E/G#">E/G#</b>  <b data-chord-name="C#m7" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="C#m7">C#m7</b>  <b data-chord-name="B" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="B">B</b>

[Primeira Parte]

</div><div class="kvMV"> <b data-chord-name="A7M(9)" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="A7M(9)">A7M(9)</b>
Pensa que eu não reparei
</div><div class="kvMV">                     <b data-chord-name="E6(9)" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="E6(9)">E6(9)</b>
Que você passou em claro

A madrugada inteira
</div><div class="kvMV">  <b data-chord-name="D7M(9)" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="D7M(9)">D7M(9)</b>
Quase não te reconheço
</div><div class="kvMV">               <b data-chord-name="E6(9)" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="E6(9)">E6(9)</b>
Revirando do avesso

A minha carteira

</div><div class="kvMV">  <b data-chord-name="A7M" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="A7M">A7M</b>
Procurando em minhas coisas
</div><div class="kvMV">             <b data-chord-name="E6(9)" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="E6(9)">E6(9)</b>
Algo que alimente esse ciúme sem sentido
</div><div class="kvMV">  <b data-chord-name="D7M(9)" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="D7M(9)">D7M(9)</b>
E eu observando tudo
</div><div class="kvMV">                  <b data-chord-name="E6(9)" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="E6(9)">E6(9)</b>
E morrendo de vontade de dormir contigo

[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="A7M" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="A7M">A7M</b>
    O que tenho que provar
</div><div class="kvMV"><b data-chord-name="G#m7" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="G#m7">G#m7</b>                 <b data-chord-name="C#m7" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="C#m7">C#m7</b>
     Pra você acreditar
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="F#m7">F#m7</b>
     Nada aconteceu
</div><div class="kvMV"><b data-chord-name="C#m7(9)" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="C#m7(9)">C#m7(9)</b>                <b data-chord-name="D7M" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="D7M">D7M</b>
        Meu amor é teu
</div><div class="kvMV">                   <b data-chord-name="Bm7(11)" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="Bm7(11)">Bm7(11)</b>   <b data-chord-name="D/E" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="D/E">D/E</b>
Sem você acho que nem existiria eu

</div><div class="kvMV"><b data-chord-name="A7M(9)" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="A7M(9)">A7M(9)</b>
       Olha bem no meu olhar
</div><div class="kvMV"><b data-chord-name="G#m7" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="G#m7">G#m7</b>                   <b data-chord-name="C#m7" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="C#m7">C#m7</b>
     Você vai notar enfim
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="F#m7">F#m7</b>
     Que dentro de mim
</div><div class="kvMV"><b data-chord-name="C#m7(9)" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="C#m7(9)">C#m7(9)</b>               <b data-chord-name="D7M" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="D7M">D7M</b>
        O amor se fez
</div><div class="kvMV">                       <b data-chord-name="Bm7(11)" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="Bm7(11)">Bm7(11)</b>    <b data-chord-name="D/E" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="D/E">D/E</b>
Desde o dia em que te vi pela primeira vez

[Refrão]

</div><div class="kvMV"><b data-chord-name="A7M" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="A7M">A7M</b>                                      <b data-chord-name="B7(4/9)" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="B7(4/9)">B7(4/9)</b>
    O que eu não faria pra esse amor vencer
</div><div class="kvMV">                <b data-chord-name="B/A" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="B/A">B/A</b>             <b data-chord-name="G#m7(11)" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="G#m7(11)">G#m7(11)</b>
Que louco eu seria de perder você
</div><div class="kvMV">                                  <b data-chord-name="C#m7(9)" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="C#m7(9)">C#m7(9)</b>
Sem o teu carinho eu não sou ninguém
</div><div class="kvMV">                 <b data-chord-name="A/C#" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="A/C#">A/C#</b>         <b data-chord-name="E/B" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="E/B">E/B</b>     <b data-chord-name="A7M" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="A7M">A7M</b>
Você me faz tão bem, você me faz tão bem

</div><div class="kvMV">                                     <b data-chord-name="B7(4/9)" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="B7(4/9)">B7(4/9)</b>
O que eu não faria pra esse amor vencer
</div><div class="kvMV">                <b data-chord-name="B/A" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="B/A">B/A</b>             <b data-chord-name="G#m7(11)" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="G#m7(11)">G#m7(11)</b>
Que louco eu seria de perder você
</div><div class="kvMV">                                  <b data-chord-name="C#m7(9)" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="C#m7(9)">C#m7(9)</b>
Sem o teu carinho eu não sou ninguém
</div><div class="kvMV">                 <b data-chord-name="A/C#" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="A/C#">A/C#</b>         <b data-chord-name="E/B" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="E/B">E/B</b>     <b data-chord-name="A7M" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="A7M">A7M</b>
Você me faz tão bem, você me faz tão bem

</div><div class="kvMV">( <b data-chord-name="F#/A#" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="F#/A#">F#/A#</b>  <b data-chord-name="B7(4/9)" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="B7(4/9)">B7(4/9)</b>  <b data-chord-name="D/E" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="D/E">D/E</b>  <b data-chord-name="A/E" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="A/E">A/E</b> )

[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="A7M" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="A7M">A7M</b>
    O que tenho que provar
</div><div class="kvMV"><b data-chord-name="G#m7" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="G#m7">G#m7</b>                 <b data-chord-name="C#m7" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="C#m7">C#m7</b>
     Pra você acreditar
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="F#m7">F#m7</b>
     Nada aconteceu
</div><div class="kvMV"><b data-chord-name="C#m7(9)" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="C#m7(9)">C#m7(9)</b>                <b data-chord-name="D7M" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="D7M">D7M</b>
        Meu amor é teu
</div><div class="kvMV">                   <b data-chord-name="Bm7(11)" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="Bm7(11)">Bm7(11)</b>   <b data-chord-name="D/E" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="D/E">D/E</b>
Sem você acho que nem existiria eu

</div><div class="kvMV"><b data-chord-name="A7M" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="A7M">A7M</b>
    Olha bem no meu olhar
</div><div class="kvMV"><b data-chord-name="G#m7" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="G#m7">G#m7</b>                   <b data-chord-name="C#m7" data-chord-index="61" data-chord-scope-id="inline-chord-61" data-chord-original-text="C#m7">C#m7</b>
     Você vai notar enfim
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="62" data-chord-scope-id="inline-chord-62" data-chord-original-text="F#m7">F#m7</b>
     Que dentro de mim
</div><div class="kvMV"><b data-chord-name="C#m7(9)" data-chord-index="63" data-chord-scope-id="inline-chord-63" data-chord-original-text="C#m7(9)">C#m7(9)</b>               <b data-chord-name="D7M" data-chord-index="64" data-chord-scope-id="inline-chord-64" data-chord-original-text="D7M">D7M</b>
        O amor se fez
</div><div class="kvMV">                       <b data-chord-name="Bm7(11)" data-chord-index="65" data-chord-scope-id="inline-chord-65" data-chord-original-text="Bm7(11)">Bm7(11)</b>    <b data-chord-name="D/E" data-chord-index="66" data-chord-scope-id="inline-chord-66" data-chord-original-text="D/E">D/E</b>
Desde o dia em que te vi pela primeira vez

[Refrão]

</div><div class="kvMV"><b data-chord-name="A7M" data-chord-index="67" data-chord-scope-id="inline-chord-67" data-chord-original-text="A7M">A7M</b>                                      <b data-chord-name="B7(4/9)" data-chord-index="68" data-chord-scope-id="inline-chord-68" data-chord-original-text="B7(4/9)">B7(4/9)</b>
    O que eu não faria pra esse amor vencer
</div><div class="kvMV">                <b data-chord-name="B/A" data-chord-index="69" data-chord-scope-id="inline-chord-69" data-chord-original-text="B/A">B/A</b>             <b data-chord-name="G#m7(11)" data-chord-index="70" data-chord-scope-id="inline-chord-70" data-chord-original-text="G#m7(11)">G#m7(11)</b>
Que louco eu seria de perder você
</div><div class="kvMV">                                  <b data-chord-name="C#m7(9)" data-chord-index="71" data-chord-scope-id="inline-chord-71" data-chord-original-text="C#m7(9)">C#m7(9)</b>
Sem o teu carinho eu não sou ninguém
</div><div class="kvMV">                 <b data-chord-name="A/C#" data-chord-index="72" data-chord-scope-id="inline-chord-72" data-chord-original-text="A/C#">A/C#</b>         <b data-chord-name="E/B" data-chord-index="73" data-chord-scope-id="inline-chord-73" data-chord-original-text="E/B">E/B</b>     <b data-chord-name="A7M" data-chord-index="74" data-chord-scope-id="inline-chord-74" data-chord-original-text="A7M">A7M</b>
Você me faz tão bem, você me faz tão bem

</div><div class="kvMV">                                     <b data-chord-name="B7(4/9)" data-chord-index="75" data-chord-scope-id="inline-chord-75" data-chord-original-text="B7(4/9)">B7(4/9)</b>
O que eu não faria pra esse amor vencer
</div><div class="kvMV">                <b data-chord-name="B/A" data-chord-index="76" data-chord-scope-id="inline-chord-76" data-chord-original-text="B/A">B/A</b>             <b data-chord-name="G#m7(11)" data-chord-index="77" data-chord-scope-id="inline-chord-77" data-chord-original-text="G#m7(11)">G#m7(11)</b>
Que louco eu seria de perder você
</div><div class="kvMV">                                  <b data-chord-name="C#m7(9)" data-chord-index="78" data-chord-scope-id="inline-chord-78" data-chord-original-text="C#m7(9)">C#m7(9)</b>
Sem o teu carinho eu não sou ninguém
</div><div class="kvMV">                 <b data-chord-name="A/C#" data-chord-index="79" data-chord-scope-id="inline-chord-79" data-chord-original-text="A/C#">A/C#</b>         <b data-chord-name="E/B" data-chord-index="80" data-chord-scope-id="inline-chord-80" data-chord-original-text="E/B">E/B</b>     <b data-chord-name="A7M" data-chord-index="81" data-chord-scope-id="inline-chord-81" data-chord-original-text="A7M">A7M</b>
Você me faz tão bem, você me faz tão bem

</div><div class="kvMV">                                     <b data-chord-name="B7(4/9)" data-chord-index="82" data-chord-scope-id="inline-chord-82" data-chord-original-text="B7(4/9)">B7(4/9)</b>
O que eu não faria pra esse amor vencer
</div><div class="kvMV">                <b data-chord-name="B/A" data-chord-index="83" data-chord-scope-id="inline-chord-83" data-chord-original-text="B/A">B/A</b>             <b data-chord-name="G#m7(11)" data-chord-index="84" data-chord-scope-id="inline-chord-84" data-chord-original-text="G#m7(11)">G#m7(11)</b>
Que louco eu seria de perder você
</div><div class="kvMV">                                  <b data-chord-name="C#m7(9)" data-chord-index="85" data-chord-scope-id="inline-chord-85" data-chord-original-text="C#m7(9)">C#m7(9)</b>
Sem o teu carinho eu não sou ninguém
</div><div class="kvMV">                 <b data-chord-name="A/C#" data-chord-index="86" data-chord-scope-id="inline-chord-86" data-chord-original-text="A/C#">A/C#</b>         <b data-chord-name="E/B" data-chord-index="87" data-chord-scope-id="inline-chord-87" data-chord-original-text="E/B">E/B</b>     <b data-chord-name="A7M" data-chord-index="88" data-chord-scope-id="inline-chord-88" data-chord-original-text="A7M">A7M</b>
Você me faz tão bem, você me faz tão bem

</div><div class="kvMV">                                     <b data-chord-name="B7(4/9)" data-chord-index="89" data-chord-scope-id="inline-chord-89" data-chord-original-text="B7(4/9)">B7(4/9)</b>
O que eu não faria pra esse amor vencer
</div><div class="kvMV">                <b data-chord-name="B/A" data-chord-index="90" data-chord-scope-id="inline-chord-90" data-chord-original-text="B/A">B/A</b>             <b data-chord-name="G#m7(11)" data-chord-index="91" data-chord-scope-id="inline-chord-91" data-chord-original-text="G#m7(11)">G#m7(11)</b>
Que louco eu seria de perder você
</div><div class="kvMV">                                  <b data-chord-name="C#m7(9)" data-chord-index="92" data-chord-scope-id="inline-chord-92" data-chord-original-text="C#m7(9)">C#m7(9)</b>
Sem o teu carinho eu não sou ninguém
</div><div class="kvMV">                 <b data-chord-name="A/C#" data-chord-index="93" data-chord-scope-id="inline-chord-93" data-chord-original-text="A/C#">A/C#</b>         <b data-chord-name="E/B" data-chord-index="94" data-chord-scope-id="inline-chord-94" data-chord-original-text="E/B">E/B</b>     <b data-chord-name="A7M" data-chord-index="95" data-chord-scope-id="inline-chord-95" data-chord-original-text="A7M">A7M</b>
Você me faz tão bem, você me faz tão bem

</div><div class="kvMV">[Final] <b data-chord-name="E9" data-chord-index="96" data-chord-scope-id="inline-chord-96" data-chord-original-text="E9">E9</b>  <b data-chord-name="E/G#" data-chord-index="97" data-chord-scope-id="inline-chord-97" data-chord-original-text="E/G#">E/G#</b>  <b data-chord-name="C#m7" data-chord-index="98" data-chord-scope-id="inline-chord-98" data-chord-original-text="C#m7">C#m7</b>  <b data-chord-name="B/D#" data-chord-index="99" data-chord-scope-id="inline-chord-99" data-chord-original-text="B/D#">B/D#</b>  <b data-chord-name="E9" data-chord-index="100" data-chord-scope-id="inline-chord-100" data-chord-original-text="E9">E9</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function PraVoceAcreditarPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/ferrugem/pra-voce-acreditar/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="ferrugem" songSlug="pra-voce-acreditar" />
      <FloatingMenu />
    </>
  );
}
