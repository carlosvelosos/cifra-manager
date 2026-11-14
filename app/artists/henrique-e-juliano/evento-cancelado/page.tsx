import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/evento-cancelado/

const cifra = `Henrique E Juliano - Evento Cancelado

<div class="kvMV">[Intro] <b data-chord-name="Bm" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="Bm">Bm</b>  <b data-chord-name="A2" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="A2">A2</b>  <b data-chord-name="G9" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="G9">G9</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Solo Intro]
E|------------------------------------------| 
B|-------------2h3-2------------------------| 
G|----2-2h4~---------4-2h4-2----------------| 
D|-/4------------------------\\4-0-----------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">E|------------------------------------------| 
B|------------------------------------------| 
G|------------------------------------------| 
D|-----4-5-4h5p4----------------------------| 
A|-5-7-----------7~--------0-2--------------| 
E|----------------------/2------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="Bm" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="Bm">Bm</b>                 <b data-chord-name="A2" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="A2">A2</b>
   Se eu quietasse a boca
</div><div class="kvMV"><b data-chord-name="Em9" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="Em9">Em9</b>                <b data-chord-name="G9" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="G9">G9</b>
    Evitava esse choro
</div><div class="kvMV">       <b data-chord-name="A2" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="A2">A2</b>      <b data-chord-name="Bm" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="Bm">Bm</b>              <b data-chord-name="A2" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="A2">A2</b>
Esse cheiro de álcool na roupa
</div><div class="kvMV"><b data-chord-name="Em9" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="Em9">Em9</b>                <b data-chord-name="G9" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="G9">G9</b>
    E a fumaça na sala
</div><div class="kvMV">      <b data-chord-name="A2" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="A2">A2</b>        <b data-chord-name="Bm" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="Bm">Bm</b>
E um cinzeiro cheio
</div><div class="kvMV"><b data-chord-name="A2" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="A2">A2</b>              <b data-chord-name="G9" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="G9">G9</b>
   De arrependimento

[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="A2" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="A2">A2</b>
   Eu perdi minha chance
</div><div class="kvMV">                 <b data-chord-name="Em9" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="Em9">Em9</b>
Quando me entreguei

Pra outro alguém
</div><div class="kvMV"><b data-chord-name="A2" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="A2">A2</b>
   Se não for com você
</div><div class="kvMV">         <b data-chord-name="Em9" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="Em9">Em9</b>
Não vai ser com ninguém

[Refrão]

</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="Bm">Bm</b>
Dói saber
</div><div class="kvMV">  <b data-chord-name="A2" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="A2">A2</b>
Que os nossos filhos
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="G">G</b>
Nem vão nascer
</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="Bm">Bm</b>
Dói saber
</div><div class="kvMV">     <b data-chord-name="A2" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="A2">A2</b>
Que não vai ter festa
</div><div class="kvMV">        <b data-chord-name="G" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="G">G</b>
E nem briga pelo seu buquê

</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="Bm">Bm</b>
Dói saber
</div><div class="kvMV">  <b data-chord-name="A2" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="A2">A2</b>
Que os nossos filhos
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="G">G</b>
Nem vão nascer
</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="Bm">Bm</b>
Dói saber
</div><div class="kvMV">     <b data-chord-name="A2" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="A2">A2</b>
Que não vai ter festa
</div><div class="kvMV">        <b data-chord-name="G" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="G">G</b>
E nem briga pelo seu buquê

</div><div class="kvMV">             <b data-chord-name="Bm" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="Bm">Bm</b>                <b data-chord-name="A2" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="A2">A2</b>
Evento cancelado, vestido diferente
</div><div class="kvMV">            <b data-chord-name="Em9" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="Em9">Em9</b>                  <b data-chord-name="G" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="G">G</b>    <b data-chord-name="A2" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="A2">A2</b>
Curto e vermelho pra seguir em frente
</div><div class="kvMV">  <b data-chord-name="Bm" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="Bm">Bm</b>  <b data-chord-name="A2" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="A2">A2</b>          <b data-chord-name="G" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="G">G</b>
E eu, eu sigo solteiro pra sempre

</div><div class="kvMV">[Solo] <b data-chord-name="Bm" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="Bm">Bm</b>  <b data-chord-name="A2" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="A2">A2</b>  <b data-chord-name="G" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="G">G</b>
</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="Bm">Bm</b>  <b data-chord-name="A2" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="A2">A2</b>  <b data-chord-name="G" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="G">G</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Solo]
E|------------------------------------------| 
B|-------------2h3-2------------------------| 
G|----2-2h4~---------4-2h4-2----------------| 
D|-/4------------------------\\4-0-----------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">E|-------------------------------------12b14| 
B|-------------------------------10-12------| 
G|---7---9/11b12r11-9~--7---9/11------------| 
D|/9---9------------------9-----------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">E|-------7-9--------------------------------| 
B|-10b12-----10b12-b12~---------------------| 
G|------------------------------------------| 
D|------------------------------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">E|-10p9-------------------------12----------| 
B|------10-------------------10-------------| 
G|---------9\\7\\6b7r6---6-7/9----------------| 
D|-------------------7----------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="A2" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="A2">A2</b>
   Eu perdi minha chance
</div><div class="kvMV">                 <b data-chord-name="Em9" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="Em9">Em9</b>
Quando me entreguei

Pra outro alguém
</div><div class="kvMV"><b data-chord-name="A2" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="A2">A2</b>
   Se não for com você
</div><div class="kvMV">         <b data-chord-name="Em9" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="Em9">Em9</b>
Não vai ser com ninguém

[Refrão]

</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="Bm">Bm</b>
Dói saber
</div><div class="kvMV">  <b data-chord-name="A2" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="A2">A2</b>
Que os nossos filhos
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="G">G</b>
Nem vão nascer
</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="Bm">Bm</b>
Dói saber
</div><div class="kvMV">     <b data-chord-name="A2" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="A2">A2</b>
Que não vai ter festa
</div><div class="kvMV">        <b data-chord-name="G" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="G">G</b>
E nem briga pelo seu buquê

</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="Bm">Bm</b>
Dói saber
</div><div class="kvMV">  <b data-chord-name="A2" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="A2">A2</b>
Que os nossos filhos
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="G">G</b>
Nem vão nascer
</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="Bm">Bm</b>
Dói saber
</div><div class="kvMV">     <b data-chord-name="A2" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="A2">A2</b>
Que não vai ter festa
</div><div class="kvMV">        <b data-chord-name="G" data-chord-index="61" data-chord-scope-id="inline-chord-61" data-chord-original-text="G">G</b>
E nem briga pelo seu buquê

</div><div class="kvMV">             <b data-chord-name="Bm" data-chord-index="62" data-chord-scope-id="inline-chord-62" data-chord-original-text="Bm">Bm</b>                <b data-chord-name="A2" data-chord-index="63" data-chord-scope-id="inline-chord-63" data-chord-original-text="A2">A2</b>
Evento cancelado, vestido diferente
</div><div class="kvMV">            <b data-chord-name="Em9" data-chord-index="64" data-chord-scope-id="inline-chord-64" data-chord-original-text="Em9">Em9</b>                  <b data-chord-name="G" data-chord-index="65" data-chord-scope-id="inline-chord-65" data-chord-original-text="G">G</b>    <b data-chord-name="A2" data-chord-index="66" data-chord-scope-id="inline-chord-66" data-chord-original-text="A2">A2</b>
Curto e vermelho pra seguir em frente
</div><div class="kvMV">  <b data-chord-name="Bm" data-chord-index="67" data-chord-scope-id="inline-chord-67" data-chord-original-text="Bm">Bm</b>  <b data-chord-name="A2" data-chord-index="68" data-chord-scope-id="inline-chord-68" data-chord-original-text="A2">A2</b>          <b data-chord-name="G" data-chord-index="69" data-chord-scope-id="inline-chord-69" data-chord-original-text="G">G</b>               <b data-chord-name="Bm" data-chord-index="70" data-chord-scope-id="inline-chord-70" data-chord-original-text="Bm">Bm</b>
E eu, eu sigo solteiro pra sempre
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function EventoCanceladoPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/evento-cancelado/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="evento-cancelado" />
      <FloatingMenu />
    </>
  );
}
