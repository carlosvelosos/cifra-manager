import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/seja-ex/

const cifra = `Henrique E Juliano - Seja Ex

<div class="kvMV">[Intro] <b data-chord-name="Db" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="Db">Db</b>  <b data-chord-name="Ab" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="Ab">Ab</b>  <b data-chord-name="Eb" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="Fm" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="Fm">Fm</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Intro]
Parte 1 de 2
                 <b data-chord-name="Db" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="Db">Db</b>                             <b data-chord-name="Ab" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="Ab">Ab</b> 
E|-------------------------------------------------------| 
B|-/4-4-4-4-6--6-6---------------------------------------| 
G|-/5-5-5-5-6--6-6---5/6-6-6-6-6-6-6-6-8--6h8p6-5--8-6-5-| 
D|-------------------------------------------------------| 
A|-------------------------------------------------------| 
E|-------------------------------------------------------| 
</span>
<span class="tab">Parte 2 de 2
                <b data-chord-name="Eb" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="Eb">Eb</b>          <b data-chord-name="Fm" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="Fm">Fm</b>
E|-------------------------------------------------------| 
B|-------------------------------------------------------| 
G|-5--5-5--5--5-3/5--3-3--1-3---3/5--5-5-----------------| 
D|----------------------------------------8--6-6---------| 
A|-------------------------------------------------------| 
E|-------------------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV">                         <b data-chord-name="Db" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="Db">Db</b>
Minha esperança é você sair
</div><div class="kvMV">                                     <b data-chord-name="Ab" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="Ab">Ab</b>
Beijar uma boca nos primeiros dez minutos

Que aí eu pego ódio da sua cara e

Se voltar, cê não bagunça
</div><div class="kvMV">             <b data-chord-name="Db" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="Db">Db</b>
Mais um cara inseguro

[Segunda Parte]

</div><div class="kvMV">                             <b data-chord-name="Db" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="Db">Db</b>
Porque se continuar nessa levada
</div><div class="kvMV">                             <b data-chord-name="Ab" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="Ab">Ab</b>
Cê vai ser o meu talvez pra sempre

Porque aqui a gente briga

Cê vai embora, mas lá fora cê respeita
</div><div class="kvMV">                       <b data-chord-name="Db" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="Db">Db</b>
Não beija e não beira gente


Cê tá freando a minha vida
</div><div class="kvMV">                 <b data-chord-name="Eb" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="Eb">Eb</b>
Porque você não sabe o que sente

[Refrão]

</div><div class="kvMV">                           <b data-chord-name="Db" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="Db">Db</b>
Cê foi embora pra ser ex, seja ex
</div><div class="kvMV">                          <b data-chord-name="Ab" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="Ab">Ab</b>
Cê foi embora pra sumir, some
</div><div class="kvMV">                                 <b data-chord-name="Eb" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="Eb">Eb</b>
O que cê tá fazendo com a minha vida

É putaria, me desculpa
</div><div class="kvMV">               <b data-chord-name="Fm" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="Fm">Fm</b>
Não tem outro nome

</div><div class="kvMV">                   <b data-chord-name="Eb" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="Eb">Eb</b>      <b data-chord-name="Db" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="Db">Db</b>
Cê foi embora pra ser ex, seja ex
</div><div class="kvMV">                            <b data-chord-name="Ab" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="Ab">Ab</b>
Cê foi embora, então desaparece
</div><div class="kvMV">                               <b data-chord-name="Eb" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="Eb">Eb</b>
Porque a gente já passou dos trinta

Cê não é mais uma menina
</div><div class="kvMV">                <b data-chord-name="Fm" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="Fm">Fm</b>
E eu não sou moleque

</div><div class="kvMV">                           <b data-chord-name="Db" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="Db">Db</b>
Cê foi embora pra ser ex, seja ex
</div><div class="kvMV">                          <b data-chord-name="Ab" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="Ab">Ab</b>
Cê foi embora pra sumir, some
</div><div class="kvMV">                                 <b data-chord-name="Eb" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="Eb">Eb</b>
O que cê tá fazendo com a minha vida

É putaria, me desculpa
</div><div class="kvMV">               <b data-chord-name="Fm" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Fm">Fm</b>
Não tem outro nome

</div><div class="kvMV">                   <b data-chord-name="Eb" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="Eb">Eb</b>      <b data-chord-name="Db" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="Db">Db</b>
Cê foi embora pra ser ex, seja ex
</div><div class="kvMV">                            <b data-chord-name="Ab" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="Ab">Ab</b>
Cê foi embora, então desaparece
</div><div class="kvMV">                               <b data-chord-name="Eb" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="Eb">Eb</b>
Porque a gente já passou dos trinta

Cê não é mais uma menina
</div><div class="kvMV">                <b data-chord-name="Fm" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="Fm">Fm</b>
E eu não sou moleque
</div><div class="kvMV">     <b data-chord-name="Db" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="Db">Db</b>
Cresce

</div><div class="kvMV">[Solo] <b data-chord-name="Db" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="Db">Db</b>  <b data-chord-name="Ab" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="Ab">Ab</b>  <b data-chord-name="Eb" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="Fm" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="Fm">Fm</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Solo]
Parte 1 de 2
   <b data-chord-name="Db" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="Db">Db</b>                            <b data-chord-name="Ab" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="Ab">Ab</b> 
E|-------------------------------------------------------| 
B|-------------------------------------------------------| 
G|----5/6-6-6-6-6-6-6-6-8--6h8p6-5--8-6-5----------------| 
D|-------------------------------------------------------| 
A|-------------------------------------------------------| 
E|-------------------------------------------------------| 
</span>
<span class="tab">Parte 2 de 2
                <b data-chord-name="Eb" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="Eb">Eb</b>          <b data-chord-name="Fm" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="Fm">Fm</b>
E|-------------------------------------------------------| 
B|-------------------------------------------------------| 
G|-5--5-5--5--5-3/5--3-3--1-3---3/5--5-5-----------------| 
D|----------------------------------------8--6-----------| 
A|---------------------------------------------8---------| 
E|-------------------------------------------------------| 
</span></div>
[Segunda Parte]

</div><div class="kvMV">                             <b data-chord-name="Db" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="Db">Db</b>
Porque se continuar nessa levada
</div><div class="kvMV">                             <b data-chord-name="Ab" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="Ab">Ab</b>
Cê vai ser o meu talvez pra sempre

Porque aqui a gente briga

Cê vai embora, mas lá fora cê respeita
</div><div class="kvMV">                       <b data-chord-name="Db" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="Db">Db</b>
Não beija e não beira gente


Cê tá freando a minha vida
</div><div class="kvMV">                 <b data-chord-name="Eb" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="Eb">Eb</b>
Porque você não sabe o que sente

[Refrão Final]

</div><div class="kvMV">                           <b data-chord-name="Db" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="Db">Db</b>
Cê foi embora pra ser ex, seja ex
</div><div class="kvMV">                          <b data-chord-name="Ab" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="Ab">Ab</b>
Cê foi embora pra sumir, some
</div><div class="kvMV">                                 <b data-chord-name="Eb" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="Eb">Eb</b>
O que cê tá fazendo com a minha vida

É putaria, me desculpa
</div><div class="kvMV">               <b data-chord-name="Fm" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="Fm">Fm</b>
Não tem outro nome

</div><div class="kvMV">                   <b data-chord-name="Eb" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="Eb">Eb</b>      <b data-chord-name="Db" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="Db">Db</b>
Cê foi embora pra ser ex, seja ex
</div><div class="kvMV">                            <b data-chord-name="Ab" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="Ab">Ab</b>
Cê foi embora, então desaparece
</div><div class="kvMV">                               <b data-chord-name="Eb" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="Eb">Eb</b>
Porque a gente já passou dos trinta

Cê não é mais uma menina
</div><div class="kvMV">                <b data-chord-name="Fm" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="Fm">Fm</b>
E eu não sou moleque

</div><div class="kvMV">                           <b data-chord-name="Db" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="Db">Db</b>
Cê foi embora pra ser ex, seja ex
</div><div class="kvMV">                          <b data-chord-name="Ab" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="Ab">Ab</b>
Cê foi embora pra sumir, some
</div><div class="kvMV">                                 <b data-chord-name="Eb" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="Eb">Eb</b>
O que cê tá fazendo com a minha vida

É putaria, me desculpa
</div><div class="kvMV">               <b data-chord-name="Fm" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="Fm">Fm</b>
Não tem outro nome

</div><div class="kvMV">                   <b data-chord-name="Eb" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="Eb">Eb</b>      <b data-chord-name="Db" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="Db">Db</b>
Cê foi embora pra ser ex, seja ex
</div><div class="kvMV">                            <b data-chord-name="Ab" data-chord-index="61" data-chord-scope-id="inline-chord-61" data-chord-original-text="Ab">Ab</b>
Cê foi embora, então desaparece
</div><div class="kvMV">                               <b data-chord-name="Eb" data-chord-index="62" data-chord-scope-id="inline-chord-62" data-chord-original-text="Eb">Eb</b>
Porque a gente já passou dos trinta

Cê não é mais uma menina
</div><div class="kvMV">                <b data-chord-name="Fm" data-chord-index="63" data-chord-scope-id="inline-chord-63" data-chord-original-text="Fm">Fm</b>
E eu não sou moleque

</div><div class="kvMV">     <b data-chord-name="Db" data-chord-index="64" data-chord-scope-id="inline-chord-64" data-chord-original-text="Db">Db</b>  <b data-chord-name="Ab" data-chord-index="65" data-chord-scope-id="inline-chord-65" data-chord-original-text="Ab">Ab</b>
Cresce
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function SejaExPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/seja-ex/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="seja-ex" />
      <FloatingMenu />
    </>
  );
}
