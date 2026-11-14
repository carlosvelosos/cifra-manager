import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/zeze-di-camargo-e-luciano/felicidade-que-saudade-de-voce/

const cifra = `Zeze Di Camargo E Luciano - Felicidade Que Saudade De Voce

<div class="kvMV">[Intro] <b data-chord-name="Bb" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="Bb">Bb</b>  <b data-chord-name="Cm" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="Cm">Cm</b>  <b data-chord-name="Bb/D" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="Bb/D">Bb/D</b>  <b data-chord-name="Eb" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="Eb">Eb</b>
</div><div class="kvMV">        <b data-chord-name="Bb" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="Bb">Bb</b>  <b data-chord-name="Cm" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="Cm">Cm</b>  <b data-chord-name="F7" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="F7">F7</b>  <b data-chord-name="Bb" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="Bb">Bb</b>
</div><div class="kvMV">        <b data-chord-name="Cm" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="Cm">Cm</b>  <b data-chord-name="Bb/D" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="Bb/D">Bb/D</b>  <b data-chord-name="Eb" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="Cm" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="Cm">Cm</b>
</div><div class="kvMV">        <b data-chord-name="Bb/D" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="Bb/D">Bb/D</b>  <b data-chord-name="Eb" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="F7" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="F7">F7</b>  <b data-chord-name="Bb" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="Bb">Bb</b>

</div><div class="kvMV"><b data-chord-name="Bb" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="Bb">Bb</b>
É amor
</div><div class="kvMV">               <b data-chord-name="F/A" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="F/A">F/A</b>
Tudo o que eu sinto por você
</div><div class="kvMV">          <b data-chord-name="Fm" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="Fm">Fm</b>
E não consigo disfarçar
</div><div class="kvMV">         <b data-chord-name="Eb/G" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="Eb/G">Eb/G</b>
Está escrito em meu olhar
</div><div class="kvMV"><b data-chord-name="Ebm" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="Ebm">Ebm</b>
É amor
</div><div class="kvMV">        <b data-chord-name="Bb" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="Bb">Bb</b>          <b data-chord-name="Gm" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="Gm">Gm</b>
Essa vontade de te ver
</div><div class="kvMV">         <b data-chord-name="C7(4)" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="C7(4)">C7(4)</b>          <b data-chord-name="C7" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="C7">C7</b>
De te abraçar, de te amar
</div><div class="kvMV">     <b data-chord-name="F7(4)" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="F7(4)">F7(4)</b>   <b data-chord-name="F7" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="F7">F7</b>
Mais uma vez

</div><div class="kvMV"><b data-chord-name="Bb" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Bb">Bb</b>
Por amor
</div><div class="kvMV">           <b data-chord-name="F/A" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="F/A">F/A</b>
Quantas loucuras eu já fiz
</div><div class="kvMV">           <b data-chord-name="Fm/Ab" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="Fm/Ab">Fm/Ab</b>
Pra não deixar de ser feliz
</div><div class="kvMV">       <b data-chord-name="Eb/G" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="Eb/G">Eb/G</b>
Eu me atrevi a te esquecer
</div><div class="kvMV"><b data-chord-name="Ebm" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="Ebm">Ebm</b>
Meu amor
</div><div class="kvMV">          <b data-chord-name="Bb" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="Bb">Bb</b>        <b data-chord-name="Gm" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="Gm">Gm</b>
Quase morri de solidão
</div><div class="kvMV">           <b data-chord-name="C7" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="C7">C7</b>         <b data-chord-name="F7" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="F7">F7</b>      <b data-chord-name="Bb" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="Bb">Bb</b>
Quando tentei tirar você do coração

</div><div class="kvMV"><b data-chord-name="F7" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="F7">F7</b>                     <b data-chord-name="Bb" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="Bb">Bb</b>
Me senti sozinho, tudo fora de lugar
</div><div class="kvMV"><b data-chord-name="F7" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="F7">F7</b>                           <b data-chord-name="Bb" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="Bb">Bb</b>
Feito um passarinho, sem ter asas pra voar
</div><div class="kvMV"><b data-chord-name="G7" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="G7">G7</b>                     <b data-chord-name="Cm" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="Cm">Cm</b>           <b data-chord-name="Ab" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="Ab">Ab</b>
Tive tanto medo, de sofrer e te perder
</div><div class="kvMV">       <b data-chord-name="Eb" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="Eb">Eb</b>          <b data-chord-name="Bb7" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="Bb7">Bb7</b>        <b data-chord-name="Eb" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="C7" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="C7">C7</b>
Felicidade, que saudade de você

</div><div class="kvMV">      <b data-chord-name="F" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="F">F</b>          <b data-chord-name="Gm" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="Gm">Gm</b>      <b data-chord-name="F/A" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="F/A">F/A</b>
Seu amor é o meu raio de sol
</div><div class="kvMV">      <b data-chord-name="Bb" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="Bb">Bb</b>        <b data-chord-name="F/A" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="F/A">F/A</b>
Minha luz da manhã
</div><div class="kvMV">          <b data-chord-name="Gm" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="Gm">Gm</b>     <b data-chord-name="C7(4)" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="C7(4)">C7(4)</b>  <b data-chord-name="C7" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="C7">C7</b>
Minha estrada perdida
</div><div class="kvMV">      <b data-chord-name="F" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="F">F</b>             <b data-chord-name="Gm" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="Gm">Gm</b>        <b data-chord-name="F/A" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="F/A">F/A</b>
Seu amor é tudo que eu quero ter
</div><div class="kvMV">       <b data-chord-name="Bb" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="Bb">Bb</b>         <b data-chord-name="Gm" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="Gm">Gm</b>            <b data-chord-name="F/A" data-chord-index="61" data-chord-scope-id="inline-chord-61" data-chord-original-text="F/A">F/A</b>
Dói demais te perder, vem me tirar
</div><div class="kvMV">         <b data-chord-name="Bb" data-chord-index="62" data-chord-scope-id="inline-chord-62" data-chord-original-text="Bb">Bb</b>         <b data-chord-name="C7" data-chord-index="63" data-chord-scope-id="inline-chord-63" data-chord-original-text="C7">C7</b>    <b data-chord-name="F" data-chord-index="64" data-chord-scope-id="inline-chord-64" data-chord-original-text="F">F</b>           <b data-chord-name="F7" data-chord-index="65" data-chord-scope-id="inline-chord-65" data-chord-original-text="F7">F7</b>
Dessa saudade que invade a minha vida

</div><div class="kvMV">( <b data-chord-name="Bb" data-chord-index="66" data-chord-scope-id="inline-chord-66" data-chord-original-text="Bb">Bb</b>  <b data-chord-name="Cm" data-chord-index="67" data-chord-scope-id="inline-chord-67" data-chord-original-text="Cm">Cm</b>  <b data-chord-name="Bb/D" data-chord-index="68" data-chord-scope-id="inline-chord-68" data-chord-original-text="Bb/D">Bb/D</b>  <b data-chord-name="Eb" data-chord-index="69" data-chord-scope-id="inline-chord-69" data-chord-original-text="Eb">Eb</b> )
</div><div class="kvMV">( <b data-chord-name="Bb" data-chord-index="70" data-chord-scope-id="inline-chord-70" data-chord-original-text="Bb">Bb</b>  <b data-chord-name="Cm" data-chord-index="71" data-chord-scope-id="inline-chord-71" data-chord-original-text="Cm">Cm</b>  <b data-chord-name="F7" data-chord-index="72" data-chord-scope-id="inline-chord-72" data-chord-original-text="F7">F7</b>  <b data-chord-name="Bb" data-chord-index="73" data-chord-scope-id="inline-chord-73" data-chord-original-text="Bb">Bb</b> )
</div><div class="kvMV">( <b data-chord-name="Cm" data-chord-index="74" data-chord-scope-id="inline-chord-74" data-chord-original-text="Cm">Cm</b>  <b data-chord-name="Bb/D" data-chord-index="75" data-chord-scope-id="inline-chord-75" data-chord-original-text="Bb/D">Bb/D</b>  <b data-chord-name="Eb" data-chord-index="76" data-chord-scope-id="inline-chord-76" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="Cm" data-chord-index="77" data-chord-scope-id="inline-chord-77" data-chord-original-text="Cm">Cm</b> )
</div><div class="kvMV">( <b data-chord-name="Bb/D" data-chord-index="78" data-chord-scope-id="inline-chord-78" data-chord-original-text="Bb/D">Bb/D</b>  <b data-chord-name="Eb" data-chord-index="79" data-chord-scope-id="inline-chord-79" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="F7" data-chord-index="80" data-chord-scope-id="inline-chord-80" data-chord-original-text="F7">F7</b>  <b data-chord-name="Bb" data-chord-index="81" data-chord-scope-id="inline-chord-81" data-chord-original-text="Bb">Bb</b> )

</div><div class="kvMV"><b data-chord-name="F7" data-chord-index="82" data-chord-scope-id="inline-chord-82" data-chord-original-text="F7">F7</b>                     <b data-chord-name="Bb" data-chord-index="83" data-chord-scope-id="inline-chord-83" data-chord-original-text="Bb">Bb</b>
Me senti sozinho, tudo fora de lugar
</div><div class="kvMV"><b data-chord-name="F7" data-chord-index="84" data-chord-scope-id="inline-chord-84" data-chord-original-text="F7">F7</b>                           <b data-chord-name="Bb" data-chord-index="85" data-chord-scope-id="inline-chord-85" data-chord-original-text="Bb">Bb</b>
Feito um passarinho, sem ter asas pra voar
</div><div class="kvMV"><b data-chord-name="G7" data-chord-index="86" data-chord-scope-id="inline-chord-86" data-chord-original-text="G7">G7</b>                     <b data-chord-name="Cm" data-chord-index="87" data-chord-scope-id="inline-chord-87" data-chord-original-text="Cm">Cm</b>           <b data-chord-name="Ab" data-chord-index="88" data-chord-scope-id="inline-chord-88" data-chord-original-text="Ab">Ab</b>
Tive tanto medo, de sofrer e te perder
</div><div class="kvMV">       <b data-chord-name="Eb" data-chord-index="89" data-chord-scope-id="inline-chord-89" data-chord-original-text="Eb">Eb</b>          <b data-chord-name="Bb7" data-chord-index="90" data-chord-scope-id="inline-chord-90" data-chord-original-text="Bb7">Bb7</b>        <b data-chord-name="Eb" data-chord-index="91" data-chord-scope-id="inline-chord-91" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="C7" data-chord-index="92" data-chord-scope-id="inline-chord-92" data-chord-original-text="C7">C7</b>
Felicidade, que saudade de você

</div><div class="kvMV">      <b data-chord-name="F" data-chord-index="93" data-chord-scope-id="inline-chord-93" data-chord-original-text="F">F</b>          <b data-chord-name="Gm" data-chord-index="94" data-chord-scope-id="inline-chord-94" data-chord-original-text="Gm">Gm</b>      <b data-chord-name="F/A" data-chord-index="95" data-chord-scope-id="inline-chord-95" data-chord-original-text="F/A">F/A</b>
Seu amor é o meu raio de sol
</div><div class="kvMV">      <b data-chord-name="Bb" data-chord-index="96" data-chord-scope-id="inline-chord-96" data-chord-original-text="Bb">Bb</b>        <b data-chord-name="F/A" data-chord-index="97" data-chord-scope-id="inline-chord-97" data-chord-original-text="F/A">F/A</b>
Minha luz da manhã
</div><div class="kvMV">          <b data-chord-name="Gm" data-chord-index="98" data-chord-scope-id="inline-chord-98" data-chord-original-text="Gm">Gm</b>     <b data-chord-name="C7(4)" data-chord-index="99" data-chord-scope-id="inline-chord-99" data-chord-original-text="C7(4)">C7(4)</b>  <b data-chord-name="C7" data-chord-index="100" data-chord-scope-id="inline-chord-100" data-chord-original-text="C7">C7</b>
Minha estrada perdida
</div><div class="kvMV">      <b data-chord-name="F" data-chord-index="101" data-chord-scope-id="inline-chord-101" data-chord-original-text="F">F</b>             <b data-chord-name="Gm" data-chord-index="102" data-chord-scope-id="inline-chord-102" data-chord-original-text="Gm">Gm</b>        <b data-chord-name="F/A" data-chord-index="103" data-chord-scope-id="inline-chord-103" data-chord-original-text="F/A">F/A</b>
Seu amor é tudo que eu quero ter
</div><div class="kvMV">       <b data-chord-name="Bb" data-chord-index="104" data-chord-scope-id="inline-chord-104" data-chord-original-text="Bb">Bb</b>         <b data-chord-name="Gm" data-chord-index="105" data-chord-scope-id="inline-chord-105" data-chord-original-text="Gm">Gm</b>            <b data-chord-name="F/A" data-chord-index="106" data-chord-scope-id="inline-chord-106" data-chord-original-text="F/A">F/A</b>
Dói demais te perder, vem me tirar
</div><div class="kvMV">         <b data-chord-name="Bb" data-chord-index="107" data-chord-scope-id="inline-chord-107" data-chord-original-text="Bb">Bb</b>         <b data-chord-name="C7" data-chord-index="108" data-chord-scope-id="inline-chord-108" data-chord-original-text="C7">C7</b>    <b data-chord-name="F" data-chord-index="109" data-chord-scope-id="inline-chord-109" data-chord-original-text="F">F</b>           <b data-chord-name="F7" data-chord-index="110" data-chord-scope-id="inline-chord-110" data-chord-original-text="F7">F7</b>
Dessa saudade que invade a minha vida

</div><div class="kvMV"><b data-chord-name="C#7" data-chord-index="111" data-chord-scope-id="inline-chord-111" data-chord-original-text="C#7">C#7</b>    <b data-chord-name="F#" data-chord-index="112" data-chord-scope-id="inline-chord-112" data-chord-original-text="F#">F#</b>          <b data-chord-name="G#m" data-chord-index="113" data-chord-scope-id="inline-chord-113" data-chord-original-text="G#m">G#m</b>      <b data-chord-name="F#/A#" data-chord-index="114" data-chord-scope-id="inline-chord-114" data-chord-original-text="F#/A#">F#/A#</b>
 Seu amor é o meu raio de sol
</div><div class="kvMV">        <b data-chord-name="B" data-chord-index="115" data-chord-scope-id="inline-chord-115" data-chord-original-text="B">B</b>        <b data-chord-name="F#/A#" data-chord-index="116" data-chord-scope-id="inline-chord-116" data-chord-original-text="F#/A#">F#/A#</b>
 Minha luz da manhã
</div><div class="kvMV">          <b data-chord-name="G#m" data-chord-index="117" data-chord-scope-id="inline-chord-117" data-chord-original-text="G#m">G#m</b>  <b data-chord-name="C#7(4)" data-chord-index="118" data-chord-scope-id="inline-chord-118" data-chord-original-text="C#7(4)">C#7(4)</b> <b data-chord-name="C#7" data-chord-index="119" data-chord-scope-id="inline-chord-119" data-chord-original-text="C#7">C#7</b>
Minha estrada perdida
</div><div class="kvMV">      <b data-chord-name="F#" data-chord-index="120" data-chord-scope-id="inline-chord-120" data-chord-original-text="F#">F#</b>             <b data-chord-name="G#m" data-chord-index="121" data-chord-scope-id="inline-chord-121" data-chord-original-text="G#m">G#m</b>       <b data-chord-name="F#/A#" data-chord-index="122" data-chord-scope-id="inline-chord-122" data-chord-original-text="F#/A#">F#/A#</b>
 Seu amor é tudo que eu quero ter
</div><div class="kvMV">        <b data-chord-name="B" data-chord-index="123" data-chord-scope-id="inline-chord-123" data-chord-original-text="B">B</b>         <b data-chord-name="G#m" data-chord-index="124" data-chord-scope-id="inline-chord-124" data-chord-original-text="G#m">G#m</b>           <b data-chord-name="F#/A#" data-chord-index="125" data-chord-scope-id="inline-chord-125" data-chord-original-text="F#/A#">F#/A#</b>
 Dói demais te perder, vem me tirar
</div><div class="kvMV">          <b data-chord-name="B" data-chord-index="126" data-chord-scope-id="inline-chord-126" data-chord-original-text="B">B</b>         <b data-chord-name="C#7" data-chord-index="127" data-chord-scope-id="inline-chord-127" data-chord-original-text="C#7">C#7</b>    <b data-chord-name="F#" data-chord-index="128" data-chord-scope-id="inline-chord-128" data-chord-original-text="F#">F#</b>
Dessa saudade que invade a minha vida

</div><div class="kvMV">      <b data-chord-name="G" data-chord-index="129" data-chord-scope-id="inline-chord-129" data-chord-original-text="G">G</b>          <b data-chord-name="Am" data-chord-index="130" data-chord-scope-id="inline-chord-130" data-chord-original-text="Am">Am</b>      <b data-chord-name="G/B" data-chord-index="131" data-chord-scope-id="inline-chord-131" data-chord-original-text="G/B">G/B</b>
Seu amor é o meu raio de sol
</div><div class="kvMV">      <b data-chord-name="C" data-chord-index="132" data-chord-scope-id="inline-chord-132" data-chord-original-text="C">C</b>         <b data-chord-name="G/B" data-chord-index="133" data-chord-scope-id="inline-chord-133" data-chord-original-text="G/B">G/B</b>
Minha luz da manhã
</div><div class="kvMV">         <b data-chord-name="Am" data-chord-index="134" data-chord-scope-id="inline-chord-134" data-chord-original-text="Am">Am</b>      <b data-chord-name="D7(4)" data-chord-index="135" data-chord-scope-id="inline-chord-135" data-chord-original-text="D7(4)">D7(4)</b> <b data-chord-name="D7" data-chord-index="136" data-chord-scope-id="inline-chord-136" data-chord-original-text="D7">D7</b>
Minha estrada perdida
</div><div class="kvMV">      <b data-chord-name="G" data-chord-index="137" data-chord-scope-id="inline-chord-137" data-chord-original-text="G">G</b>             <b data-chord-name="Am" data-chord-index="138" data-chord-scope-id="inline-chord-138" data-chord-original-text="Am">Am</b>       <b data-chord-name="G/B" data-chord-index="139" data-chord-scope-id="inline-chord-139" data-chord-original-text="G/B">G/B</b>
Seu amor é tudo que eu quero ter
</div><div class="kvMV">       <b data-chord-name="C" data-chord-index="140" data-chord-scope-id="inline-chord-140" data-chord-original-text="C">C</b>         <b data-chord-name="Am" data-chord-index="141" data-chord-scope-id="inline-chord-141" data-chord-original-text="Am">Am</b>            <b data-chord-name="G/B" data-chord-index="142" data-chord-scope-id="inline-chord-142" data-chord-original-text="G/B">G/B</b>
Dói demais te perder, vem me tirar
</div><div class="kvMV">          <b data-chord-name="C" data-chord-index="143" data-chord-scope-id="inline-chord-143" data-chord-original-text="C">C</b>         <b data-chord-name="D7" data-chord-index="144" data-chord-scope-id="inline-chord-144" data-chord-original-text="D7">D7</b>           <b data-chord-name="C" data-chord-index="145" data-chord-scope-id="inline-chord-145" data-chord-original-text="C">C</b>    <b data-chord-name="G/B" data-chord-index="146" data-chord-scope-id="inline-chord-146" data-chord-original-text="G/B">G/B</b>  <b data-chord-name="Am" data-chord-index="147" data-chord-scope-id="inline-chord-147" data-chord-original-text="Am">Am</b>  <b data-chord-name="D7" data-chord-index="148" data-chord-scope-id="inline-chord-148" data-chord-original-text="D7">D7</b>  <b data-chord-name="G" data-chord-index="149" data-chord-scope-id="inline-chord-149" data-chord-original-text="G">G</b>
Dessa saudade que invade a minha vi...da
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function FelicidadeQueSaudadeDeVocePage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/zeze-di-camargo-e-luciano/felicidade-que-saudade-de-voce/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="zeze-di-camargo-e-luciano" songSlug="felicidade-que-saudade-de-voce" />
      <FloatingMenu />
    </>
  );
}
