import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-aragao/eu-voce-sempre/

const cifra = `Jorge Aragao - Eu Voce Sempre

<div class="kvMV">[Intro] <b data-chord-name="E" data-chord-index="0" data-chord-scope-id="inline-chord-0">E</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Intro]
Parte 1 de 2
   <b data-chord-name="E" data-chord-index="1" data-chord-scope-id="inline-chord-1">E</b>
E|----0-----------0-------------------------| 
B|-0--0--0--0--0--0----0--0-----------------| 
G|-1--1--1--1--1--1----1--1-----------------| 
D|-2-----2--2--2-------2--2-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 2 de 2
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--0-----------------| 
G|---1---1--1--1--1----1--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span></div>
[Primeira Parte]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Primeira Parte]
Parte 1 de 16
  <b data-chord-name="E" data-chord-index="2" data-chord-scope-id="inline-chord-2">E</b>                         <b data-chord-name="Bm7" data-chord-index="3" data-chord-scope-id="inline-chord-3">Bm7</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--3-----------------| 
G|---1---1--1--1--1----1--2-----------------| 
D|-------2--2--2-------2--4-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 2 de 16
   <b data-chord-name="Bm7" data-chord-index="4" data-chord-scope-id="inline-chord-4">Bm7</b>                    <b data-chord-name="A" data-chord-index="5" data-chord-scope-id="inline-chord-5">A</b>
E|---2------------2-------------------------| 
B|---3---3--3--3--3----3--2-----------------| 
G|---2---2--2--2--2----2--2-----------------| 
D|-------4--4--4-------4--2-----------------| 
A|-2-----------2----------------------------| 
E|-------2-----------2----------------------| 
</span>
<span class="tab">Parte 3 de 16
   <b data-chord-name="A" data-chord-index="6" data-chord-scope-id="inline-chord-6">A</b>           <b data-chord-name="Am" data-chord-index="7" data-chord-scope-id="inline-chord-7">Am</b>         <b data-chord-name="E" data-chord-index="8" data-chord-scope-id="inline-chord-8">E</b>
E|---0------------0-------------------------| 
B|---2---2--2--1--1----1--0-----------------| 
G|---2---2--2--2--2----2--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-0-----------0----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 4 de 16
  <b data-chord-name="E" data-chord-index="9" data-chord-scope-id="inline-chord-9">E</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--0-----------------| 
G|---1---1--1--1--1----1--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 5 de 16
 <b data-chord-name="E" data-chord-index="10" data-chord-scope-id="inline-chord-10">E</b>                          <b data-chord-name="Bm7" data-chord-index="11" data-chord-scope-id="inline-chord-11">Bm7</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--3-----------------| 
G|---1---1--1--1--1----1--2-----------------| 
D|-------2--2--2-------2--4-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 6 de 16
   <b data-chord-name="Bm7" data-chord-index="12" data-chord-scope-id="inline-chord-12">Bm7</b>                    <b data-chord-name="A" data-chord-index="13" data-chord-scope-id="inline-chord-13">A</b>
E|---2------------2-------------------------| 
B|---3---3--3--3--3----3--2-----------------| 
G|---2---2--2--2--2----2--2-----------------| 
D|-------4--4--4-------4--2-----------------| 
A|-2-----------2----------------------------| 
E|-------2-----------2----------------------| 
</span>
<span class="tab">Parte 7 de 16
   <b data-chord-name="A" data-chord-index="14" data-chord-scope-id="inline-chord-14">A</b>           <b data-chord-name="Am" data-chord-index="15" data-chord-scope-id="inline-chord-15">Am</b>         <b data-chord-name="E" data-chord-index="16" data-chord-scope-id="inline-chord-16">E</b>
E|---0------------0-------------------------| 
B|---2---2--2--1--1----1--0-----------------| 
G|---2---2--2--2--2----2--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-0-----------0----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 8 de 16
  <b data-chord-name="E" data-chord-index="17" data-chord-scope-id="inline-chord-17">E</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--0-----------------| 
G|---1---1--1--1--1----1--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 9 de 16
  <b data-chord-name="E" data-chord-index="18" data-chord-scope-id="inline-chord-18">E</b>                         <b data-chord-name="B" data-chord-index="19" data-chord-scope-id="inline-chord-19">B</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--4-----------------| 
G|---1---1--1--1--1----1--4-----------------| 
D|-------2--2--2-------2--4-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 10 de 16
   <b data-chord-name="B" data-chord-index="20" data-chord-scope-id="inline-chord-20">B</b>                      <b data-chord-name="A" data-chord-index="21" data-chord-scope-id="inline-chord-21">A</b>
E|---2------------2-------------------------| 
B|---4---4--4--4--4----4--2-----------------| 
G|---4---4--4--4--4----4--2-----------------| 
D|-------4--4--4-------4--2-----------------| 
A|-2-----------2----------------------------| 
E|-------2-----------2----------------------| 
</span>
<span class="tab">Parte 11 de 16
   <b data-chord-name="A" data-chord-index="22" data-chord-scope-id="inline-chord-22">A</b>                      <b data-chord-name="E" data-chord-index="23" data-chord-scope-id="inline-chord-23">E</b>
E|---0------------0-------------------------| 
B|---2---2--2--2--2----2--0-----------------| 
G|---2---2--2--2--2----2--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-0-----------0----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 12 de 16
  <b data-chord-name="E" data-chord-index="24" data-chord-scope-id="inline-chord-24">E</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--0-----------------| 
G|---1---1--1--1--1----1--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 13 de 16
  <b data-chord-name="E" data-chord-index="25" data-chord-scope-id="inline-chord-25">E</b>                         <b data-chord-name="B" data-chord-index="26" data-chord-scope-id="inline-chord-26">B</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--4-----------------| 
G|---1---1--1--1--1----1--4-----------------| 
D|-------2--2--2-------2--4-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 14 de 16
   <b data-chord-name="B" data-chord-index="27" data-chord-scope-id="inline-chord-27">B</b>                      <b data-chord-name="A" data-chord-index="28" data-chord-scope-id="inline-chord-28">A</b>
E|---2------------2-------------------------| 
B|---4---4--4--4--4----4--2-----------------| 
G|---4---4--4--4--4----4--2-----------------| 
D|-------4--4--4-------4--2-----------------| 
A|-2-----------2----------------------------| 
E|-------2-----------2----------------------| 
</span>
<span class="tab">Parte 15 de 16
   <b data-chord-name="A" data-chord-index="29" data-chord-scope-id="inline-chord-29">A</b>                      <b data-chord-name="E" data-chord-index="30" data-chord-scope-id="inline-chord-30">E</b>
E|---0------------0-------------------------| 
B|---2---2--2--2--2----2--0-----------------| 
G|---2---2--2--2--2----2--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-0-----------0----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 16 de 16
  <b data-chord-name="E" data-chord-index="31" data-chord-scope-id="inline-chord-31">E</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--0-----------------| 
G|---1---1--1--1--1----1--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span></div>
</div><div class="kvMV">                         <b data-chord-name="Bm7" data-chord-index="32" data-chord-scope-id="inline-chord-32">Bm7</b>
Logo, logo, assim que puder

Vou telefonar
</div><div class="kvMV"><b data-chord-name="A" data-chord-index="33" data-chord-scope-id="inline-chord-33">A</b>               <b data-chord-name="Am" data-chord-index="34" data-chord-scope-id="inline-chord-34">Am</b>  <b data-chord-name="E" data-chord-index="35" data-chord-scope-id="inline-chord-35">E</b>
  Por enquanto tá doendo

E quando a saudade
</div><div class="kvMV">    <b data-chord-name="Bm7" data-chord-index="36" data-chord-scope-id="inline-chord-36">Bm7</b>
Quiser me deixar cantar
</div><div class="kvMV"><b data-chord-name="A" data-chord-index="37" data-chord-scope-id="inline-chord-37">A</b>                   <b data-chord-name="Am" data-chord-index="38" data-chord-scope-id="inline-chord-38">Am</b>     <b data-chord-name="E" data-chord-index="39" data-chord-scope-id="inline-chord-39">E</b>
  Vão saber quem andei sofrendo

</div><div class="kvMV">                    <b data-chord-name="B" data-chord-index="40" data-chord-scope-id="inline-chord-40">B</b>
E que agora, longe de mim
</div><div class="kvMV">              <b data-chord-name="A" data-chord-index="41" data-chord-scope-id="inline-chord-41">A</b>             <b data-chord-name="E" data-chord-index="42" data-chord-scope-id="inline-chord-42">E</b>
Você possa enfim ter felicidade
</div><div class="kvMV">                        <b data-chord-name="B" data-chord-index="43" data-chord-scope-id="inline-chord-43">B</b>
Nem que faça um tempo ruim
</div><div class="kvMV">                <b data-chord-name="A" data-chord-index="44" data-chord-scope-id="inline-chord-44">A</b>
Não se sinta assim
</div><div class="kvMV">           <b data-chord-name="E" data-chord-index="45" data-chord-scope-id="inline-chord-45">E</b>
Só pela metade

[Segunda Parte]

</div><div class="kvMV"><b data-chord-name="E" data-chord-index="46" data-chord-scope-id="inline-chord-46">E</b>                     <b data-chord-name="Bm7" data-chord-index="47" data-chord-scope-id="inline-chord-47">Bm7</b>
Ontem demorei pra dormir

Tava assim, sei lá
</div><div class="kvMV"><b data-chord-name="A" data-chord-index="48" data-chord-scope-id="inline-chord-48">A</b>             <b data-chord-name="Am" data-chord-index="49" data-chord-scope-id="inline-chord-49">Am</b>      <b data-chord-name="E" data-chord-index="50" data-chord-scope-id="inline-chord-50">E</b>
  Meio passional por dentro
</div><div class="kvMV">                          <b data-chord-name="Bm7" data-chord-index="51" data-chord-scope-id="inline-chord-51">Bm7</b>
Se eu tivesse o dom de fugir

Pra qualquer lugar
</div><div class="kvMV"><b data-chord-name="A" data-chord-index="52" data-chord-scope-id="inline-chord-52">A</b>              <b data-chord-name="Am" data-chord-index="53" data-chord-scope-id="inline-chord-53">Am</b>    <b data-chord-name="E" data-chord-index="54" data-chord-scope-id="inline-chord-54">E</b>
  Ia feito um pé de vento
</div><div class="kvMV">                       <b data-chord-name="B" data-chord-index="55" data-chord-scope-id="inline-chord-55">B</b>
Sem pensar no que aconteceu
</div><div class="kvMV">             <b data-chord-name="A" data-chord-index="56" data-chord-scope-id="inline-chord-56">A</b>
Nada nada é meu, nem meu
</div><div class="kvMV">            <b data-chord-name="E" data-chord-index="57" data-chord-scope-id="inline-chord-57">E</b>
Nem o pensamento

</div><div class="kvMV">                         <b data-chord-name="B" data-chord-index="58" data-chord-scope-id="inline-chord-58">B</b>
Por falar em nada que é meu
</div><div class="kvMV">              <b data-chord-name="A" data-chord-index="59" data-chord-scope-id="inline-chord-59">A</b>                 <b data-chord-name="E" data-chord-index="60" data-chord-scope-id="inline-chord-60">E</b>
Encontrei o anel que você esqueceu

[Refrão]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Refrão]
Parte 1 de 4
 <b data-chord-name="E" data-chord-index="61" data-chord-scope-id="inline-chord-61">E</b>                          <b data-chord-name="B" data-chord-index="62" data-chord-scope-id="inline-chord-62">B</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--4-----------------| 
G|---1---1--1--1--1----1--4-----------------| 
D|-------2--2--2-------2--4-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span></div>
Parte 2 de 4
</div><div class="kvMV"><div class="tabs"><span class="tab">   <b data-chord-name="B" data-chord-index="63" data-chord-scope-id="inline-chord-63">B</b>                      <b data-chord-name="A" data-chord-index="64" data-chord-scope-id="inline-chord-64">A</b>
E|---2------------2-------------------------| 
B|---4---4--4--4--4----4--2-----------------| 
G|---4---4--4--4--4----4--2-----------------| 
D|-------4--4--4-------4--2-----------------| 
A|-2-----------2----------------------------| 
E|-------2-----------2----------------------| 
</span>
<span class="tab">Parte 3 de 4
   <b data-chord-name="A" data-chord-index="65" data-chord-scope-id="inline-chord-65">A</b>           <b data-chord-name="Am/C" data-chord-index="66" data-chord-scope-id="inline-chord-66">Am/C</b>       <b data-chord-name="E" data-chord-index="67" data-chord-scope-id="inline-chord-67">E</b>
E|---0------------0-------------------------| 
B|---2---2--2--1--1----1--0-----------------| 
G|---2---2--2--2--2----2--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-0-----------3----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 4 de 4
<b data-chord-name="E" data-chord-index="68" data-chord-scope-id="inline-chord-68">E</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--0-----------------| 
G|---1---1--1--1--1----1--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="E" data-chord-index="69" data-chord-scope-id="inline-chord-69">E</b>
Aí foi que o barraco desabou
</div><div class="kvMV"> <b data-chord-name="B" data-chord-index="70" data-chord-scope-id="inline-chord-70">B</b>
Nessa que meu barco se perdeu
</div><div class="kvMV"> <b data-chord-name="A" data-chord-index="71" data-chord-scope-id="inline-chord-71">A</b>                 <b data-chord-name="Am/C" data-chord-index="72" data-chord-scope-id="inline-chord-72">Am/C</b>     <b data-chord-name="E" data-chord-index="73" data-chord-scope-id="inline-chord-73">E</b>
Nele está gravado só você e eu


Aí foi que o barraco desabou
</div><div class="kvMV"> <b data-chord-name="B" data-chord-index="74" data-chord-scope-id="inline-chord-74">B</b>
Nessa que meu barco se perdeu
</div><div class="kvMV"> <b data-chord-name="A" data-chord-index="75" data-chord-scope-id="inline-chord-75">A</b>                 <b data-chord-name="Am/C" data-chord-index="76" data-chord-scope-id="inline-chord-76">Am/C</b>     <b data-chord-name="E" data-chord-index="77" data-chord-scope-id="inline-chord-77">E</b>
Nele está gravado só você e eu

[Primeira Parte]

</div><div class="kvMV"> <b data-chord-name="E" data-chord-index="78" data-chord-scope-id="inline-chord-78">E</b>                       <b data-chord-name="Bm7" data-chord-index="79" data-chord-scope-id="inline-chord-79">Bm7</b>
Logo, logo, assim que puder

Vou telefonar
</div><div class="kvMV"><b data-chord-name="A" data-chord-index="80" data-chord-scope-id="inline-chord-80">A</b>               <b data-chord-name="Am" data-chord-index="81" data-chord-scope-id="inline-chord-81">Am</b>  <b data-chord-name="E" data-chord-index="82" data-chord-scope-id="inline-chord-82">E</b>
  Por enquanto tá doendo

E quando a saudade
</div><div class="kvMV">    <b data-chord-name="Bm7" data-chord-index="83" data-chord-scope-id="inline-chord-83">Bm7</b>
Quiser me deixar cantar
</div><div class="kvMV"><b data-chord-name="A" data-chord-index="84" data-chord-scope-id="inline-chord-84">A</b>                   <b data-chord-name="Am" data-chord-index="85" data-chord-scope-id="inline-chord-85">Am</b>     <b data-chord-name="E" data-chord-index="86" data-chord-scope-id="inline-chord-86">E</b>
  Vão saber quem andei sofrendo

</div><div class="kvMV">                    <b data-chord-name="B" data-chord-index="87" data-chord-scope-id="inline-chord-87">B</b>
E que agora, longe de mim
</div><div class="kvMV">              <b data-chord-name="A" data-chord-index="88" data-chord-scope-id="inline-chord-88">A</b>             <b data-chord-name="E" data-chord-index="89" data-chord-scope-id="inline-chord-89">E</b>
Você possa enfim ter felicidade
</div><div class="kvMV">                        <b data-chord-name="B" data-chord-index="90" data-chord-scope-id="inline-chord-90">B</b>
Nem que faça um tempo ruim
</div><div class="kvMV">                <b data-chord-name="A" data-chord-index="91" data-chord-scope-id="inline-chord-91">A</b>
Não se sinta assim
</div><div class="kvMV">           <b data-chord-name="E" data-chord-index="92" data-chord-scope-id="inline-chord-92">E</b>
Só pela metade
</div><div class="kvMV">                      <b data-chord-name="Bm7" data-chord-index="93" data-chord-scope-id="inline-chord-93">Bm7</b>
Ontem demorei pra dormir

Tava assim, sei lá
</div><div class="kvMV"><b data-chord-name="A" data-chord-index="94" data-chord-scope-id="inline-chord-94">A</b>             <b data-chord-name="Am" data-chord-index="95" data-chord-scope-id="inline-chord-95">Am</b>      <b data-chord-name="E" data-chord-index="96" data-chord-scope-id="inline-chord-96">E</b>
  Meio passional por dentro
</div><div class="kvMV">                          <b data-chord-name="Bm7" data-chord-index="97" data-chord-scope-id="inline-chord-97">Bm7</b>
Se eu tivesse o dom de fugir

Pra qualquer lugar
</div><div class="kvMV"><b data-chord-name="A" data-chord-index="98" data-chord-scope-id="inline-chord-98">A</b>              <b data-chord-name="Am" data-chord-index="99" data-chord-scope-id="inline-chord-99">Am</b>    <b data-chord-name="E" data-chord-index="100" data-chord-scope-id="inline-chord-100">E</b>
  Ia feito um pé de vento
</div><div class="kvMV">                       <b data-chord-name="B" data-chord-index="101" data-chord-scope-id="inline-chord-101">B</b>
Sem pensar no que aconteceu
</div><div class="kvMV">             <b data-chord-name="A" data-chord-index="102" data-chord-scope-id="inline-chord-102">A</b>
Nada nada é meu, nem meu
</div><div class="kvMV">            <b data-chord-name="E" data-chord-index="103" data-chord-scope-id="inline-chord-103">E</b>
Nem o pensamento
</div><div class="kvMV">                         <b data-chord-name="B" data-chord-index="104" data-chord-scope-id="inline-chord-104">B</b>
Por falar em nada que é meu
</div><div class="kvMV">              <b data-chord-name="A" data-chord-index="105" data-chord-scope-id="inline-chord-105">A</b>                 <b data-chord-name="E" data-chord-index="106" data-chord-scope-id="inline-chord-106">E</b>
Encontrei o anel que você esqueceu

[Refrão]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Variação]
Parte 1 de 4
<b data-chord-name="E" data-chord-index="107" data-chord-scope-id="inline-chord-107">E</b>                           <b data-chord-name="Am6" data-chord-index="108" data-chord-scope-id="inline-chord-108">Am6</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--5-----------------| 
G|---1---1--1--1--1----1--5-----------------| 
D|-------2--2--2-------2--4-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 2 de 4
   <b data-chord-name="Am6" data-chord-index="109" data-chord-scope-id="inline-chord-109">Am6</b>                    <b data-chord-name="E" data-chord-index="110" data-chord-scope-id="inline-chord-110">E</b>
E|------------------------------------------| 
B|---5---5--5--5--5----5--0-----------------| 
G|---5---4--5--5--5----5--1-----------------| 
D|---4---4--4--4--4----4--2-----------------| 
A|-0-----------0----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 3 de 4
<b data-chord-name="E" data-chord-index="111" data-chord-scope-id="inline-chord-111">E</b>                           <b data-chord-name="Am6" data-chord-index="112" data-chord-scope-id="inline-chord-112">Am6</b>
E|---0------------0-------------------------| 
B|---0---0--0--0--0----0--5-----------------| 
G|---1---1--1--1--1----1--5-----------------| 
D|-------2--2--2-------2--4-----------------| 
A|-2-----------2----------------------------| 
E|-------0-----------0----------------------| 
</span>
<span class="tab">Parte 4 de 4
   <b data-chord-name="Am6" data-chord-index="113" data-chord-scope-id="inline-chord-113">Am6</b>                    <b data-chord-name="E" data-chord-index="114" data-chord-scope-id="inline-chord-114">E</b>
E|------------------------------------------| 
B|---5---5--5--5--5----5--0-----------------| 
G|---5---4--5--5--5----5--1-----------------| 
D|---4---4--4--4--4----4--2-----------------| 
A|-0-----------0----------------------------| 
E|-------0-----------0----------------------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="E" data-chord-index="115" data-chord-scope-id="inline-chord-115">E</b>
Aí foi que o barraco desabou
</div><div class="kvMV"> <b data-chord-name="B" data-chord-index="116" data-chord-scope-id="inline-chord-116">B</b>
Nessa que meu barco se perdeu
</div><div class="kvMV"> <b data-chord-name="A" data-chord-index="117" data-chord-scope-id="inline-chord-117">A</b>                 <b data-chord-name="Am/C" data-chord-index="118" data-chord-scope-id="inline-chord-118">Am/C</b>     <b data-chord-name="E" data-chord-index="119" data-chord-scope-id="inline-chord-119">E</b>
Nele está gravado só você e eu


Aí foi que o barraco desabou
</div><div class="kvMV"> <b data-chord-name="B" data-chord-index="120" data-chord-scope-id="inline-chord-120">B</b>
Nessa que meu barco se perdeu
</div><div class="kvMV"> <b data-chord-name="A" data-chord-index="121" data-chord-scope-id="inline-chord-121">A</b>                 <b data-chord-name="Am/C" data-chord-index="122" data-chord-scope-id="inline-chord-122">Am/C</b>     <b data-chord-name="E" data-chord-index="123" data-chord-scope-id="inline-chord-123">E</b>
Nele está gravado só você e eu


Aí foi que o barraco desabou
</div><div class="kvMV"> <b data-chord-name="B" data-chord-index="124" data-chord-scope-id="inline-chord-124">B</b>
Nessa que meu barco se perdeu
</div><div class="kvMV"> <b data-chord-name="A" data-chord-index="125" data-chord-scope-id="inline-chord-125">A</b>                 <b data-chord-name="Am/C" data-chord-index="126" data-chord-scope-id="inline-chord-126">Am/C</b>     <b data-chord-name="E" data-chord-index="127" data-chord-scope-id="inline-chord-127">E</b>
Nele está gravado só você e eu


Aí foi que o barraco desabou
</div><div class="kvMV"> <b data-chord-name="B" data-chord-index="128" data-chord-scope-id="inline-chord-128">B</b>
Nessa que meu barco se perdeu
</div><div class="kvMV"> <b data-chord-name="A" data-chord-index="129" data-chord-scope-id="inline-chord-129">A</b>                 <b data-chord-name="Am/C" data-chord-index="130" data-chord-scope-id="inline-chord-130">Am/C</b>     <b data-chord-name="E" data-chord-index="131" data-chord-scope-id="inline-chord-131">E</b>
Nele está gravado só você e eu
</div><div class="kvMV"> <b data-chord-name="Am6" data-chord-index="132" data-chord-scope-id="inline-chord-132">Am6</b>      <b data-chord-name="E" data-chord-index="133" data-chord-scope-id="inline-chord-133">E</b>
Só você e eu
</div><div class="kvMV"> <b data-chord-name="Am6" data-chord-index="134" data-chord-scope-id="inline-chord-134">Am6</b>      <b data-chord-name="E" data-chord-index="135" data-chord-scope-id="inline-chord-135">E</b>
Só você e eu

</div><div class="kvMV">[Final] <b data-chord-name="E" data-chord-index="136" data-chord-scope-id="inline-chord-136">E</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Final]
Parte 1 de 2
  <b data-chord-name="E" data-chord-index="137" data-chord-scope-id="inline-chord-137">E</b>
E|---0------------0-------------------------|    
B|---0---0--0--0--0----0--0-----------------|    
G|---1---1--1--1--1----1--1-----------------| 2x 
D|-------2--2--2-------2--2-----------------|    
A|-2-----------2----------------------------|    
E|-------0-----------0----------------------|    
</span>
<span class="tab">Parte 2 de 2
  <b data-chord-name="E" data-chord-index="138" data-chord-scope-id="inline-chord-138">E</b>
E|---0------------0-------0-----------------| 
B|---0---0--0--0--0----0--0-----------------| 
G|---1---1--1--1--1----1--1-----------------| 
D|-------2--2--2-------2--2-----------------| 
A|-2-----------2----------2-----------------| 
E|-------0-----------0----0-----------------| 
</span>

</div></div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function EuVoceSemprePage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-aragao/eu-voce-sempre/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-aragao"
        songSlug="eu-voce-sempre"
      />
      <FloatingMenu />
    </>
  );
}
