import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/cidade-vizinha/

const cifra = `Henrique E Juliano - Cidade Vizinha

<div class="kvMV">[Intro] <b data-chord-name="G" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="G">G</b>  <b data-chord-name="G11+" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="G11+">G11+</b>  <b data-chord-name="G5" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="G5">G5</b>  <b data-chord-name="G6" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="G6">G6</b>
</div><div class="kvMV">        <b data-chord-name="D" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="D">D</b>  <b data-chord-name="D4" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="D">D</b>  <b data-chord-name="D9" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="D9">D9</b>
</div><div class="kvMV">        <b data-chord-name="G" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="G">G</b>  <b data-chord-name="G11+" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="G11+">G11+</b>  <b data-chord-name="G5" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="G5">G5</b>  <b data-chord-name="G6" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="G6">G6</b>
</div><div class="kvMV">        <b data-chord-name="D" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="D">D</b>  <b data-chord-name="D4" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="D">D</b>  <b data-chord-name="D9" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="D9">D9</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Dedilhado - Intro - 2X]
Parte 1 de 4
   <b data-chord-name="G" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="G">G</b>                    <b data-chord-name="G11+" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="G11+">G11+</b>      
E|------------------------------------------| 
B|----------0--------------------2----------| 
G|-------0-----0-----0--------0-----0-----0-| 
D|----0-----------0--------0-----------0----| 
A|------------------------------------------| 
E|-3--------------------3-------------------| 
</span>
<span class="tab">Parte 2 de 4
   <b data-chord-name="G5" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="G5">G5</b>                   <b data-chord-name="G6" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="G6">G6</b>       
E|-------------------------------0----------| 
B|----------3-------------------------------| 
G|-------0-----0-----0--------0-----0-----0-| 
D|----0-----------0--------0-----------0----| 
A|------------------------------------------| 
E|-3--------------------3-------------------| 
</span>
<span class="tab">Parte 3 de 4
    <b data-chord-name="D" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="D">D</b>                   <b data-chord-name="D4" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="D4">D4</b>  
E|--0h2-----------------2h3-----------------| 
B|----------3--------3----------3--------3--| 
G|-------2-----2-------------2-----2--------| 
D|--0-------------0-----0-------------0-----| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 4 de 4
    <b data-chord-name="D" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="D">D</b>                    <b data-chord-name="D9" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="D9">D9</b>
E|--0h2------------------0------------------| 
B|----------3--------3------3--2------------| 
G|-------2-----2----------------------------| 
D|--0-------------0------0------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">[Tab - Solo Intro]
Parte 1 de 2
    <b data-chord-name="G" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="G">G</b>     <b data-chord-name="G11+" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="G11+">G11+</b>  <b data-chord-name="G5" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="G5">G5</b>    <b data-chord-name="G6" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="G6">G6</b>    <b data-chord-name="D" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="D">D</b>  <b data-chord-name="D4" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="D">D</b>      <b data-chord-name="D9" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="D9">D9</b>  
E|------------------------------------------| 
B|------------------------------------------| 
G|--2/4~--4/6~--6/7~--7/9~--9/11~--11\\9--7~-| 
D|------------------------------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 2 de 2
    <b data-chord-name="G" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="G">G</b>     <b data-chord-name="G11+" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="G11+">G11+</b>  <b data-chord-name="G5" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="G5">G5</b>    <b data-chord-name="G6" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="G6">G6</b>     <b data-chord-name="D" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="D">D</b>  <b data-chord-name="D4" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="D4">D4</b>   <b data-chord-name="D" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="D">D</b>    <b data-chord-name="D9" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="D9">D9</b>   
E|------------------------------------------| 
B|--------------------------------3---------| 
G|--2/4~--4/6~--6/7~--2/4~---2~-------------| 
D|----------------------------------2-------| 
A|-------------------------------------3/5~-| 
E|------------------------------------------| 
</span></div>
[Primeira Parte]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Dedilhado - Primeira Parte - 2X]
Parte 1 de 4
   <b data-chord-name="G" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="G">G</b>                    <b data-chord-name="G11+" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="G11+">G11+</b>      
E|------------------------------------------| 
B|----------0--------------------2----------| 
G|-------0-----0-----0--------0-----0-----0-| 
D|----0-----------0--------0-----------0----| 
A|------------------------------------------| 
E|-3--------------------3-------------------| 
</span>
<span class="tab">Parte 2 de 4
   <b data-chord-name="G5" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="G5">G5</b>                   <b data-chord-name="G6" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="G6">G6</b>       
E|-------------------------------0----------| 
B|----------3-------------------------------| 
G|-------0-----0-----0--------0-----0-----0-| 
D|----0-----------0--------0-----------0----| 
A|------------------------------------------| 
E|-3--------------------3-------------------| 
</span>
<span class="tab">Parte 3 de 4
    <b data-chord-name="D" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="D">D</b>                   <b data-chord-name="D4" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="D4">D4</b>  
E|--0h2-----------------2h3-----------------| 
B|----------3--------3----------3--------3--| 
G|-------2-----2-------------2-----2--------| 
D|--0-------------0-----0-------------0-----| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 4 de 4
    <b data-chord-name="D" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="D">D</b>                    <b data-chord-name="D9" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="D9">D9</b>
E|--0h2------------------0------------------| 
B|----------3--------3------3--2------------| 
G|-------2-----2----------------------------| 
D|--0-------------0------0------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="G">G</b>   <b data-chord-name="G11+" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="G11+">G11+</b>
Seis
</div><div class="kvMV"><b data-chord-name="G5" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="G5">G5</b>
Essa é a hora que

</div><div class="kvMV">  <b data-chord-name="G6" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="G6">G6</b>              <b data-chord-name="D" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="D">D</b>
Ela vai sair pra correr

</div><div class="kvMV">( <b data-chord-name="D4" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="D">D</b>  <b data-chord-name="D9" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="D9">D9</b> )

</div><div class="kvMV">   <b data-chord-name="G" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="G">G</b>   <b data-chord-name="G11+" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="G11+">G11+</b>
Depois
</div><div class="kvMV"> <b data-chord-name="G5" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="G5">G5</b>               <b data-chord-name="G6" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="G6">G6</b>
Vai procurar alguma
</div><div class="kvMV">             <b data-chord-name="D" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="D">D</b>
Coisa leve pra comer

</div><div class="kvMV">( <b data-chord-name="D4" data-chord-index="61" data-chord-scope-id="inline-chord-61" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="62" data-chord-scope-id="inline-chord-62" data-chord-original-text="D">D</b>  <b data-chord-name="D9" data-chord-index="63" data-chord-scope-id="inline-chord-63" data-chord-original-text="D9">D9</b> )

[Pré-Refrão]

</div><div class="kvMV">  <b data-chord-name="C9" data-chord-index="64" data-chord-scope-id="inline-chord-64" data-chord-original-text="C9">C9</b>
Sua cabeça anda

Sem ter tempo pra pensar
</div><div class="kvMV">    <b data-chord-name="Bm7" data-chord-index="65" data-chord-scope-id="inline-chord-65" data-chord-original-text="Bm7">Bm7</b>
Que antes era a gente

E hoje é vida singular
</div><div class="kvMV">    <b data-chord-name="G" data-chord-index="66" data-chord-scope-id="inline-chord-66" data-chord-original-text="G">G</b>    <b data-chord-name="G11+" data-chord-index="67" data-chord-scope-id="inline-chord-67" data-chord-original-text="G11+">G11+</b>  <b data-chord-name="G5" data-chord-index="68" data-chord-scope-id="inline-chord-68" data-chord-original-text="G5">G5</b>
E agora?

Pra quem tá solteiro
</div><div class="kvMV">         <b data-chord-name="D" data-chord-index="69" data-chord-scope-id="inline-chord-69" data-chord-original-text="D">D</b>           <b data-chord-name="D4" data-chord-index="70" data-chord-scope-id="inline-chord-70" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="71" data-chord-scope-id="inline-chord-71" data-chord-original-text="D">D</b>  <b data-chord-name="D9" data-chord-index="72" data-chord-scope-id="inline-chord-72" data-chord-original-text="D9">D9</b>
Cidade grande é foda

[Refrão]

</div><div class="kvMV">    <b data-chord-name="Em7" data-chord-index="73" data-chord-scope-id="inline-chord-73" data-chord-original-text="Em7">Em7</b>
Eu sei que ela ta na cidade vizinha
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="74" data-chord-scope-id="inline-chord-74" data-chord-original-text="G">G</b>                              <b data-chord-name="D" data-chord-index="75" data-chord-scope-id="inline-chord-75" data-chord-original-text="D">D</b>
Mas eu preciso da boca dela na minha
</div><div class="kvMV">      <b data-chord-name="D9" data-chord-index="76" data-chord-scope-id="inline-chord-76" data-chord-original-text="D9">D9</b>
Ai ai ai ai

</div><div class="kvMV">    <b data-chord-name="Em7" data-chord-index="77" data-chord-scope-id="inline-chord-77" data-chord-original-text="Em7">Em7</b>
Talvez essa hora, saiu do banho
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="78" data-chord-scope-id="inline-chord-78" data-chord-original-text="G">G</b>                                <b data-chord-name="D" data-chord-index="79" data-chord-scope-id="inline-chord-79" data-chord-original-text="D">D</b>
Tá se arrumando pra sair com as amigas
</div><div class="kvMV">      <b data-chord-name="D9" data-chord-index="80" data-chord-scope-id="inline-chord-80" data-chord-original-text="D9">D9</b>
Ai ai ai ai

</div><div class="kvMV">   <b data-chord-name="Em7" data-chord-index="81" data-chord-scope-id="inline-chord-81" data-chord-original-text="Em7">Em7</b>
Tomara que saia, dê tudo errado
</div><div class="kvMV">   <b data-chord-name="G" data-chord-index="82" data-chord-scope-id="inline-chord-82" data-chord-original-text="G">G</b>
E volte mais cedo
</div><div class="kvMV">                    <b data-chord-name="D" data-chord-index="83" data-chord-scope-id="inline-chord-83" data-chord-original-text="D">D</b>
Sem ninguém do seu lado
</div><div class="kvMV">  <b data-chord-name="D9" data-chord-index="84" data-chord-scope-id="inline-chord-84" data-chord-original-text="D9">D9</b>
Ô o o

</div><div class="kvMV">   <b data-chord-name="Em7" data-chord-index="85" data-chord-scope-id="inline-chord-85" data-chord-original-text="Em7">Em7</b>
Tomara que saia, dê tudo errado
</div><div class="kvMV">   <b data-chord-name="G" data-chord-index="86" data-chord-scope-id="inline-chord-86" data-chord-original-text="G">G</b>
E sinta saudades
</div><div class="kvMV">              <b data-chord-name="D" data-chord-index="87" data-chord-scope-id="inline-chord-87" data-chord-original-text="D">D</b>   <b data-chord-name="D4" data-chord-index="88" data-chord-scope-id="inline-chord-88" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="89" data-chord-scope-id="inline-chord-89" data-chord-original-text="D">D</b>
Aqui do meu quarto

</div><div class="kvMV">[Interlúdio] <b data-chord-name="G" data-chord-index="90" data-chord-scope-id="inline-chord-90" data-chord-original-text="G">G</b>  <b data-chord-name="G11+" data-chord-index="91" data-chord-scope-id="inline-chord-91" data-chord-original-text="G11+">G11+</b>  <b data-chord-name="G5" data-chord-index="92" data-chord-scope-id="inline-chord-92" data-chord-original-text="G5">G5</b>  <b data-chord-name="G6" data-chord-index="93" data-chord-scope-id="inline-chord-93" data-chord-original-text="G6">G6</b>
</div><div class="kvMV">             <b data-chord-name="D" data-chord-index="94" data-chord-scope-id="inline-chord-94" data-chord-original-text="D">D</b>  <b data-chord-name="D4" data-chord-index="95" data-chord-scope-id="inline-chord-95" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="96" data-chord-scope-id="inline-chord-96" data-chord-original-text="D">D</b>  <b data-chord-name="D9" data-chord-index="97" data-chord-scope-id="inline-chord-97" data-chord-original-text="D9">D9</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Dedilhado - Interlúdio]
Parte 1 de 4
   <b data-chord-name="G" data-chord-index="98" data-chord-scope-id="inline-chord-98" data-chord-original-text="G">G</b>                    <b data-chord-name="G11+" data-chord-index="99" data-chord-scope-id="inline-chord-99" data-chord-original-text="G11+">G11+</b>      
E|------------------------------------------| 
B|----------0--------------------2----------| 
G|-------0-----0-----0--------0-----0-----0-| 
D|----0-----------0--------0-----------0----| 
A|------------------------------------------| 
E|-3--------------------3-------------------| 
</span>
<span class="tab">Parte 2 de 4
   <b data-chord-name="G5" data-chord-index="100" data-chord-scope-id="inline-chord-100" data-chord-original-text="G5">G5</b>                   <b data-chord-name="G6" data-chord-index="101" data-chord-scope-id="inline-chord-101" data-chord-original-text="G6">G6</b>       
E|-------------------------------0----------| 
B|----------3-------------------------------| 
G|-------0-----0-----0--------0-----0-----0-| 
D|----0-----------0--------0-----------0----| 
A|------------------------------------------| 
E|-3--------------------3-------------------| 
</span>
<span class="tab">Parte 3 de 4
    <b data-chord-name="D" data-chord-index="102" data-chord-scope-id="inline-chord-102" data-chord-original-text="D">D</b>                   <b data-chord-name="D4" data-chord-index="103" data-chord-scope-id="inline-chord-103" data-chord-original-text="D4">D4</b>  
E|--0h2-----------------2h3-----------------| 
B|----------3--------3----------3--------3--| 
G|-------2-----2-------------2-----2--------| 
D|--0-------------0-----0-------------0-----| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 4 de 4
    <b data-chord-name="D" data-chord-index="104" data-chord-scope-id="inline-chord-104" data-chord-original-text="D">D</b>                    <b data-chord-name="D9" data-chord-index="105" data-chord-scope-id="inline-chord-105" data-chord-original-text="D9">D9</b>
E|--0h2------------------0------------------| 
B|----------3--------3------3--2------------| 
G|-------2-----2----------------------------| 
D|--0-------------0------0------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">[Tab - Interlúdio]
Parte 1 de 2
   <b data-chord-name="G" data-chord-index="106" data-chord-scope-id="inline-chord-106" data-chord-original-text="G">G</b>    <b data-chord-name="G11+" data-chord-index="107" data-chord-scope-id="inline-chord-107" data-chord-original-text="G11+">G11+</b> <b data-chord-name="G5" data-chord-index="108" data-chord-scope-id="inline-chord-108" data-chord-original-text="G5">G5</b>   <b data-chord-name="G6" data-chord-index="109" data-chord-scope-id="inline-chord-109" data-chord-original-text="G6">G6</b>   <b data-chord-name="D" data-chord-index="110" data-chord-scope-id="inline-chord-110" data-chord-original-text="D">D</b>    <b data-chord-name="D4" data-chord-index="111" data-chord-scope-id="inline-chord-111" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="112" data-chord-scope-id="inline-chord-112" data-chord-original-text="D">D</b>        <b data-chord-name="D9" data-chord-index="113" data-chord-scope-id="inline-chord-113" data-chord-original-text="D9">D9</b>  
E|------------------------------------------| 
B|------------------------------------------| 
G|-2/4~-4/6~-6/7~-7/9~-9/11~---11\\9--7-7/9--| 
D|------------------------------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
[Pré-Refrão]

</div><div class="kvMV">  <b data-chord-name="C9" data-chord-index="114" data-chord-scope-id="inline-chord-114" data-chord-original-text="C9">C9</b>
Sua cabeça anda

Sem ter tempo pra pensar
</div><div class="kvMV">    <b data-chord-name="Bm7" data-chord-index="115" data-chord-scope-id="inline-chord-115" data-chord-original-text="Bm7">Bm7</b>
Que antes era a gente

E hoje é vida singular
</div><div class="kvMV">    <b data-chord-name="G" data-chord-index="116" data-chord-scope-id="inline-chord-116" data-chord-original-text="G">G</b>    <b data-chord-name="G11+" data-chord-index="117" data-chord-scope-id="inline-chord-117" data-chord-original-text="G11+">G11+</b>  <b data-chord-name="G5" data-chord-index="118" data-chord-scope-id="inline-chord-118" data-chord-original-text="G5">G5</b>
E agora?

Pra quem tá solteiro
</div><div class="kvMV">         <b data-chord-name="D" data-chord-index="119" data-chord-scope-id="inline-chord-119" data-chord-original-text="D">D</b>           <b data-chord-name="D4" data-chord-index="120" data-chord-scope-id="inline-chord-120" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="121" data-chord-scope-id="inline-chord-121" data-chord-original-text="D">D</b>  <b data-chord-name="D9" data-chord-index="122" data-chord-scope-id="inline-chord-122" data-chord-original-text="D9">D9</b>
Cidade grande é foda

[Refrão]

</div><div class="kvMV">    <b data-chord-name="Em7" data-chord-index="123" data-chord-scope-id="inline-chord-123" data-chord-original-text="Em7">Em7</b>
Eu sei que ela ta na cidade vizinha
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="124" data-chord-scope-id="inline-chord-124" data-chord-original-text="G">G</b>                              <b data-chord-name="D" data-chord-index="125" data-chord-scope-id="inline-chord-125" data-chord-original-text="D">D</b>
Mas eu preciso da boca dela na minha
</div><div class="kvMV">      <b data-chord-name="D9" data-chord-index="126" data-chord-scope-id="inline-chord-126" data-chord-original-text="D9">D9</b>
Ai ai ai ai

</div><div class="kvMV">    <b data-chord-name="Em7" data-chord-index="127" data-chord-scope-id="inline-chord-127" data-chord-original-text="Em7">Em7</b>
Talvez essa hora, saiu do banho
</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="128" data-chord-scope-id="inline-chord-128" data-chord-original-text="G">G</b>                                <b data-chord-name="D" data-chord-index="129" data-chord-scope-id="inline-chord-129" data-chord-original-text="D">D</b>
Tá se arrumando pra sair com as amigas
</div><div class="kvMV">      <b data-chord-name="D9" data-chord-index="130" data-chord-scope-id="inline-chord-130" data-chord-original-text="D9">D9</b>
Ai ai ai ai

</div><div class="kvMV">   <b data-chord-name="Em7" data-chord-index="131" data-chord-scope-id="inline-chord-131" data-chord-original-text="Em7">Em7</b>
Tomara que saia, dê tudo errado
</div><div class="kvMV">   <b data-chord-name="G" data-chord-index="132" data-chord-scope-id="inline-chord-132" data-chord-original-text="G">G</b>
E volte mais cedo
</div><div class="kvMV">                    <b data-chord-name="D" data-chord-index="133" data-chord-scope-id="inline-chord-133" data-chord-original-text="D">D</b>
Sem ninguém do seu lado
</div><div class="kvMV">  <b data-chord-name="D9" data-chord-index="134" data-chord-scope-id="inline-chord-134" data-chord-original-text="D9">D9</b>
Ô o o

</div><div class="kvMV">   <b data-chord-name="Em7" data-chord-index="135" data-chord-scope-id="inline-chord-135" data-chord-original-text="Em7">Em7</b>
Tomara que saia, dê tudo errado
</div><div class="kvMV">   <b data-chord-name="G" data-chord-index="136" data-chord-scope-id="inline-chord-136" data-chord-original-text="G">G</b>
E sinta saudades
</div><div class="kvMV">              <b data-chord-name="D" data-chord-index="137" data-chord-scope-id="inline-chord-137" data-chord-original-text="D">D</b>   <b data-chord-name="D4" data-chord-index="138" data-chord-scope-id="inline-chord-138" data-chord-original-text="D4">D4</b>  <b data-chord-name="D" data-chord-index="139" data-chord-scope-id="inline-chord-139" data-chord-original-text="D">D</b>
Aqui do meu quarto
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function CidadeVizinhaPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/cidade-vizinha/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="cidade-vizinha" />
      <FloatingMenu />
    </>
  );
}
