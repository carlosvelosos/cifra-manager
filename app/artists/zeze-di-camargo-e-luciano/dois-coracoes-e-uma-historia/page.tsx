import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/zeze-di-camargo-e-luciano/dois-coracoes-e-uma-historia/

const cifra = `Zeze Di Camargo E Luciano - Dois Coracoes E Uma Historia

<div class="kvMV">[Intro]
</div><div class="kvMV"><div class="tabs"><span class="tab">Parte 1 de 5
             <b data-chord-name="D" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="D">D</b>          <b data-chord-name="E" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="E">E</b>
E|-------5-4-2------------------------------| 
B|---------------3------5-------5-----------| 
G|---4/6---4---2------------4-------4-------| 
D|-----------0------4/6---6---6---6---6-----| 
A|-0----------------------------------------| 
E|----------------------0-------------------| 
</span>
<span class="tab">Parte 2 de 5
               <b data-chord-name="D" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="D">D</b>       <b data-chord-name="E" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="E">E</b>
E|----9--9-7-7-5-----4-4h5p4------4---------| 
B|---10-10-9-9-7---7-5-5------5-------5-----| 
G|---------------7----------4---4---4---4---| 
D|-------------0----------------------------| 
A|-0----------------------------------------| 
E|---------------------0--------------------| 
</span>
<span class="tab">Parte 3 de 5
             <b data-chord-name="D" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="D">D</b>          <b data-chord-name="E" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="E">E</b>
E|-------5-4-2------------------------------| 
B|---------------3------5-------5-----------| 
G|---4/6---4---2------------4-------4-------| 
D|-----------0------4/6---6---6---6---6-----| 
A|-0----------------------------------------| 
E|----------------------0-------------------| 
</span>
<span class="tab">Parte 4 de 5
               <b data-chord-name="D" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="D">D</b>       <b data-chord-name="E" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="E">E</b>
E|----9--9-7-7-5-----4-4h5p4--5---7---10----| 
B|---10-10-9-9-7---7-5-5------7---9---12----| 
G|---------------7----------4---------------| 
D|-------------0----------------------------| 
A|-0----------------------------------------| 
E|---------------------0--------0---0----0--| 
</span></div>
Parte 5 de 5
</div><div class="kvMV"><div class="tabs"><span class="tab">E|--9------9--------------------------------| 
B|-10---10--------3--2----------------------| 
G|----9-------------------------------------| 
D|------------2/4---------------------------| 
A|--0----------------0----------------------| 
E|------------------------------------------| 
</span>
<span class="tab">[Dedilhado Primeira Parte - Primeira Estrofe]
   <b data-chord-name="Bm" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="Bm">Bm</b>      <b data-chord-name="E" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="E">E</b>       <b data-chord-name="A" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="A">A</b>       <b data-chord-name="A7M" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="A7M">A7M</b>    <b data-chord-name="A6" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="A6">A6</b>     <b data-chord-name="F#m" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="F#m">F#m</b>
E|-------2-------0------------------------2-| 
B|-------3-------0-------5------5------5--2-| 
G|-----4-------1-------6------6------6----2-| 
D|---4-------2-------7------6------4------4-| 
A|-2---------------0------0------0--------4-| 
E|---------0------------------------------2-| 
</span>
<span class="tab">   <b data-chord-name="Bm" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="Bm">Bm</b>      <b data-chord-name="E" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="E">E</b>       <b data-chord-name="A" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="A">A</b>       <b data-chord-name="A7M" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="A7M">A7M</b>    <b data-chord-name="A" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="A">A</b>   <b data-chord-name="Bm7" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="Bm7">Bm7</b> <b data-chord-name="A/C#" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="A/C#">A/C#</b>
E|-------2-------0--------------------------| 
B|-------3-------0-------5------5-2---3---5-| 
G|-----4-------1-------6------6---2---2---2-| 
D|---4-------2-------7------6-----2---0---2-| 
A|-2---------------0------0-------0---2---4-| 
E|---------0--------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV">               <b data-chord-name="Bm" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="Bm">Bm</b>
No meio da conversa
</div><div class="kvMV">                 <b data-chord-name="E" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="E">E</b>
De um caso terminando
</div><div class="kvMV">                     <b data-chord-name="A" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="A">A</b>   <b data-chord-name="A7M" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="A7M">A7M</b>
Um fala e o outro escuta
</div><div class="kvMV">            <b data-chord-name="A6" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="A6">A6</b>         <b data-chord-name="F#m" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="F#m">F#m</b>
E os olhos vão chorando
</div><div class="kvMV">       <b data-chord-name="Bm" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Bm">Bm</b>
A lógica de tudo
</div><div class="kvMV">         <b data-chord-name="E" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="E">E</b>
É o desamor que chega
</div><div class="kvMV">           <b data-chord-name="A" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="A">A</b>           <b data-chord-name="A7M" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="A7M">A7M</b>
Depois que um descobre
</div><div class="kvMV">             <b data-chord-name="A" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="A">A</b>         <b data-chord-name="Bm7" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="Bm7">Bm7</b>  <b data-chord-name="A/C#" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="A/C#">A/C#</b>
Que o outro não se entrega

[Primeira Parte – Segunda Estrofe]

</div><div class="kvMV">          <b data-chord-name="Bm" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="Bm">Bm</b>
Quem vai sair arruma
</div><div class="kvMV">    <b data-chord-name="E" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="E">E</b>
As coisas põe na mala
</div><div class="kvMV">    <b data-chord-name="A" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="A">A</b>               <b data-chord-name="A7M" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="A7M">A7M</b>
Enquanto o outro fuma
</div><div class="kvMV">    <b data-chord-name="A6" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="A6">A6</b>             <b data-chord-name="F#m" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="F#m">F#m</b>
Um cigarro na sala
</div><div class="kvMV">     <b data-chord-name="Bm" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="Bm">Bm</b>
E o coração palhaço
</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="E">E</b>
Começa a bater forte
</div><div class="kvMV">           <b data-chord-name="D" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="D">D</b>       <b data-chord-name="D/E" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="D/E">D/E</b>
Quem fica não deseja
</div><div class="kvMV">             <b data-chord-name="A" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="A">A</b>
Que o outro tenha sorte

[Refrão]

</div><div class="kvMV">              <b data-chord-name="D" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="D">D</b>
E longe um do outro
</div><div class="kvMV">                 <b data-chord-name="E" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="E">E</b>
A vida é toda errada
</div><div class="kvMV">                  <b data-chord-name="A" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="A">A</b>
O homem não se importa
</div><div class="kvMV">                   <b data-chord-name="F#" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="F#">F#</b>
Com a roupa amarrotada
</div><div class="kvMV">                <b data-chord-name="Bm" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="Bm">Bm</b>
E a mulher em crise
</div><div class="kvMV">                <b data-chord-name="E" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="E">E</b>
Quantas vezes chora
</div><div class="kvMV">                 <b data-chord-name="D" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="D">D</b>               <b data-chord-name="E" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="E">E</b>
A dor de ter perdido um grande amor
</div><div class="kvMV">     <b data-chord-name="A" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="A">A</b>         <b data-chord-name="F" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="F">F</b>  <b data-chord-name="Bb" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="Bb">Bb</b>
Que foi embora

[Segunda parte]

</div><div class="kvMV">                  <b data-chord-name="Cm" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="Cm">Cm</b>
Mas quando vem a volta
</div><div class="kvMV">              <b data-chord-name="F" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="F">F</b>
O homem se arruma
</div><div class="kvMV">                   <b data-chord-name="Bb" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="Bb">Bb</b>   <b data-chord-name="Bb7M" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="Bb7M">Bb7M</b>
Faz barba, lava o carro
</div><div class="kvMV">                 <b data-chord-name="Bb6" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="Bb6">Bb6</b>  <b data-chord-name="Gm" data-chord-index="61" data-chord-scope-id="inline-chord-61" data-chord-original-text="Gm">Gm</b>
Se banha, se perfuma
</div><div class="kvMV">             <b data-chord-name="Cm" data-chord-index="62" data-chord-scope-id="inline-chord-62" data-chord-original-text="Cm">Cm</b>
E liga pro amigo
</div><div class="kvMV">                   <b data-chord-name="F" data-chord-index="63" data-chord-scope-id="inline-chord-63" data-chord-original-text="F">F</b>
Que tanto lhe deu força
</div><div class="kvMV">              <b data-chord-name="Bb" data-chord-index="64" data-chord-scope-id="inline-chord-64" data-chord-original-text="Bb">Bb</b>  <b data-chord-name="Bb7M" data-chord-index="65" data-chord-scope-id="inline-chord-65" data-chord-original-text="Bb7M">Bb7M</b>
E jura nunca mais
</div><div class="kvMV">           <b data-chord-name="Bb6" data-chord-index="66" data-chord-scope-id="inline-chord-66" data-chord-original-text="Bb6">Bb6</b>       <b data-chord-name="Bb/D" data-chord-index="67" data-chord-scope-id="inline-chord-67" data-chord-original-text="Bb/D">Bb/D</b>
Vai perder essa moça

</div><div class="kvMV">                 <b data-chord-name="Cm" data-chord-index="68" data-chord-scope-id="inline-chord-68" data-chord-original-text="Cm">Cm</b>
E a mulher se abraça
</div><div class="kvMV">           <b data-chord-name="F" data-chord-index="69" data-chord-scope-id="inline-chord-69" data-chord-original-text="F">F</b>
À mãe, diz obrigado
</div><div class="kvMV">              <b data-chord-name="Bb" data-chord-index="70" data-chord-scope-id="inline-chord-70" data-chord-original-text="Bb">Bb</b>   <b data-chord-name="Bb7M" data-chord-index="71" data-chord-scope-id="inline-chord-71" data-chord-original-text="Bb7M">Bb7M</b>
E põe aquela roupa
</div><div class="kvMV">                   <b data-chord-name="Bb6" data-chord-index="72" data-chord-scope-id="inline-chord-72" data-chord-original-text="Bb6">Bb6</b>  <b data-chord-name="Gm" data-chord-index="73" data-chord-scope-id="inline-chord-73" data-chord-original-text="Gm">Gm</b>
Que agrada o seu amado
</div><div class="kvMV">                 <b data-chord-name="Cm" data-chord-index="74" data-chord-scope-id="inline-chord-74" data-chord-original-text="Cm">Cm</b>
E passa a tarde toda
</div><div class="kvMV">             <b data-chord-name="F" data-chord-index="75" data-chord-scope-id="inline-chord-75" data-chord-original-text="F">F</b>
Cuidando da beleza
</div><div class="kvMV">                 <b data-chord-name="Eb" data-chord-index="76" data-chord-scope-id="inline-chord-76" data-chord-original-text="Eb">Eb</b>
Jantar à luz de velas
</div><div class="kvMV">    <b data-chord-name="F" data-chord-index="77" data-chord-scope-id="inline-chord-77" data-chord-original-text="F">F</b>           <b data-chord-name="Bb" data-chord-index="78" data-chord-scope-id="inline-chord-78" data-chord-original-text="Bb">Bb</b>
E amor de sobremesa

[Refrão]

</div><div class="kvMV">              <b data-chord-name="Eb" data-chord-index="79" data-chord-scope-id="inline-chord-79" data-chord-original-text="Eb">Eb</b>
E perto um do outro
</div><div class="kvMV">              <b data-chord-name="F" data-chord-index="80" data-chord-scope-id="inline-chord-80" data-chord-original-text="F">F</b>
A vida é diferente
</div><div class="kvMV">             <b data-chord-name="Bb" data-chord-index="81" data-chord-scope-id="inline-chord-81" data-chord-original-text="Bb">Bb</b>
A solidão dá espaço
</div><div class="kvMV">                      <b data-chord-name="G" data-chord-index="82" data-chord-scope-id="inline-chord-82" data-chord-original-text="G">G</b>
Ao amor que estava ausente
</div><div class="kvMV">                   <b data-chord-name="Cm" data-chord-index="83" data-chord-scope-id="inline-chord-83" data-chord-original-text="Cm">Cm</b>
Quem olha não tem jeito
</div><div class="kvMV">             <b data-chord-name="F" data-chord-index="84" data-chord-scope-id="inline-chord-84" data-chord-original-text="F">F</b>
De duvidar agora
</div><div class="kvMV">                <b data-chord-name="Eb" data-chord-index="85" data-chord-scope-id="inline-chord-85" data-chord-original-text="Eb">Eb</b>
Da força da paixão que tem
</div><div class="kvMV"><b data-chord-name="F" data-chord-index="86" data-chord-scope-id="inline-chord-86" data-chord-original-text="F">F</b>                   <b data-chord-name="Bb" data-chord-index="87" data-chord-scope-id="inline-chord-87" data-chord-original-text="Bb">Bb</b>
  Dois corações e uma história

</div><div class="kvMV">              <b data-chord-name="Eb" data-chord-index="88" data-chord-scope-id="inline-chord-88" data-chord-original-text="Eb">Eb</b>
E perto um do outro
</div><div class="kvMV">              <b data-chord-name="F" data-chord-index="89" data-chord-scope-id="inline-chord-89" data-chord-original-text="F">F</b>
A vida é diferente
</div><div class="kvMV">             <b data-chord-name="Bb" data-chord-index="90" data-chord-scope-id="inline-chord-90" data-chord-original-text="Bb">Bb</b>
A solidão dá espaço
</div><div class="kvMV">                      <b data-chord-name="G" data-chord-index="91" data-chord-scope-id="inline-chord-91" data-chord-original-text="G">G</b>
Ao amor que estava ausente
</div><div class="kvMV">                   <b data-chord-name="Cm" data-chord-index="92" data-chord-scope-id="inline-chord-92" data-chord-original-text="Cm">Cm</b>
Quem olha não tem jeito
</div><div class="kvMV">             <b data-chord-name="F" data-chord-index="93" data-chord-scope-id="inline-chord-93" data-chord-original-text="F">F</b>
De duvidar agora
</div><div class="kvMV">                <b data-chord-name="Eb" data-chord-index="94" data-chord-scope-id="inline-chord-94" data-chord-original-text="Eb">Eb</b>
Da força da paixão que tem
</div><div class="kvMV"><b data-chord-name="F" data-chord-index="95" data-chord-scope-id="inline-chord-95" data-chord-original-text="F">F</b>                         <b data-chord-name="Bb" data-chord-index="96" data-chord-scope-id="inline-chord-96" data-chord-original-text="Bb">Bb</b>   <b data-chord-name="Gm" data-chord-index="97" data-chord-scope-id="inline-chord-97" data-chord-original-text="Gm">Gm</b>
  Dois corações e uma história
</div><div class="kvMV">                <b data-chord-name="Cm" data-chord-index="98" data-chord-scope-id="inline-chord-98" data-chord-original-text="Cm">Cm</b>
Da força da paixão que tem
</div><div class="kvMV"><b data-chord-name="F" data-chord-index="99" data-chord-scope-id="inline-chord-99" data-chord-original-text="F">F</b>                   <b data-chord-name="Bb" data-chord-index="100" data-chord-scope-id="inline-chord-100" data-chord-original-text="Bb">Bb</b>         <b data-chord-name="Eb" data-chord-index="101" data-chord-scope-id="inline-chord-101" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="F" data-chord-index="102" data-chord-scope-id="inline-chord-102" data-chord-original-text="F">F</b>
  Dois corações e uma história

</div><div class="kvMV">[Final] <b data-chord-name="Bb" data-chord-index="103" data-chord-scope-id="inline-chord-103" data-chord-original-text="Bb">Bb</b>  <b data-chord-name="Eb" data-chord-index="104" data-chord-scope-id="inline-chord-104" data-chord-original-text="Eb">Eb</b>  <b data-chord-name="F" data-chord-index="105" data-chord-scope-id="inline-chord-105" data-chord-original-text="F">F</b>  <b data-chord-name="Bb" data-chord-index="106" data-chord-scope-id="inline-chord-106" data-chord-original-text="Bb">Bb</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function DoisCoracoesEUmaHistoriaPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/zeze-di-camargo-e-luciano/dois-coracoes-e-uma-historia/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="zeze-di-camargo-e-luciano" songSlug="dois-coracoes-e-uma-historia" />
      <FloatingMenu />
    </>
  );
}
