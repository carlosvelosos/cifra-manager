import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/arlindo-cruz/o-meu-lugar/

const cifra = `Arlindo Cruz - O Meu Lugar

<div class="kvMV">[Intro] <b data-chord-name="Am7" data-chord-index="0" data-chord-scope-id="inline-chord-0">Am7</b>  <b data-chord-name="Am6" data-chord-index="1" data-chord-scope-id="inline-chord-1">Am6</b>  <b data-chord-name="Am7" data-chord-index="2" data-chord-scope-id="inline-chord-2">Am7</b>
</div><div class="kvMV">        <b data-chord-name="Dm7" data-chord-index="3" data-chord-scope-id="inline-chord-3">Dm7</b>  <b data-chord-name="G7(4/9)" data-chord-index="4" data-chord-scope-id="inline-chord-4">G7(4/9)</b>  <b data-chord-name="Am7(9)" data-chord-index="5" data-chord-scope-id="inline-chord-5">Am7(9)</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Intro]
   <b data-chord-name="Am7" data-chord-index="6" data-chord-scope-id="inline-chord-6">Am7</b>   <b data-chord-name="Am6" data-chord-index="7" data-chord-scope-id="inline-chord-7">Am6</b>   <b data-chord-name="Am7" data-chord-index="8" data-chord-scope-id="inline-chord-8">Am7</b>    <b data-chord-name="Dm7" data-chord-index="9" data-chord-scope-id="inline-chord-9">Dm7</b>   <b data-chord-name="G7(4/9)" data-chord-index="10" data-chord-scope-id="inline-chord-10">G7(4/9)</b>  <b data-chord-name="Am7(9)" data-chord-index="11" data-chord-scope-id="inline-chord-11">Am7(9)</b>
E|-------------------------------------------0--------| 
B|-5-----5-----5------6-----1--------------0---0------| 
G|-5-----5-----5------5-----2------------5------------| 
D|-5-----4-----5------7-----3----------5--------------| 
A|-0-----0-----0------5--------------0----------------| 
E|--------------------------3-------------------------| 
</span>
<span class="tab">[Tab - Solo]
Parte 1 de 2
E|-10/12-8---------7-8---7h8-7-8-------5-7h8-7--------| 
B|---------10-9-10---------------7h8-6---------8------| 
G|----------------------------------------------------| 
D|----------------------------------------------------| 
A|----------------------------------------------------| 
E|----------------------------------------------------| 
</span>
<span class="tab">Parte 2 de 2
E|-7h8-7--10-8-12-------------------------------------| 
B|-----------------10/12------------------------------| 
G|----------------------------------------------------| 
D|----------------------------------------------------| 
A|----------------------------------------------------| 
E|----------------------------------------------------| 
</span></div>
[Primeira Parte]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Primeira Parte]
Parte 1 de 10
   <b data-chord-name="Am7(11)" data-chord-index="12" data-chord-scope-id="inline-chord-12">Am7(11)</b>      <b data-chord-name="D7(9)" data-chord-index="13" data-chord-scope-id="inline-chord-13">D7(9)</b>
E|------------------------------------------| 
B|-------3------------5------/5-------------| 
G|-----5---5--------5---5----/5-------------| 
D|---5-------5----4----------/4-------------| 
A|-0------------5------------/5-------------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 2 de 10
   <b data-chord-name="Dm7(9)" data-chord-index="14" data-chord-scope-id="inline-chord-14">Dm7(9)</b>   <b data-chord-name="G7(4/9)" data-chord-index="15" data-chord-scope-id="inline-chord-15">G7(4/9)</b>  <b data-chord-name="C6" data-chord-index="16" data-chord-scope-id="inline-chord-16">C6</b>        <b data-chord-name="Bm7" data-chord-index="17" data-chord-scope-id="inline-chord-17">Bm7</b>   <b data-chord-name="E7(9-)" data-chord-index="18" data-chord-scope-id="inline-chord-18">E7(9-)</b>
E|-------------------------0---2-----1------| 
B|-------5--------1------------3-----3------| 
G|-----5--------2--------2-----2--2--1--1---| 
D|---3--------3--------2--------------------| 
A|-5-----------------3---------2------------| 
E|----------3------------------------0------| 
</span>
<span class="tab">Parte 3 de 10
   <b data-chord-name="Am7" data-chord-index="19" data-chord-scope-id="inline-chord-19">Am7</b>         <b data-chord-name="Am7/G" data-chord-index="20" data-chord-scope-id="inline-chord-20">Am7/G</b>       <b data-chord-name="D7(9)" data-chord-index="21" data-chord-scope-id="inline-chord-21">D7(9)</b>
E|----0------------0------------------------| 
B|-1--1--1--1--1---1----1--5----------------| 
G|-0--0--0--0--0---0----0--5----------------| 
D|-2--2--2--2--2--------2--4----------------| 
A|-0----------------------------------------| 
E|-------0-----3------3---------------------| 
</span>
<span class="tab">Parte 4 de 10
                           <b data-chord-name="Dm7(9)" data-chord-index="22" data-chord-scope-id="inline-chord-22">Dm7(9)</b>
E|------------------------------------------| 
B|---5---5--5--5-5--5---5--5---5---5--5-----| 
G|---5---5--5--5-5--5---5--5---5---5--5-----| 
D|---4---4--4--4-4--4---4--3---3---3--3-----| 
A|-5-----------5------5------5--------------| 
E|-------5-------------------------5--------| 
</span>
<span class="tab">Parte 5 de 10
   <b data-chord-name="G7(4/9)" data-chord-index="23" data-chord-scope-id="inline-chord-23">G7(4/9)</b>    <b data-chord-name="Gm7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Gm7</b>           <b data-chord-name="C7(9)" data-chord-index="25" data-chord-scope-id="inline-chord-25">C7(9)</b>        <b data-chord-name="Fm7" data-chord-index="26" data-chord-scope-id="inline-chord-26">Fm7</b>
E|----------------3-------------------------| 
B|-1--1----1--3---3---3--3--3-3--3---3---1--| 
G|-2--2----2--3---3---3--3--3-3--3---3---1--| 
D|-3--3----3--3-------3--3--2-2--2---2---1--| 
A|--------------------------3---------------| 
E|-3-----3------3-----3------------3--------| 
</span>
<span class="tab">Parte 6 de 10
               <b data-chord-name="Fm7(9)" data-chord-index="27" data-chord-scope-id="inline-chord-27">Fm7(9)</b>     <b data-chord-name="C/E" data-chord-index="28" data-chord-scope-id="inline-chord-28">C/E</b>        <b data-chord-name="Am" data-chord-index="29" data-chord-scope-id="inline-chord-29">Am</b>
E|---1---------3--3----3--3---3---3--5------| 
B|---1---1--1--4--4----4--1---1---1--5------| 
G|---1---1--1--1--1----1--0---0---0--5------| 
D|-------1--1-------------------------------| 
A|------------------------------------------| 
E|-1-----1-----1-----1------0-----0---------| 
</span>
<span class="tab">Parte 7 de 10
                <b data-chord-name="D7(9)" data-chord-index="30" data-chord-scope-id="inline-chord-30">D7(9)</b>                     <b data-chord-name="Bm7(5-)" data-chord-index="31" data-chord-scope-id="inline-chord-31">Bm7(5-)</b>
E|---5--5----5------------------------------| 
B|---5--5----5--5---5---5--5--5--5-----5--3-| 
G|---5--5----5--5---5---5--5--5--5-----5--2-| 
D|--------------4---4---4--4--4----4------3-| 
A|-0-------0------5-----------5-------------| 
E|----------------------5------------5------| 
</span>
<span class="tab">Parte 8 de 10
               <b data-chord-name="E7(13-)" data-chord-index="32" data-chord-scope-id="inline-chord-32">E7(13-)</b>     <b data-chord-name="Am7" data-chord-index="33" data-chord-scope-id="inline-chord-33">Am7</b>
E|-----------------------------0------------| 
B|---3---3--3--1-1--1---1--1---1---1--1-----| 
G|---2---2--2--1-1--1---1--0---0---0--0-----| 
D|---3---3--3--0-0--0---0--2-------2--2-----| 
A|-2-----2-------------------0--------------| 
E|-------------0------0------------0--------| 
</span>
<span class="tab">Parte 9 de 10
                <b data-chord-name="D7(9)" data-chord-index="34" data-chord-scope-id="inline-chord-34">D7(9)</b>                     <b data-chord-name="Dm7(9)" data-chord-index="35" data-chord-scope-id="inline-chord-35">Dm7(9)</b>
E|----0-------------------------------------| 
B|-1--1------1--5---5---5--5--5--5-----5--5-| 
G|-0----0----0--5---5---5--5--5--5-----5--5-| 
D|-2------------4---4---4--4--4----4------3-| 
A|-0--------------5-----------5-------------| 
E|--------0-------------5------------5------| 
</span>
<span class="tab">Parte 10 de 10
               <b data-chord-name="G7(4/9)" data-chord-index="36" data-chord-scope-id="inline-chord-36">G7(4/9)</b>
E|------------------------------------------| 
B|---5---5--5--1----------------------------| 
G|---5---5--5--2----------------------------| 
D|---3---3--3--3----------------------------| 
A|-5----------------------------------------| 
E|-------5-----3----------------------------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="Am7(11)" data-chord-index="37" data-chord-scope-id="inline-chord-37">Am7(11)</b>                    <b data-chord-name="D7(9)" data-chord-index="38" data-chord-scope-id="inline-chord-38">D7(9)</b>
O meu lugar é caminho de Ogum e Iansã
</div><div class="kvMV">               <b data-chord-name="Dm7(9)" data-chord-index="39" data-chord-scope-id="inline-chord-39">Dm7(9)</b>     <b data-chord-name="G7(4/9)" data-chord-index="40" data-chord-scope-id="inline-chord-40">G7(4/9)</b>
Lá tem samba até de manhã
</div><div class="kvMV">              <b data-chord-name="C6" data-chord-index="41" data-chord-scope-id="inline-chord-41">C6</b>        <b data-chord-name="Bm7" data-chord-index="42" data-chord-scope-id="inline-chord-42">Bm7</b>  <b data-chord-name="E7(9-)" data-chord-index="43" data-chord-scope-id="inline-chord-43">E7(9-)</b>
Uma ginga em cada andar

</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="44" data-chord-scope-id="inline-chord-44">Am7</b>         <b data-chord-name="Am7/G" data-chord-index="45" data-chord-scope-id="inline-chord-45">Am7/G</b>
O meu lugar
</div><div class="kvMV">              <b data-chord-name="D7(9)" data-chord-index="46" data-chord-scope-id="inline-chord-46">D7(9)</b>
É cercado de luta e suor
</div><div class="kvMV">               <b data-chord-name="Dm7(9)" data-chord-index="47" data-chord-scope-id="inline-chord-47">Dm7(9)</b>      <b data-chord-name="G7(4/9)" data-chord-index="48" data-chord-scope-id="inline-chord-48">G7(4/9)</b>
Esperança num mundo melhor
</div><div class="kvMV">            <b data-chord-name="Gm7" data-chord-index="49" data-chord-scope-id="inline-chord-49">Gm7</b>         <b data-chord-name="C7(9)" data-chord-index="50" data-chord-scope-id="inline-chord-50">C7(9)</b>
E cerveja pra comemorar

</div><div class="kvMV"><b data-chord-name="Fm7" data-chord-index="51" data-chord-scope-id="inline-chord-51">Fm7</b>         <b data-chord-name="Fm7(9)" data-chord-index="52" data-chord-scope-id="inline-chord-52">Fm7(9)</b>
O meu lugar        tem seus mitos
</div><div class="kvMV">   <b data-chord-name="C/E" data-chord-index="53" data-chord-scope-id="inline-chord-53">C/E</b>         <b data-chord-name="Am" data-chord-index="54" data-chord-scope-id="inline-chord-54">Am</b>
E seres de luz
</div><div class="kvMV">               <b data-chord-name="D7(9)" data-chord-index="55" data-chord-scope-id="inline-chord-55">D7(9)</b>
É bem perto de Osvaldo Cruz, Cascadura
</div><div class="kvMV">     <b data-chord-name="Bm7(5-)" data-chord-index="56" data-chord-scope-id="inline-chord-56">Bm7(5-)</b>     <b data-chord-name="E7(13-)" data-chord-index="57" data-chord-scope-id="inline-chord-57">E7(13-)</b>
Vaz Lobo e Irajá
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="58" data-chord-scope-id="inline-chord-58">Am7</b>                       <b data-chord-name="D7(9)" data-chord-index="59" data-chord-scope-id="inline-chord-59">D7(9)</b>
O meu lugar é sorriso, é paz e prazer
</div><div class="kvMV">              <b data-chord-name="Dm7(9)" data-chord-index="60" data-chord-scope-id="inline-chord-60">Dm7(9)</b>    <b data-chord-name="G7(4/9)" data-chord-index="61" data-chord-scope-id="inline-chord-61">G7(4/9)</b>
O seu nome é doce dizer

[Refrão]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Refrão]
Parte 1 de 3
   <b data-chord-name="C6(9)" data-chord-index="62" data-chord-scope-id="inline-chord-62">C6(9)</b>       <b data-chord-name="Ebº" data-chord-index="63" data-chord-scope-id="inline-chord-63">Ebº</b>        <b data-chord-name="Dm7" data-chord-index="64" data-chord-scope-id="inline-chord-64">Dm7</b>
E|-------------2---2---2--1---1---1--1------| 
B|-3--3--3--3--1---1---1--1---1---1--1------| 
G|-2--2--2--2--2---2---2--2---2---2--2------| 
D|-2--2--2--2--1-----1------0---------------| 
A|-3-----3------------------------0---------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 2 de 3
   <b data-chord-name="G7(4/9)" data-chord-index="65" data-chord-scope-id="inline-chord-65">G7(4/9)</b>     <b data-chord-name="C6(9)" data-chord-index="66" data-chord-scope-id="inline-chord-66">C6(9)</b>         <b data-chord-name="Ebº" data-chord-index="67" data-chord-scope-id="inline-chord-67">Ebº</b>        <b data-chord-name="Dm7" data-chord-index="68" data-chord-scope-id="inline-chord-68">Dm7</b>
E|---------------------------2---2---2--1---| 
B|-1--1-----1--3---3---3--3--1---1---1--1---| 
G|-2--2-----2--2---2---2--2--2---2---2--2---| 
D|-3----3------2---2---2--2--1-----1--------| 
A|---------------3--------------------------| 
E|-3------3------------3--------------------| 
</span>
<span class="tab">Parte 3 de 3
               <b data-chord-name="G7(4/9)" data-chord-index="69" data-chord-scope-id="inline-chord-69">G7(4/9)</b>  <b data-chord-name="E7(9-)" data-chord-index="70" data-chord-scope-id="inline-chord-70">E7(9-)</b>
E|---1---1--1-------------------------------| 
B|---1---1--1--1--1-------3-----------------| 
G|---2---2--2--2--2-------1-----------------| 
D|-0-----------3----3-----0-----------------| 
A|-------0----------------------------------| 
E|-------------3--------0-------------------| 
</span></div>
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="71" data-chord-scope-id="inline-chord-71">C6(9)</b>  <b data-chord-name="Ebº" data-chord-index="72" data-chord-scope-id="inline-chord-72">Ebº</b>  <b data-chord-name="Dm7" data-chord-index="73" data-chord-scope-id="inline-chord-73">Dm7</b>  <b data-chord-name="G7(4/9)" data-chord-index="74" data-chord-scope-id="inline-chord-74">G7(4/9)</b>
Madureira,    lá laiá
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="75" data-chord-scope-id="inline-chord-75">C6(9)</b>  <b data-chord-name="Ebº" data-chord-index="76" data-chord-scope-id="inline-chord-76">Ebº</b>   <b data-chord-name="Dm7" data-chord-index="77" data-chord-scope-id="inline-chord-77">Dm7</b>
Madureira,    lá  laiá

</div><div class="kvMV">( <b data-chord-name="G7(4/9)" data-chord-index="78" data-chord-scope-id="inline-chord-78">G7(4/9)</b>  <b data-chord-name="E7(9-)" data-chord-index="79" data-chord-scope-id="inline-chord-79">E7(9-)</b> )

[Primeira Parte]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Primeira Parte - Variação]
Parte 1 de 11
   <b data-chord-name="Am7(11)" data-chord-index="80" data-chord-scope-id="inline-chord-80">Am7(11)</b>                 <b data-chord-name="D7(9)" data-chord-index="81" data-chord-scope-id="inline-chord-81">D7(9)</b>
E|------------------------------------------| 
B|-3--3--3--3--3--3-----3--5---5---5--5-----| 
G|-5--5--5--5--5--5-----5--5---5---5--5-----| 
D|-5--5--5--5--5----5------4---4---4--4-----| 
A|-0-----------0-------------5--------------| 
E|-------0------------0------------5--------| 
</span>
<span class="tab">Parte 2 de 11
               <b data-chord-name="Dm7(9)" data-chord-index="82" data-chord-scope-id="inline-chord-82">Dm7(9)</b>        <b data-chord-name="G7(4/9)" data-chord-index="83" data-chord-scope-id="inline-chord-83">G7(4/9)</b>     <b data-chord-name="C6(9)" data-chord-index="84" data-chord-scope-id="inline-chord-84">C6(9)</b>
E|------------------------------------------| 
B|-5--5-----5--5---5---5--5--1--1-----1--3--| 
G|-5--5-----5--5---5---5--5--2--2-----2--2--| 
D|-4----4------3---3---3--3--3----3------2--| 
A|-5-------------5--------------------------| 
E|--------5------------5-----3------3-------| 
</span>
<span class="tab">Parte 3 de 11
               <b data-chord-name="Bm7" data-chord-index="85" data-chord-scope-id="inline-chord-85">Bm7</b>   <b data-chord-name="E7(9-)" data-chord-index="86" data-chord-scope-id="inline-chord-86">E7(9-)</b>
E|-------------2-----1----------------------| 
B|---3---3--3--3-----3----------------------| 
G|---2---2--2--2--2--1--1-------------------| 
D|---2---2--2-------------------------------| 
A|-3-----------2----------------------------| 
E|-------3-----------0----------------------| 
</span>
<span class="tab">Parte 4 de 11
   <b data-chord-name="Am7" data-chord-index="87" data-chord-scope-id="inline-chord-87">Am7</b>         <b data-chord-name="Am7/G" data-chord-index="88" data-chord-scope-id="inline-chord-88">Am7/G</b>       <b data-chord-name="D7(9)" data-chord-index="89" data-chord-scope-id="inline-chord-89">D7(9)</b>
E|----0------------0------------------------| 
B|-1--1--1--1--1---1----1--5----------------| 
G|-0--0--0--0--0---0----0--5----------------| 
D|-2--2--2--2--2--------2--4----------------| 
A|-0----------------------------------------| 
E|-------0-----3------3---------------------| 
</span>
<span class="tab">Parte 5 de 11
                           <b data-chord-name="Dm7(9)" data-chord-index="90" data-chord-scope-id="inline-chord-90">Dm7(9)</b>
E|------------------------------------------| 
B|---5---5--5--5-5--5---5--5---5---5--5-----| 
G|---5---5--5--5-5--5---5--5---5---5--5-----| 
D|---4---4--4--4-4--4---4--3---3---3--3-----| 
A|-5-----------5------5------5--------------| 
E|-------5-------------------------5--------| 
</span>
<span class="tab">Parte 6 de 11
   <b data-chord-name="G7(4/9)" data-chord-index="91" data-chord-scope-id="inline-chord-91">G7(4/9)</b>    <b data-chord-name="Gm7" data-chord-index="92" data-chord-scope-id="inline-chord-92">Gm7</b>           <b data-chord-name="C7(9)" data-chord-index="93" data-chord-scope-id="inline-chord-93">C7(9)</b>        <b data-chord-name="Fm7" data-chord-index="94" data-chord-scope-id="inline-chord-94">Fm7</b>
E|----------------3-------------------------| 
B|-1--1----1--3---3---3--3--3-3--3---3---1--| 
G|-2--2----2--3---3---3--3--3-3--3---3---1--| 
D|-3--3----3--3-------3--3--2-2--2---2---1--| 
A|--------------------------3---------------| 
E|-3-----3------3-----3------------3--------| 
</span>
<span class="tab">Parte 7 de 11
               <b data-chord-name="Fm7(9)" data-chord-index="95" data-chord-scope-id="inline-chord-95">Fm7(9)</b>     <b data-chord-name="C/E" data-chord-index="96" data-chord-scope-id="inline-chord-96">C/E</b>        <b data-chord-name="Am" data-chord-index="97" data-chord-scope-id="inline-chord-97">Am</b>
E|---1---------3--3----3--3---3---3--5------| 
B|---1---1--1--4--4----4--1---1---1--5------| 
G|---1---1--1--1--1----1--0---0---0--5------| 
D|-------1--1-------------------------------| 
A|------------------------------------------| 
E|-1-----1-----1-----1------0-----0---------| 
</span>
<span class="tab">Parte 8 de 11
                <b data-chord-name="D7(9)" data-chord-index="98" data-chord-scope-id="inline-chord-98">D7(9)</b>                     <b data-chord-name="Bm7(5-)" data-chord-index="99" data-chord-scope-id="inline-chord-99">Bm7(5-)</b>
E|---5--5----5------------------------------| 
B|---5--5----5--5---5---5--5--5--5-----5--3-| 
G|---5--5----5--5---5---5--5--5--5-----5--2-| 
D|--------------4---4---4--4--4----4------3-| 
A|-0-------0------5-----------5-------------| 
E|----------------------5------------5------| 
</span>
<span class="tab">Parte 9 de 11
               <b data-chord-name="E7(13-)" data-chord-index="100" data-chord-scope-id="inline-chord-100">E7(13-)</b>     <b data-chord-name="Am7" data-chord-index="101" data-chord-scope-id="inline-chord-101">Am7</b>
E|-----------------------------0------------| 
B|---3---3--3--1-1--1---1--1---1---1--1-----| 
G|---2---2--2--1-1--1---1--0---0---0--0-----| 
D|---3---3--3--0-0--0---0--2-------2--2-----| 
A|-2-----2-------------------0--------------| 
E|-------------0------0------------0--------| 
</span></div>
</div><div class="kvMV"><div class="tabs"><span class="tab">Parte 10 de 11
                <b data-chord-name="D7(9)" data-chord-index="102" data-chord-scope-id="inline-chord-102">D7(9)</b>                     <b data-chord-name="Dm7(9)" data-chord-index="103" data-chord-scope-id="inline-chord-103">Dm7(9)</b>
E|----0-------------------------------------| 
B|-1--1------1--5---5---5--5--5--5-----5--5-| 
G|-0----0----0--5---5---5--5--5--5-----5--5-| 
D|-2------------4---4---4--4--4----4------3-| 
A|-0--------------5-----------5-------------| 
E|--------0-------------5------------5------| 
</span>
<span class="tab">Parte 11 de 11
               <b data-chord-name="G7(4/9)" data-chord-index="104" data-chord-scope-id="inline-chord-104">G7(4/9)</b>
E|------------------------------------------| 
B|---5---5--5--1----------------------------| 
G|---5---5--5--2----------------------------| 
D|---3---3--3--3----------------------------| 
A|-5----------------------------------------| 
E|-------5-----3----------------------------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="Am7(11)" data-chord-index="105" data-chord-scope-id="inline-chord-105">Am7(11)</b>                    <b data-chord-name="D7(9)" data-chord-index="106" data-chord-scope-id="inline-chord-106">D7(9)</b>
O meu lugar é caminho de Ogum e Iansã
</div><div class="kvMV">               <b data-chord-name="Dm7(9)" data-chord-index="107" data-chord-scope-id="inline-chord-107">Dm7(9)</b>     <b data-chord-name="G7(4/9)" data-chord-index="108" data-chord-scope-id="inline-chord-108">G7(4/9)</b>
Lá tem samba até de manhã
</div><div class="kvMV">              <b data-chord-name="C6(9)" data-chord-index="109" data-chord-scope-id="inline-chord-109">C6(9)</b>     <b data-chord-name="Bm7" data-chord-index="110" data-chord-scope-id="inline-chord-110">Bm7</b>  <b data-chord-name="E7(9-)" data-chord-index="111" data-chord-scope-id="inline-chord-111">E7(9-)</b>
Uma ginga em cada andar

</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="112" data-chord-scope-id="inline-chord-112">Am7</b>         <b data-chord-name="Am7/G" data-chord-index="113" data-chord-scope-id="inline-chord-113">Am7/G</b>
O meu lugar
</div><div class="kvMV">              <b data-chord-name="D7(9)" data-chord-index="114" data-chord-scope-id="inline-chord-114">D7(9)</b>
É cercado de luta e suor
</div><div class="kvMV">               <b data-chord-name="Dm7(9)" data-chord-index="115" data-chord-scope-id="inline-chord-115">Dm7(9)</b>      <b data-chord-name="G7(4/9)" data-chord-index="116" data-chord-scope-id="inline-chord-116">G7(4/9)</b>
Esperança num mundo melhor
</div><div class="kvMV">            <b data-chord-name="Gm7" data-chord-index="117" data-chord-scope-id="inline-chord-117">Gm7</b>         <b data-chord-name="C7(9)" data-chord-index="118" data-chord-scope-id="inline-chord-118">C7(9)</b>
E cerveja pra comemorar

</div><div class="kvMV"><b data-chord-name="Fm7" data-chord-index="119" data-chord-scope-id="inline-chord-119">Fm7</b>         <b data-chord-name="Fm7(9)" data-chord-index="120" data-chord-scope-id="inline-chord-120">Fm7(9)</b>
O meu lugar        tem seus mitos
</div><div class="kvMV">   <b data-chord-name="C/E" data-chord-index="121" data-chord-scope-id="inline-chord-121">C/E</b>         <b data-chord-name="Am" data-chord-index="122" data-chord-scope-id="inline-chord-122">Am</b>
E seres de luz
</div><div class="kvMV">               <b data-chord-name="D7(9)" data-chord-index="123" data-chord-scope-id="inline-chord-123">D7(9)</b>
É bem perto de Osvaldo Cruz, Cascadura
</div><div class="kvMV">     <b data-chord-name="Bm7(5-)" data-chord-index="124" data-chord-scope-id="inline-chord-124">Bm7(5-)</b>     <b data-chord-name="E7(13-)" data-chord-index="125" data-chord-scope-id="inline-chord-125">E7(13-)</b>
Vaz Lobo e Irajá
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="126" data-chord-scope-id="inline-chord-126">Am7</b>                       <b data-chord-name="D7(9)" data-chord-index="127" data-chord-scope-id="inline-chord-127">D7(9)</b>
O meu lugar é sorriso, é paz e prazer
</div><div class="kvMV">              <b data-chord-name="Dm7(9)" data-chord-index="128" data-chord-scope-id="inline-chord-128">Dm7(9)</b>    <b data-chord-name="G7(4/9)" data-chord-index="129" data-chord-scope-id="inline-chord-129">G7(4/9)</b>
O seu nome é doce dizer

[Segundo Refrão]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Segundo Refrão]
Parte 1 de 3
   <b data-chord-name="C6(9)" data-chord-index="130" data-chord-scope-id="inline-chord-130">C6(9)</b>       <b data-chord-name="Ebº" data-chord-index="131" data-chord-scope-id="inline-chord-131">Ebº</b>        <b data-chord-name="Dm7" data-chord-index="132" data-chord-scope-id="inline-chord-132">Dm7</b>
E|-------------2---2---2--1---1---1--1------| 
B|-3--3--3--3--1---1---1--1---1---1--1------| 
G|-2--2--2--2--2---2---2--2---2---2--2------| 
D|-2--2--2--2--1-----1------0---------------| 
A|-3-----3------------------------0---------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 2 de 3
   <b data-chord-name="G7(4/9)" data-chord-index="133" data-chord-scope-id="inline-chord-133">G7(4/9)</b>     <b data-chord-name="C6(9)" data-chord-index="134" data-chord-scope-id="inline-chord-134">C6(9)</b>         <b data-chord-name="Ebº" data-chord-index="135" data-chord-scope-id="inline-chord-135">Ebº</b>        <b data-chord-name="Dm7" data-chord-index="136" data-chord-scope-id="inline-chord-136">Dm7</b>
E|---------------------------2---2---2--1---| 
B|-1--1-----1--3---3---3--3--1---1---1--1---| 
G|-2--2-----2--2---2---2--2--2---2---2--2---| 
D|-3----3------2---2---2--2--1-----1--------| 
A|---------------3--------------------------| 
E|-3------3------------3--------------------| 
</span>
<span class="tab">Parte 3 de 3
         <b data-chord-name="Dm7/C" data-chord-index="137" data-chord-scope-id="inline-chord-137">Dm7/C</b> <b data-chord-name="Bm7(5-)" data-chord-index="138" data-chord-scope-id="inline-chord-138">Bm7(5-)</b>  <b data-chord-name="E7(9-)" data-chord-index="139" data-chord-scope-id="inline-chord-139">E7(9-)</b> <b data-chord-name="Am7" data-chord-index="140" data-chord-scope-id="inline-chord-140">Am7</b>
E|---1---1--1-------------------------------| 
B|---1---1--1--3--3--------3---1------------| 
G|---2---2--2--2--2--------1---0------------| 
D|-0-----------3----3------0---2------------| 
A|-------3-----2----------------------------| 
E|----------------------0-------------------| 
</span></div>
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="141" data-chord-scope-id="inline-chord-141">C6(9)</b>  <b data-chord-name="Ebº" data-chord-index="142" data-chord-scope-id="inline-chord-142">Ebº</b>  <b data-chord-name="Dm7" data-chord-index="143" data-chord-scope-id="inline-chord-143">Dm7</b>  <b data-chord-name="G7(4/9)" data-chord-index="144" data-chord-scope-id="inline-chord-144">G7(4/9)</b>
Madureira,    lá laiá
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="145" data-chord-scope-id="inline-chord-145">C6(9)</b>  <b data-chord-name="Ebº" data-chord-index="146" data-chord-scope-id="inline-chord-146">Ebº</b>   <b data-chord-name="Dm7" data-chord-index="147" data-chord-scope-id="inline-chord-147">Dm7</b>  <b data-chord-name="Dm7/C" data-chord-index="148" data-chord-scope-id="inline-chord-148">Dm7/C</b>
Madureira,    lá  laiá

</div><div class="kvMV">( <b data-chord-name="Bm7(5-)" data-chord-index="149" data-chord-scope-id="inline-chord-149">Bm7(5-)</b>  <b data-chord-name="E7(9-)" data-chord-index="150" data-chord-scope-id="inline-chord-150">E7(9-)</b> )

[Segunda Parte]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Segunda Parte]
Parte 1 de 11
                           <b data-chord-name="Em7" data-chord-index="151" data-chord-scope-id="inline-chord-151">Em7</b>
E|---0------------0------------0------------| 
B|---1---1--1--1--1-----1--3---3---3--3-----| 
G|---0---0--0--0----0---0--0---0---0--0-----| 
D|-------2--2--2-----------2-------2--2-----| 
A|-0-----------0-------------------2--------| 
E|-------0------------0------0--------------| 
</span>
<span class="tab">Parte 2 de 11
               <b data-chord-name="Bm7(5-)" data-chord-index="152" data-chord-scope-id="inline-chord-152">Bm7(5-)</b>       <b data-chord-name="E7(13-)" data-chord-index="153" data-chord-scope-id="inline-chord-153">E7(13-)</b>     <b data-chord-name="Am7" data-chord-index="154" data-chord-scope-id="inline-chord-154">Am7</b>
E|----0-------------------------------------| 
B|-3--3-----3--3---3---3--3--1--1-----1--1--| 
G|-0----0---0--2---2---2--2--1--1-----1--0--| 
D|-2-----------3---3---3--3--0----0------2--| 
A|---------------2-----2--------------------| 
E|-0------0------------------0------0-------| 
</span>
<span class="tab">Parte 3 de 11
              <b data-chord-name="B7(13)" data-chord-index="155" data-chord-scope-id="inline-chord-155">B7(13)</b>  <b data-chord-name="E7(9+)" data-chord-index="156" data-chord-scope-id="inline-chord-156">E7(9+)</b> 
E|---0--------4-------3---------------------| 
B|---1--1--1--4-------3---------------------| 
G|---0--0--0--2---2---1--1------------------| 
D|------2--2--------------------------------| 
A|-0----------2-----------------------------| 
E|------0-------------0---------------------| 
</span>
<span class="tab">Parte 4 de 11
   <b data-chord-name="Am7" data-chord-index="157" data-chord-scope-id="inline-chord-157">Am7</b>                      <b data-chord-name="Em7" data-chord-index="158" data-chord-scope-id="inline-chord-158">Em7</b>
E|----0------------0------------0-----------| 
B|-1--1---1--1--1--1-----1--3---3---3--3----| 
G|-0--0---0--0--0----0---0--0---0---0--0----| 
D|-2------2--2--2-----------2-------2--2----| 
A|-0------------0-------------------2-------| 
E|--------0------------0------0-------------| 
</span>
<span class="tab">Parte 5 de 11 
               <b data-chord-name="B7(4)" data-chord-index="159" data-chord-scope-id="inline-chord-159">B7(4)</b>         <b data-chord-name="B7" data-chord-index="160" data-chord-scope-id="inline-chord-160">B7</b>          <b data-chord-name="E7M" data-chord-index="161" data-chord-scope-id="inline-chord-161">E7M</b>
E|----0------------2------------------------| 
B|-3--3-----3--5---5---5--5--4--4-----4--0--| 
G|-0----0---0--2---2---2--2--2--2-----2--1--| 
D|-2-----------4-------4--4--4----4------1--| 
A|---------------2-----------2--------------| 
E|-0------0------------2------------2-------| 
</span>
<span class="tab">Parte 6 de 11 
         <b data-chord-name="E7M(13)" data-chord-index="162" data-chord-scope-id="inline-chord-162">E7M(13)</b>  <b data-chord-name="Bm7" data-chord-index="163" data-chord-scope-id="inline-chord-163">Bm7</b>   <b data-chord-name="E7" data-chord-index="164" data-chord-scope-id="inline-chord-164">E7</b>
E|----------------------0-------------------| 
B|---0---2--------3-----0-------------------| 
G|---1---1--------2-----1--1----------------| 
D|---1-------1----4--4----------------------| 
A|----------------2-------------------------| 
E|-0-----0--------------0-------------------| 
</span>
<span class="tab">Parte 7 de 11
   <b data-chord-name="A7M" data-chord-index="165" data-chord-scope-id="inline-chord-165">A7M</b>                     <b data-chord-name="C#7" data-chord-index="166" data-chord-scope-id="inline-chord-166">C#7</b>
E|----0-----------0-------------------------| 
B|-2--2--2--2--2--2-----2--2---2---2--2-----| 
G|-1--1--1--1--1--------1--4---4---4--4-----| 
D|-2-----2--2--2----2------3---3---3--3-----| 
A|-0-----------0-------------4--------------| 
E|-------0------------0------------4--------| 
</span>
<span class="tab">Parte 8 de 11
               <b data-chord-name="D6(9)" data-chord-index="167" data-chord-scope-id="inline-chord-167">D6(9)</b>         <b data-chord-name="E7" data-chord-index="168" data-chord-scope-id="inline-chord-168">E7</b>          <b data-chord-name="A7M" data-chord-index="169" data-chord-scope-id="inline-chord-169">A7M</b>
E|------------------------------------------| 
B|-2--2-----2--5---5---5--5--3--3-----3--2--| 
G|-4--4-----4--4---4---4--4--1--1-----1--1--| 
D|-3----3------4---4---4--4--0----0------2--| 
A|-4-------------5--------------------------| 
E|--------4------------5-----0------0-------| 
</span>
<span class="tab">Parte 9 de 11
               <b data-chord-name="Em7" data-chord-index="170" data-chord-scope-id="inline-chord-170">Em7</b>    <b data-chord-name="A7" data-chord-index="171" data-chord-scope-id="inline-chord-171">A7</b>    <b data-chord-name="Dm7" data-chord-index="172" data-chord-scope-id="inline-chord-172">Dm7</b>
E|---0----------------------1--1--1--1------| 
B|---2---2--2--3--3-----2---2--2--2--2------| 
G|---1---1--1--0--0-----0---2--2--2--2------| 
D|-------2--2--2----2---2---0---------------| 
A|-0------------------0-----------0---------| 
E|-------0-----0----------------------------| 
</span>
<span class="tab">Parte 10 de 11 
   <b data-chord-name="Dm7/F" data-chord-index="173" data-chord-scope-id="inline-chord-173">Dm7/F</b>        <b data-chord-name="Am7" data-chord-index="174" data-chord-scope-id="inline-chord-174">Am7</b>           <b data-chord-name="Am6" data-chord-index="175" data-chord-scope-id="inline-chord-175">Am6</b>         <b data-chord-name="Dm7(9)" data-chord-index="176" data-chord-scope-id="inline-chord-176">Dm7(9)</b>
E|-1---1----1-------0-----------------------| 
B|-1---1----1---1---1---1--1--5--5-----5--5-| 
G|-2---2----2---0---0---0--0--5--5-----5--5-| 
D|-3------3-----2-------2--2--4----4------3-| 
A|----------------0-----------0-------------| 
E|----------------------0------------0------| 
</span>
<span class="tab">Parte 11 de 11
               <b data-chord-name="G7(4/9)" data-chord-index="177" data-chord-scope-id="inline-chord-177">G7(4/9)</b>
E|------------------------------------------| 
B|---5---5--5--1----------------------------| 
G|---5---5--5--2----------------------------| 
D|---3---3--3--3----------------------------| 
A|-5----------------------------------------| 
E|-------5-----3----------------------------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="178" data-chord-scope-id="inline-chord-178">Am7</b>
Ah, que lugar!
</div><div class="kvMV">              <b data-chord-name="Em7" data-chord-index="179" data-chord-scope-id="inline-chord-179">Em7</b>
A saudade me faz relembrar
</div><div class="kvMV">                  <b data-chord-name="Bm7(5-)" data-chord-index="180" data-chord-scope-id="inline-chord-180">Bm7(5-)</b>    <b data-chord-name="E7(13-)" data-chord-index="181" data-chord-scope-id="inline-chord-181">E7(13-)</b>
Os amores que eu tive por lá
</div><div class="kvMV">              <b data-chord-name="Am7" data-chord-index="182" data-chord-scope-id="inline-chord-182">Am7</b>   <b data-chord-name="B7(13)" data-chord-index="183" data-chord-scope-id="inline-chord-183">B7(13)</b>  <b data-chord-name="E7(9+)" data-chord-index="184" data-chord-scope-id="inline-chord-184">E7(9+)</b>
É difícil esquecer
</div><div class="kvMV"> <b data-chord-name="Am7" data-chord-index="185" data-chord-scope-id="inline-chord-185">Am7</b>
Doce lugar
</div><div class="kvMV">                 <b data-chord-name="Em7" data-chord-index="186" data-chord-scope-id="inline-chord-186">Em7</b>
Que é eterno no meu coração
</div><div class="kvMV">                  <b data-chord-name="B7(4)" data-chord-index="187" data-chord-scope-id="inline-chord-187">B7(4)</b>      <b data-chord-name="B7" data-chord-index="188" data-chord-scope-id="inline-chord-188">B7</b>
E aos poetas traz inspiração
</div><div class="kvMV">                   <b data-chord-name="E7M(9)" data-chord-index="189" data-chord-scope-id="inline-chord-189">E7M(9)</b>  <b data-chord-name="E7M(13)" data-chord-index="190" data-chord-scope-id="inline-chord-190">E7M(13)</b>
Pra cantar e escrever

</div><div class="kvMV">( <b data-chord-name="Bm7" data-chord-index="191" data-chord-scope-id="inline-chord-191">Bm7</b>  <b data-chord-name="E7" data-chord-index="192" data-chord-scope-id="inline-chord-192">E7</b> )

</div><div class="kvMV"><b data-chord-name="A7M" data-chord-index="193" data-chord-scope-id="inline-chord-193">A7M</b>
Ai, meu lugar!
</div><div class="kvMV">                    <b data-chord-name="C#7" data-chord-index="194" data-chord-scope-id="inline-chord-194">C#7</b>
Quem não viu Tia Eulália dançar?
</div><div class="kvMV">                <b data-chord-name="D6(9)" data-chord-index="195" data-chord-scope-id="inline-chord-195">D6(9)</b>        <b data-chord-name="E7" data-chord-index="196" data-chord-scope-id="inline-chord-196">E7</b>
Vó Maria, o terreiro benzer?
</div><div class="kvMV">             <b data-chord-name="A7M" data-chord-index="197" data-chord-scope-id="inline-chord-197">A7M</b>                <b data-chord-name="Em7" data-chord-index="198" data-chord-scope-id="inline-chord-198">Em7</b>  <b data-chord-name="A7" data-chord-index="199" data-chord-scope-id="inline-chord-199">A7</b>
E ainda tem jongo à luz do luar
</div><div class="kvMV"><b data-chord-name="Dm7" data-chord-index="200" data-chord-scope-id="inline-chord-200">Dm7</b>           <b data-chord-name="Dm/F" data-chord-index="201" data-chord-scope-id="inline-chord-201">Dm/F</b>
Ai, que lugar!     Tem mil coisas
</div><div class="kvMV">     <b data-chord-name="Am7" data-chord-index="202" data-chord-scope-id="inline-chord-202">Am7</b>
Pra gente dizer
</div><div class="kvMV"><b data-chord-name="Am6" data-chord-index="203" data-chord-scope-id="inline-chord-203">Am6</b>                <b data-chord-name="Dm7(9)" data-chord-index="204" data-chord-scope-id="inline-chord-204">Dm7(9)</b>      <b data-chord-name="G7(4/9)" data-chord-index="205" data-chord-scope-id="inline-chord-205">G7(4/9)</b>
    O difícil é saber terminar

[Terceiro Refrão]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Terceiro Refrão]
Parte 1 de 3
   <b data-chord-name="C6(9)" data-chord-index="206" data-chord-scope-id="inline-chord-206">C6(9)</b>       <b data-chord-name="Ebº" data-chord-index="207" data-chord-scope-id="inline-chord-207">Ebº</b>        <b data-chord-name="Dm7" data-chord-index="208" data-chord-scope-id="inline-chord-208">Dm7</b>
E|-------------2---2---2--1---1---1--1------| 
B|-3--3--3--3--1---1---1--1---1---1--1------| 
G|-2--2--2--2--2---2---2--2---2---2--2------| 
D|-2--2--2--2--1-----1------0---------------| 
A|-3-----3------------------------0---------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 2 de 3
   <b data-chord-name="G7(4/9)" data-chord-index="209" data-chord-scope-id="inline-chord-209">G7(4/9)</b>     <b data-chord-name="C6(9)" data-chord-index="210" data-chord-scope-id="inline-chord-210">C6(9)</b>         <b data-chord-name="Ebº" data-chord-index="211" data-chord-scope-id="inline-chord-211">Ebº</b>        <b data-chord-name="Dm7" data-chord-index="212" data-chord-scope-id="inline-chord-212">Dm7</b>
E|---------------------------2---2---2--1---| 
B|-1--1-----1--3---3---3--3--1---1---1--1---| 
G|-2--2-----2--2---2---2--2--2---2---2--2---| 
D|-3----3------2---2---2--2--1-----1--------| 
A|---------------3--------------------------| 
E|-3------3------------3--------------------| 
</span>
<span class="tab">Parte 3 de 3
               <b data-chord-name="G7(4/9)" data-chord-index="213" data-chord-scope-id="inline-chord-213">G7(4/9)</b>       <b data-chord-name="C6(9)" data-chord-index="214" data-chord-scope-id="inline-chord-214">C6(9)</b>
E|---1---1--1-------------------------------| 
B|---1---1--1--1--1-------1--3---3---3--3---| 
G|---2---2--2--2--2-------2--2---2---2--2---| 
D|-0-----------3----3-----3--2---2---2--2---| 
A|-------0---------------------3------------| 
E|-------------3--------3------------3------| 
</span></div>
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="215" data-chord-scope-id="inline-chord-215">C6(9)</b>  <b data-chord-name="Ebº" data-chord-index="216" data-chord-scope-id="inline-chord-216">Ebº</b>  <b data-chord-name="Dm7" data-chord-index="217" data-chord-scope-id="inline-chord-217">Dm7</b>  <b data-chord-name="G7(4/9)" data-chord-index="218" data-chord-scope-id="inline-chord-218">G7(4/9)</b>
Madureira,    lá laiá
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="219" data-chord-scope-id="inline-chord-219">C6(9)</b>  <b data-chord-name="Ebº" data-chord-index="220" data-chord-scope-id="inline-chord-220">Ebº</b>   <b data-chord-name="Dm7" data-chord-index="221" data-chord-scope-id="inline-chord-221">Dm7</b>  <b data-chord-name="G7(4/9)" data-chord-index="222" data-chord-scope-id="inline-chord-222">G7(4/9)</b>
Madureira,    lá  laiá
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="223" data-chord-scope-id="inline-chord-223">C6(9)</b>
Madureira

[Terceira Parte]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Terceira Parte]
Parte 1 de 7
   <b data-chord-name="Em7" data-chord-index="224" data-chord-scope-id="inline-chord-224">Em7</b> <b data-chord-name="Ebº" data-chord-index="225" data-chord-scope-id="inline-chord-225">Ebº</b>  <b data-chord-name="Dm7" data-chord-index="226" data-chord-scope-id="inline-chord-226">Dm7</b>       <b data-chord-name="G7(13)" data-chord-index="227" data-chord-scope-id="inline-chord-227">G7(13)</b>      <b data-chord-name="C6(9)" data-chord-index="228" data-chord-scope-id="inline-chord-228">C6(9)</b>
E|-3---2----1---1--1------------------------| 
B|-3---1----1---1--1--5--5-----5--3---------| 
G|-4---2----2---2--2--4--4-----4--2---------| 
D|-2---1----0---------3----3------2---------| 
A|--------------0---------------------------| 
E|--------------------3------3--------------| 
</span>
<span class="tab">Parte 2 de 7
               <b data-chord-name="Em7" data-chord-index="229" data-chord-scope-id="inline-chord-229">Em7</b>    <b data-chord-name="Ebº" data-chord-index="230" data-chord-scope-id="inline-chord-230">Ebº</b>  <b data-chord-name="Dm7" data-chord-index="231" data-chord-scope-id="inline-chord-231">Dm7</b>
E|-------------3--3-----2--1----------------| 
B|---3---3--3--3--3-----1--1----------------| 
G|---2---2--2--4----4---2--2----------------| 
D|---2---2--2---------1---------------------| 
A|-3----------------------------------------| 
E|-------3----------------------------------| 
</span>
<span class="tab">Parte 3 de 7
               <b data-chord-name="G7(13)" data-chord-index="232" data-chord-scope-id="inline-chord-232">G7(13)</b>      <b data-chord-name="C7(4/9)" data-chord-index="233" data-chord-scope-id="inline-chord-233">C7(4/9)</b>
E|---1---1--1------------------3------------| 
B|---1---1--1--5--5-----5--3---3---3--3-----| 
G|---2---2--2--4--4-----4--3---3---3--3-----| 
D|-0-----------3----3------3-------3--3-----| 
A|-------0-------------------3-----3--------| 
E|-------------3------3---------------------| 
</span>
<span class="tab">Parte 4 de 7
   <b data-chord-name="Gb7(11+)" data-chord-index="234" data-chord-scope-id="inline-chord-234">Gb7(11+)</b>    <b data-chord-name="F7M" data-chord-index="235" data-chord-scope-id="inline-chord-235">F7M</b>           <b data-chord-name="Fm6" data-chord-index="236" data-chord-scope-id="inline-chord-236">Fm6</b>         <b data-chord-name="Em7" data-chord-index="237" data-chord-scope-id="inline-chord-237">Em7</b>
E|-----------------0------------------------| 
B|-1--1-----1--1---1---1--1--1--1-----1--3--| 
G|-3--3-----3--2---2---2--2--1--1-----1--0--| 
D|-2----2------2---2---2--2--0----0------2--| 
A|------------------------------------------| 
E|-2------2------1-----1-----1------1-------| 
</span>
<span class="tab">Parte 5 de 7
               <b data-chord-name="Ebº" data-chord-index="238" data-chord-scope-id="inline-chord-238">Ebº</b>         <b data-chord-name="Dm7" data-chord-index="239" data-chord-scope-id="inline-chord-239">Dm7</b>
E|---0---------2--2-----2--1----------------| 
B|---3---3--3--1--1-----1--1----------------| 
G|---0---0--0--2----2------2----------------| 
D|-------2--2--1------1---------------------| 
A|------------------------------------------| 
E|-0-----0----------------------------------| 
</span>
<span class="tab">Parte 6 de 7
           <b data-chord-name="G7(13)" data-chord-index="240" data-chord-scope-id="inline-chord-240">G7(13)</b>   <b data-chord-name="C6" data-chord-index="241" data-chord-scope-id="inline-chord-241">C6</b>
E|---1--------------------0-------0---------| 
B|---1-----5--------------------------------| 
G|---2-----4------------2-------2-----------| 
D|-0-------3----------2-------2-------------| 
A|------------------3-------3---------------| 
E|---------3--------------------------------| 
</span>
<span class="tab">Parte 7 de 7
   <b data-chord-name="Ebº" data-chord-index="242" data-chord-scope-id="inline-chord-242">Ebº</b>              <b data-chord-name="Dm7" data-chord-index="243" data-chord-scope-id="inline-chord-243">Dm7</b>            <b data-chord-name="G7(13)" data-chord-index="244" data-chord-scope-id="inline-chord-244">G7(13)</b> <b data-chord-name="C6(9)" data-chord-index="245" data-chord-scope-id="inline-chord-245">C6(9)</b>
E|-------2-------1--------1-------1-------3-| 
B|-----1-------1--------1-------1---5-----3-| 
G|---2-------2--------2-------2-----4-----2-| 
D|-1-------1--------0-------0-------3-----2-| 
A|----------------------------------------3-| 
E|----------------------------------3-------| 
</span></div>
</div><div class="kvMV">            <b data-chord-name="Em7" data-chord-index="246" data-chord-scope-id="inline-chord-246">Em7</b>        <b data-chord-name="Ebº" data-chord-index="247" data-chord-scope-id="inline-chord-247">Ebº</b>      <b data-chord-name="Dm7" data-chord-index="248" data-chord-scope-id="inline-chord-248">Dm7</b>
Em cada esquina, um pagode num bar
</div><div class="kvMV">        <b data-chord-name="G7(13)" data-chord-index="249" data-chord-scope-id="inline-chord-249">G7(13)</b>  <b data-chord-name="C6(9)" data-chord-index="250" data-chord-scope-id="inline-chord-250">C6(9)</b>
Em Madurei_____ra
</div><div class="kvMV">              <b data-chord-name="Em7" data-chord-index="251" data-chord-scope-id="inline-chord-251">Em7</b>         <b data-chord-name="Ebº" data-chord-index="252" data-chord-scope-id="inline-chord-252">Ebº</b>    <b data-chord-name="Dm7" data-chord-index="253" data-chord-scope-id="inline-chord-253">Dm7</b>
Império e Portela também são de lá
</div><div class="kvMV">        <b data-chord-name="G7(13)" data-chord-index="254" data-chord-scope-id="inline-chord-254">G7(13)</b>  <b data-chord-name="C7(4/9)" data-chord-index="255" data-chord-scope-id="inline-chord-255">C7(4/9)</b>
Em Madurei_____ra

</div><div class="kvMV">           <b data-chord-name="Gb7(11+)" data-chord-index="256" data-chord-scope-id="inline-chord-256">Gb7(11+)</b>          <b data-chord-name="F7M" data-chord-index="257" data-chord-scope-id="inline-chord-257">F7M</b>
E no Mercadão você pode comprar
</div><div class="kvMV">            <b data-chord-name="Fm6" data-chord-index="258" data-chord-scope-id="inline-chord-258">Fm6</b>               <b data-chord-name="Em7" data-chord-index="259" data-chord-scope-id="inline-chord-259">Em7</b>
Por uma pechincha você vai levar
</div><div class="kvMV">              <b data-chord-name="Eb°" data-chord-index="260" data-chord-scope-id="inline-chord-260">Eb°</b>
Um dengo, um sonho
</div><div class="kvMV">                  <b data-chord-name="Dm7" data-chord-index="261" data-chord-scope-id="inline-chord-261">Dm7</b>
Pra quem quer sonhar
</div><div class="kvMV">        <b data-chord-name="G7(13)" data-chord-index="262" data-chord-scope-id="inline-chord-262">G7(13)</b>  <b data-chord-name="C7(4/9)" data-chord-index="263" data-chord-scope-id="inline-chord-263">C7(4/9)</b>
Em Madurei_____ra

</div><div class="kvMV">               <b data-chord-name="Gb7(11+)" data-chord-index="264" data-chord-scope-id="inline-chord-264">Gb7(11+)</b>         <b data-chord-name="F7M" data-chord-index="265" data-chord-scope-id="inline-chord-265">F7M</b>
E quem se habilita até pode chegar
</div><div class="kvMV">             <b data-chord-name="Fm6" data-chord-index="266" data-chord-scope-id="inline-chord-266">Fm6</b>                 <b data-chord-name="Em7" data-chord-index="267" data-chord-scope-id="inline-chord-267">Em7</b>
Tem jogo de ronda, caipira e bilhar

</div><div class="kvMV">          <b data-chord-name="Eb°" data-chord-index="268" data-chord-scope-id="inline-chord-268">Eb°</b>               <b data-chord-name="Dm7" data-chord-index="269" data-chord-scope-id="inline-chord-269">Dm7</b>
Buraco, sueca pro tempo passar
</div><div class="kvMV">        <b data-chord-name="G7(13)" data-chord-index="270" data-chord-scope-id="inline-chord-270">G7(13)</b>  <b data-chord-name="C7(4/9)" data-chord-index="271" data-chord-scope-id="inline-chord-271">C7(4/9)</b>
Em Madurei_____ra

</div><div class="kvMV">         <b data-chord-name="Gb7(11+)" data-chord-index="272" data-chord-scope-id="inline-chord-272">Gb7(11+)</b>          <b data-chord-name="F7M" data-chord-index="273" data-chord-scope-id="inline-chord-273">F7M</b>
E uma fezinha até posso fazer
</div><div class="kvMV">             <b data-chord-name="Fm6" data-chord-index="274" data-chord-scope-id="inline-chord-274">Fm6</b>                <b data-chord-name="Em7" data-chord-index="275" data-chord-scope-id="inline-chord-275">Em7</b>
No grupo, dezena, centena e milhar
</div><div class="kvMV">            <b data-chord-name="Eb°" data-chord-index="276" data-chord-scope-id="inline-chord-276">Eb°</b>                <b data-chord-name="Dm7" data-chord-index="277" data-chord-scope-id="inline-chord-277">Dm7</b>
E nos sete lados eu vou te cercar
</div><div class="kvMV">        <b data-chord-name="G7(13)" data-chord-index="278" data-chord-scope-id="inline-chord-278">G7(13)</b>  <b data-chord-name="C7(4/9)" data-chord-index="279" data-chord-scope-id="inline-chord-279">C7(4/9)</b>
Em Madurei_____ra

</div><div class="kvMV">( <b data-chord-name="Gb7(11+)" data-chord-index="280" data-chord-scope-id="inline-chord-280">Gb7(11+)</b>  <b data-chord-name="F7M" data-chord-index="281" data-chord-scope-id="inline-chord-281">F7M</b>  <b data-chord-name="Fm6" data-chord-index="282" data-chord-scope-id="inline-chord-282">Fm6</b>  <b data-chord-name="Em7" data-chord-index="283" data-chord-scope-id="inline-chord-283">Em7</b> )
</div><div class="kvMV">( <b data-chord-name="Ebº" data-chord-index="284" data-chord-scope-id="inline-chord-284">Ebº</b>  <b data-chord-name="Dm7" data-chord-index="285" data-chord-scope-id="inline-chord-285">Dm7</b> )

</div><div class="kvMV">        <b data-chord-name="G7(13)" data-chord-index="286" data-chord-scope-id="inline-chord-286">G7(13)</b>  <b data-chord-name="C7(4/9)" data-chord-index="287" data-chord-scope-id="inline-chord-287">C7(4/9)</b>
Em Madurei_____ra

</div><div class="kvMV">( <b data-chord-name="Gb7(11+)" data-chord-index="288" data-chord-scope-id="inline-chord-288">Gb7(11+)</b>  <b data-chord-name="F7M" data-chord-index="289" data-chord-scope-id="inline-chord-289">F7M</b>  <b data-chord-name="Fm6" data-chord-index="290" data-chord-scope-id="inline-chord-290">Fm6</b>  <b data-chord-name="Em7" data-chord-index="291" data-chord-scope-id="inline-chord-291">Em7</b> )
</div><div class="kvMV">( <b data-chord-name="Ebº" data-chord-index="292" data-chord-scope-id="inline-chord-292">Ebº</b>  <b data-chord-name="Dm7" data-chord-index="293" data-chord-scope-id="inline-chord-293">Dm7</b> )

</div><div class="kvMV">        <b data-chord-name="G7(13)" data-chord-index="294" data-chord-scope-id="inline-chord-294">G7(13)</b>  <b data-chord-name="C6" data-chord-index="295" data-chord-scope-id="inline-chord-295">C6</b>  <b data-chord-name="Ebº" data-chord-index="296" data-chord-scope-id="inline-chord-296">Ebº</b>  <b data-chord-name="Dm7" data-chord-index="297" data-chord-scope-id="inline-chord-297">Dm7</b>
Em Madurei_____ra
</div><div class="kvMV">        <b data-chord-name="G7(13)" data-chord-index="298" data-chord-scope-id="inline-chord-298">G7(13)</b>  <b data-chord-name="C6(9)" data-chord-index="299" data-chord-scope-id="inline-chord-299">C6(9)</b>
Em Madurei_____ra
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function OMeuLugarPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/arlindo-cruz/o-meu-lugar/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="arlindo-cruz"
        songSlug="o-meu-lugar"
      />
      <FloatingMenu />
    </>
  );
}
