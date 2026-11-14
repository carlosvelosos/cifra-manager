import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/a-maior-saudade/

const cifra = `Henrique E Juliano - A Maior Saudade

<div class="kvMV">[Intro] <b data-chord-name="Dm" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="F" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="F">F</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Intro]
   <b data-chord-name="Dm" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="Dm">Dm</b>                <b data-chord-name="F" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="F">F</b>
E|---------0------------0-------------------| 
B|---1--3-----1------3-----1----------------| 
G|-2----2--------2---2----------------------| 
D|------0------------3----------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="F" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="F">F</b>
  Tem amores da vida
</div><div class="kvMV">                 <b data-chord-name="C" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="C">C</b>
Que não são pra vida
</div><div class="kvMV"> <b data-chord-name="Em" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="Em">Em</b>
Nesse caso eu e você
</div><div class="kvMV">               <b data-chord-name="Am" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="Am">Am</b>
Somos a prova viva
</div><div class="kvMV"> <b data-chord-name="F" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="F">F</b>
Tem começo que o fim
</div><div class="kvMV">                <b data-chord-name="C" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="C">C</b>
Nem passa na cabeça
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="Em">Em</b>
   Até que um belo dia
</div><div class="kvMV">           <b data-chord-name="Am" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="Am">Am</b>
Esse dia chega

[Pré-Refrão]

</div><div class="kvMV">                     <b data-chord-name="F" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="F">F</b>
Chega chamando pelo nome

Quem chamou de amor
</div><div class="kvMV">                      <b data-chord-name="G" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="G">G</b>
E a boca que falou te amo

Fala que acabou
</div><div class="kvMV">               <b data-chord-name="Em" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="Em">Em</b>
E o nosso pra sempre
</div><div class="kvMV">                 <b data-chord-name="Am" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="Am">Am</b>
Infelizmente não    vingou

[Refrão]

</div><div class="kvMV">    <b data-chord-name="Dm" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="Dm">Dm</b>
Apesar de não te comover
</div><div class="kvMV">                <b data-chord-name="F" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="F">F</b>
Com o meu sofrimento
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="C">C</b>
Mesmo que sair da sua vida
</div><div class="kvMV">              <b data-chord-name="G" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="G">G</b>
Seja um livramento
</div><div class="kvMV">    <b data-chord-name="Dm" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="Dm">Dm</b>
Apesar de não valer o álcool
</div><div class="kvMV">             <b data-chord-name="F" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="F">F</b>
Que eu tô bebendo
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="C">C</b>
Mesmo que você ligue o foda-se
</div><div class="kvMV">          <b data-chord-name="G" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="G">G</b>
Cê segue sendo

</div><div class="kvMV">     <b data-chord-name="Dm" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="Dm">Dm</b>
A maior saudade
</div><div class="kvMV"> <b data-chord-name="F" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="F">F</b>           <b data-chord-name="C" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="C">C</b>
De todos os tempos
</div><div class="kvMV">     <b data-chord-name="Dm" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Dm">Dm</b>
A maior saudade
</div><div class="kvMV"> <b data-chord-name="F" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="F">F</b>           <b data-chord-name="C" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="C">C</b>
De todos os tempos

</div><div class="kvMV">[Solo] <b data-chord-name="Dm" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="F" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="F">F</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Solo]
E|-----------------------------------------------------| 
B|--------------------------------8b10~----------------| 
G|---5--7--7/9---5-----7--7/9--5-----------------------| 
D|-7----------------7----------------------------------| 
A|-----------------------------------------------------| 
E|-----------------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="F" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="F">F</b>
  Tem amores da vida
</div><div class="kvMV">                 <b data-chord-name="C" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="C">C</b>
Que não são pra vida
</div><div class="kvMV"> <b data-chord-name="Em" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="Em">Em</b>
Nesse caso eu e você
</div><div class="kvMV">               <b data-chord-name="Am" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="Am">Am</b>
Somos a prova viva
</div><div class="kvMV"> <b data-chord-name="F" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="F">F</b>
Tem começo que o fim
</div><div class="kvMV">                <b data-chord-name="C" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="C">C</b>
Nem passa na cabeça
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="Em">Em</b>
   Até que um belo dia
</div><div class="kvMV">           <b data-chord-name="Am" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="Am">Am</b>
Esse dia chega

[Pré-Refrão]

</div><div class="kvMV">                     <b data-chord-name="F" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="F">F</b>
Chega chamando pelo nome

Quem chamou de amor
</div><div class="kvMV">                      <b data-chord-name="G" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="G">G</b>
E a boca que falou te amo

Fala que acabou
</div><div class="kvMV">               <b data-chord-name="Em" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="Em">Em</b>
E o nosso pra sempre
</div><div class="kvMV">                 <b data-chord-name="Am" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="Am">Am</b>
Infelizmente não    vingou

[Refrão]

</div><div class="kvMV">    <b data-chord-name="Dm" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="Dm">Dm</b>
Apesar de não te comover
</div><div class="kvMV">                <b data-chord-name="F" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="F">F</b>
Com o meu sofrimento
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="C">C</b>
Mesmo que sair da sua vida
</div><div class="kvMV">              <b data-chord-name="G" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="G">G</b>
Seja um livramento
</div><div class="kvMV">    <b data-chord-name="Dm" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="Dm">Dm</b>
Apesar de não valer o álcool
</div><div class="kvMV">             <b data-chord-name="F" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="F">F</b>
Que eu tô bebendo
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="C">C</b>
Mesmo que você ligue o foda-se
</div><div class="kvMV">          <b data-chord-name="G" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="G">G</b>
Cê segue sendo

</div><div class="kvMV">     <b data-chord-name="Dm" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="Dm">Dm</b>
A maior saudade
</div><div class="kvMV"> <b data-chord-name="F" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="F">F</b>           <b data-chord-name="C" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="C">C</b>
De todos os tempos
</div><div class="kvMV">     <b data-chord-name="Dm" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="Dm">Dm</b>
A maior saudade
</div><div class="kvMV"> <b data-chord-name="F" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="F">F</b>           <b data-chord-name="C" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="C">C</b>
De todos os tempos
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function AMaiorSaudadePage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/a-maior-saudade/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="a-maior-saudade" />
      <FloatingMenu />
    </>
  );
}
