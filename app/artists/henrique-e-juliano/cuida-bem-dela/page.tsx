import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/cuida-bem-dela/

const cifra = `Henrique E Juliano - Cuida Bem Dela

<div class="kvMV">[Intro] <b data-chord-name="Am" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="Am">Am</b>  <b data-chord-name="C9" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="C9">C9</b>  <b data-chord-name="G" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="G">G</b>  <b data-chord-name="D9" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="D9">D9</b>

[Primeira Parte]

</div><div class="kvMV"> <b data-chord-name="Am" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="Am">Am</b>
Sabe aquela menina sentada ali
</div><div class="kvMV"> <b data-chord-name="C9" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="C9">C9</b>                            <b data-chord-name="G" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="G">G</b>
Com olhar desconfiado, tão inocente
</div><div class="kvMV">            <b data-chord-name="D9" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="D9">D9</b>
Eu já fui doente naquela mulher

</div><div class="kvMV"><b data-chord-name="Am" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="Am">Am</b>
   Eu sei que agora

Ela deve tá olhando de lá
</div><div class="kvMV"><b data-chord-name="C9" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="C9">C9</b>
   Tão sem graça
</div><div class="kvMV">                         <b data-chord-name="G" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="G">G</b>
Vendo o presente e o passado

Conversando de um assunto
</div><div class="kvMV">        <b data-chord-name="D9" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="D9">D9</b>
Ela já sabe qual é

[Pré-refrão]

</div><div class="kvMV">     <b data-chord-name="Am" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="Am">Am</b>
Esse é meu único aviso
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="F">F</b>
Se ela quis ficar contigo
</div><div class="kvMV"> <b data-chord-name="C9" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="C9">C9</b>
Faça ela feliz
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="G">G</b>
Faça ela feliz

[Refrão]

</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="Am">Am</b>
Cuida bem dela

Você não vai conhecer
</div><div class="kvMV">                  <b data-chord-name="C9" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="C9">C9</b>
Alguém melhor que ela
</div><div class="kvMV">             <b data-chord-name="G" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="G">G</b>
Promete pra mim

O que você jurar pra ela
</div><div class="kvMV">              <b data-chord-name="D9" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="D9">D9</b>
Você vai cumprir

</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="Am">Am</b>
Cuida bem dela
</div><div class="kvMV">                                <b data-chord-name="C9" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="C9">C9</b>
Ela gosta que repare no cabelo dela
</div><div class="kvMV">             <b data-chord-name="G" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="G">G</b>
Foi por um triz

Mas fui incapaz de ser
</div><div class="kvMV">                  <b data-chord-name="D9" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="D9">D9</b>
O que ela sempre quis

Faça ela feliz

</div><div class="kvMV">( <b data-chord-name="Am" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="Am">Am</b>  <b data-chord-name="C9" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="C9">C9</b>  <b data-chord-name="G" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="G">G</b>  <b data-chord-name="D9" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="D9">D9</b> )

[Primeira Parte]

</div><div class="kvMV"> <b data-chord-name="Am" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="Am">Am</b>
Sabe aquela menina sentada ali
</div><div class="kvMV"> <b data-chord-name="C9" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="C9">C9</b>                               <b data-chord-name="G" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="G">G</b>
Com um olhar desconfiado, tão inocente
</div><div class="kvMV">            <b data-chord-name="D9" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="D9">D9</b>
Eu já fui doente naquela mulher

</div><div class="kvMV"><b data-chord-name="Am" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="Am">Am</b>
   Eu sei que agora

Ela deve tá olhando de lá
</div><div class="kvMV"><b data-chord-name="C9" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="C9">C9</b>
   Tão sem graça
</div><div class="kvMV">                         <b data-chord-name="G" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="G">G</b>
Vendo o presente e o passado

Conversando de um assunto
</div><div class="kvMV">        <b data-chord-name="D9" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="D9">D9</b>
Ela já sabe qual é

[Pré-refrão]

</div><div class="kvMV">     <b data-chord-name="Am" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="Am">Am</b>
Esse é meu único aviso
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="F">F</b>
Se ela quis ficar contigo
</div><div class="kvMV"> <b data-chord-name="C9" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="C9">C9</b>
Faça ela feliz
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="G">G</b>
Faça ela feliz

[Refrão]

</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="Am">Am</b>
Cuida bem dela

Você não vai conhecer
</div><div class="kvMV">                  <b data-chord-name="C9" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="C9">C9</b>
Alguém melhor que ela
</div><div class="kvMV">             <b data-chord-name="G" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="G">G</b>
Promete pra mim

O que você jurar pra ela
</div><div class="kvMV">              <b data-chord-name="D9" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="D9">D9</b>
Você vai cumprir

</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="Am">Am</b>
Cuida bem dela
</div><div class="kvMV">                                <b data-chord-name="C9" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="C9">C9</b>
Ela gosta que repare no cabelo dela
</div><div class="kvMV">             <b data-chord-name="G" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="G">G</b>
Foi por um triz

Mas fui incapaz de ser
</div><div class="kvMV">                  <b data-chord-name="D9" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="D9">D9</b>
O que ela sempre quis

</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="Am">Am</b>
Cuida bem dela

Você não vai conhecer
</div><div class="kvMV">                  <b data-chord-name="C9" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="C9">C9</b>
Alguém melhor que ela
</div><div class="kvMV">             <b data-chord-name="G" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="G">G</b>
Promete pra mim

O que você jurar pra ela
</div><div class="kvMV">              <b data-chord-name="D9" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="D9">D9</b>
Você vai cumprir

</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="Am">Am</b>
Cuida bem dela
</div><div class="kvMV">                                <b data-chord-name="C9" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="C9">C9</b>
Ela gosta que repare no cabelo dela
</div><div class="kvMV">             <b data-chord-name="G" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="G">G</b>
Foi por um triz

Mas fui incapaz de ser
</div><div class="kvMV">                  <b data-chord-name="D9" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="D9">D9</b>
O que ela sempre quis
</div><div class="kvMV">            <b data-chord-name="Am" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="Am">Am</b>  <b data-chord-name="C9" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="C9">C9</b>  <b data-chord-name="G" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="G">G</b>  <b data-chord-name="D9" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="D9">D9</b>  <b data-chord-name="Am" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="Am">Am</b>
Faça ela feliz
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function CuidaBemDelaPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/cuida-bem-dela/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="cuida-bem-dela" />
      <FloatingMenu />
    </>
  );
}
