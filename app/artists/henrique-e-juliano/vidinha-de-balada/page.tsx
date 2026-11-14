import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/vidinha-de-balada/

const cifra = `Henrique E Juliano - Vidinha De Balada

<div class="kvMV">[Primeira Parte]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Primeira Parte]
Parte 1 de 2 
   <b data-chord-name="D9" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="D9">D9</b>
E|---------0----------------0---------------|      
B|-----3-------3--------3-------3-----------|      
G|---2---2---2---2----2---2---2---2---------|      
D|-0----------------0-----------------------| (2x) 
A|------------------------------------------|      
E|------------------------------------------|      
</span>
<span class="tab">Parte 2 de 2
   <b data-chord-name="Em7(9)" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="Em7(9)">Em7(9)</b>           <b data-chord-name="G" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="G">G</b>
E|------------------------------------------| 
B|---------3--------3-----------------------| 
G|-----0------------0-----------------------| 
D|---4---4---4------0-----------------------| 
A|------------------2-----------------------| 
E|-0------------0-2-3--12\\0-----------------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="D9" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="D9">D9</b>
   Oi, tudo bem

Que bom te ver
</div><div class="kvMV">           <b data-chord-name="Em7(9)" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="Em7(9)">Em7(9)</b>
A gente ficou, coração gostou
</div><div class="kvMV">                  <b data-chord-name="G" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="G">G</b>
Não deu pra esquecer

</div><div class="kvMV">              <b data-chord-name="D9" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="D9">D9</b>
Desculpa a visita

Eu só vim te falar
</div><div class="kvMV">               <b data-chord-name="Em7(9)" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="Em7(9)">Em7(9)</b>
Tô a fim de você
</div><div class="kvMV">                                  <b data-chord-name="G" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="G">G</b>
E se não tiver, cê vai ter que ficar

[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="Em">Em</b>         <b data-chord-name="G" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="G">G</b>
Eu vim acabar com essa
</div><div class="kvMV"> <b data-chord-name="D9" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="D9">D9</b>               <b data-chord-name="A2" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="A2">A2</b>
Sua vidinha de balada
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="Em">Em</b>           <b data-chord-name="G" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="G">G</b>
E dar outro gosto pra essa
</div><div class="kvMV"> <b data-chord-name="D9" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="D9">D9</b>             <b data-chord-name="A2" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="A2">A2</b>
Sua boca de ressaca

[Refrão]

</div><div class="kvMV">                     <b data-chord-name="D9" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="D9">D9</b>
Vai namorar comigo, sim
</div><div class="kvMV">         <b data-chord-name="A2" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="A2">A2</b>                      <b data-chord-name="Em" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="Em">Em</b>
Vai por mim, igual nós dois não tem
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="G">G</b>                    <b data-chord-name="D9" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="D9">D9</b>
Se reclamar, cê vai casar também
</div><div class="kvMV">                     <b data-chord-name="A2" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="A2">A2</b>
Com comunhão de bens
</div><div class="kvMV">                  <b data-chord-name="Em" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="Em">Em</b>
Seu coração é meu
</div><div class="kvMV">                     <b data-chord-name="G" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="G">G</b>
E o meu é seu também

</div><div class="kvMV">                     <b data-chord-name="D9" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="D9">D9</b>
Vai namorar comigo, sim
</div><div class="kvMV">         <b data-chord-name="A2" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="A2">A2</b>                      <b data-chord-name="Em" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Em">Em</b>
Vai por mim, igual nós dois não tem
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="G">G</b>                    <b data-chord-name="D9" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="D9">D9</b>
Se reclamar, cê vai casar também
</div><div class="kvMV">                     <b data-chord-name="A2" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="A2">A2</b>
Com comunhão de bens
</div><div class="kvMV">                  <b data-chord-name="Em" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="Em">Em</b>
Seu coração é meu
</div><div class="kvMV">                     <b data-chord-name="G" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="G">G</b>
E o meu é seu também
</div><div class="kvMV">                     <b data-chord-name="D9" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="D9">D9</b>  <b data-chord-name="A2" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="A2">A2</b>  <b data-chord-name="Em" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="Em">Em</b>  <b data-chord-name="G" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="G">G</b>
Vai namorar comigo, sim

</div><div class="kvMV">( <b data-chord-name="D9" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="D9">D9</b>  <b data-chord-name="A2" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="A2">A2</b>  <b data-chord-name="Em" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="Em">Em</b>  <b data-chord-name="G" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="G">G</b> )

[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="Em">Em</b>         <b data-chord-name="G" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="G">G</b>
Eu vim acabar com essa
</div><div class="kvMV"> <b data-chord-name="D9" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="D9">D9</b>               <b data-chord-name="A2" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="A2">A2</b>
Sua vidinha de balada
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="Em">Em</b>           <b data-chord-name="G" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="G">G</b>
E dar outro gosto pra essa
</div><div class="kvMV"> <b data-chord-name="D9" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="D9">D9</b>             <b data-chord-name="A2" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="A2">A2</b>
Sua boca de ressaca

[Refrão]

</div><div class="kvMV">                     <b data-chord-name="D9" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="D9">D9</b>
Vai namorar comigo, sim
</div><div class="kvMV">         <b data-chord-name="A2" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="A2">A2</b>                      <b data-chord-name="Em" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="Em">Em</b>
Vai por mim, igual nós dois não tem
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="G">G</b>                    <b data-chord-name="D9" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="D9">D9</b>
Se reclamar, cê vai casar também
</div><div class="kvMV">                     <b data-chord-name="A2" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="A2">A2</b>
Com comunhão de bens
</div><div class="kvMV">                  <b data-chord-name="Em" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="Em">Em</b>
Seu coração é meu
</div><div class="kvMV">                     <b data-chord-name="G" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="G">G</b>
E o meu é seu também

</div><div class="kvMV">                     <b data-chord-name="D9" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="D9">D9</b>
Vai namorar comigo, sim
</div><div class="kvMV">         <b data-chord-name="A2" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="A2">A2</b>                      <b data-chord-name="Em" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="Em">Em</b>
Vai por mim, igual nós dois não tem
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="G">G</b>                    <b data-chord-name="D9" data-chord-index="61" data-chord-scope-id="inline-chord-61" data-chord-original-text="D9">D9</b>
Se reclamar, cê vai casar também
</div><div class="kvMV">                     <b data-chord-name="A2" data-chord-index="62" data-chord-scope-id="inline-chord-62" data-chord-original-text="A2">A2</b>
Com comunhão de bens
</div><div class="kvMV">                  <b data-chord-name="Em" data-chord-index="63" data-chord-scope-id="inline-chord-63" data-chord-original-text="Em">Em</b>
Seu coração é meu
</div><div class="kvMV">                     <b data-chord-name="G" data-chord-index="64" data-chord-scope-id="inline-chord-64" data-chord-original-text="G">G</b>
E o meu é seu também
</div><div class="kvMV">                     <b data-chord-name="D9" data-chord-index="65" data-chord-scope-id="inline-chord-65" data-chord-original-text="D9">D9</b>  <b data-chord-name="A2" data-chord-index="66" data-chord-scope-id="inline-chord-66" data-chord-original-text="A2">A2</b>  <b data-chord-name="Em" data-chord-index="67" data-chord-scope-id="inline-chord-67" data-chord-original-text="Em">Em</b>  <b data-chord-name="G" data-chord-index="68" data-chord-scope-id="inline-chord-68" data-chord-original-text="G">G</b>
Vai namorar comigo, sim

</div><div class="kvMV">                     <b data-chord-name="D9" data-chord-index="69" data-chord-scope-id="inline-chord-69" data-chord-original-text="D9">D9</b>
Vai namorar comigo, sim
</div><div class="kvMV">         <b data-chord-name="A2" data-chord-index="70" data-chord-scope-id="inline-chord-70" data-chord-original-text="A2">A2</b>                      <b data-chord-name="Em" data-chord-index="71" data-chord-scope-id="inline-chord-71" data-chord-original-text="Em">Em</b>
Vai por mim, igual nós dois não tem
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="72" data-chord-scope-id="inline-chord-72" data-chord-original-text="G">G</b>                    <b data-chord-name="D9" data-chord-index="73" data-chord-scope-id="inline-chord-73" data-chord-original-text="D9">D9</b>
Se reclamar, cê vai casar também
</div><div class="kvMV">                     <b data-chord-name="A2" data-chord-index="74" data-chord-scope-id="inline-chord-74" data-chord-original-text="A2">A2</b>
Com comunhão de bens
</div><div class="kvMV">                  <b data-chord-name="Em" data-chord-index="75" data-chord-scope-id="inline-chord-75" data-chord-original-text="Em">Em</b>
Seu coração é meu
</div><div class="kvMV">                     <b data-chord-name="G" data-chord-index="76" data-chord-scope-id="inline-chord-76" data-chord-original-text="G">G</b>
E o meu é seu também

</div><div class="kvMV">                     <b data-chord-name="D9" data-chord-index="77" data-chord-scope-id="inline-chord-77" data-chord-original-text="D9">D9</b>
Vai namorar comigo, sim
</div><div class="kvMV">         <b data-chord-name="A2" data-chord-index="78" data-chord-scope-id="inline-chord-78" data-chord-original-text="A2">A2</b>                      <b data-chord-name="Em" data-chord-index="79" data-chord-scope-id="inline-chord-79" data-chord-original-text="Em">Em</b>
Vai por mim, igual nós dois não tem
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="80" data-chord-scope-id="inline-chord-80" data-chord-original-text="G">G</b>                    <b data-chord-name="D9" data-chord-index="81" data-chord-scope-id="inline-chord-81" data-chord-original-text="D9">D9</b>
Se reclamar, cê vai casar também
</div><div class="kvMV">                     <b data-chord-name="A2" data-chord-index="82" data-chord-scope-id="inline-chord-82" data-chord-original-text="A2">A2</b>
Com comunhão de bens
</div><div class="kvMV">                  <b data-chord-name="Em" data-chord-index="83" data-chord-scope-id="inline-chord-83" data-chord-original-text="Em">Em</b>
Seu coração é meu
</div><div class="kvMV">                     <b data-chord-name="G" data-chord-index="84" data-chord-scope-id="inline-chord-84" data-chord-original-text="G">G</b>
E o meu é seu também


Vai namorar comigo, sim

</div><div class="kvMV">[Final] <b data-chord-name="D9" data-chord-index="85" data-chord-scope-id="inline-chord-85" data-chord-original-text="D9">D9</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Final]
   <b data-chord-name="D9" data-chord-index="86" data-chord-scope-id="inline-chord-86" data-chord-original-text="D9">D9</b>
E|---------0----------------0---------------| 
B|-----3-------3--------3-------3-----------| 
G|---2---2---2---2----2---2---2---2---------| 
D|-0----------------0---------------0-------| 
A|------------------------------------------| 
</span></div>E|------------------------------------------|
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function VidinhaDeBaladaPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/vidinha-de-balada/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="vidinha-de-balada" />
      <FloatingMenu />
    </>
  );
}
