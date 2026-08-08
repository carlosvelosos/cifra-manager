import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/os-novos-baianos/brasil-pandeiro/

const cifra = `Os Novos Baianos - Brasil Pandeiro

<div class="kvMV">[Intro] <b data-chord-name="B" data-chord-index="0" data-chord-scope-id="inline-chord-0">B</b>  <b data-chord-name="C°" data-chord-index="1" data-chord-scope-id="inline-chord-1">C°</b>  <b data-chord-name="C#m7" data-chord-index="2" data-chord-scope-id="inline-chord-2">C#m7</b>  <b data-chord-name="F#/A#" data-chord-index="3" data-chord-scope-id="inline-chord-3">F#/A#</b>  <b data-chord-name="D#m7(5-)" data-chord-index="4" data-chord-scope-id="inline-chord-4">D#m7(5-)</b> <b data-chord-name="Aº" data-chord-index="5" data-chord-scope-id="inline-chord-5">Aº</b>
</div><div class="kvMV">        <b data-chord-name="G#7" data-chord-index="6" data-chord-scope-id="inline-chord-6">G#7</b>  <b data-chord-name="C#m7(4)" data-chord-index="7" data-chord-scope-id="inline-chord-7">C#m7(4)</b>  <b data-chord-name="C#m7" data-chord-index="8" data-chord-scope-id="inline-chord-8">C#m7</b>  <b data-chord-name="Gº" data-chord-index="9" data-chord-scope-id="inline-chord-9">Gº</b>  <b data-chord-name="F#7" data-chord-index="10" data-chord-scope-id="inline-chord-10">F#7</b>  <b data-chord-name="B7/F#" data-chord-index="11" data-chord-scope-id="inline-chord-11">B7/F#</b>
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="12" data-chord-scope-id="inline-chord-12">B7(9)</b>  <b data-chord-name="E9" data-chord-index="13" data-chord-scope-id="inline-chord-13">E9</b>  <b data-chord-name="Em9" data-chord-index="14" data-chord-scope-id="inline-chord-14">Em9</b>  <b data-chord-name="D#m7" data-chord-index="15" data-chord-scope-id="inline-chord-15">D#m7</b>  <b data-chord-name="G#79" data-chord-index="16" data-chord-scope-id="inline-chord-16">G#79</b>
</div><div class="kvMV">        <b data-chord-name="G#" data-chord-index="17" data-chord-scope-id="inline-chord-17">G#</b>  <b data-chord-name="C#m" data-chord-index="18" data-chord-scope-id="inline-chord-18">C#m</b>  <b data-chord-name="C#m4" data-chord-index="19" data-chord-scope-id="inline-chord-19">C#m4</b>  <b data-chord-name="Gº" data-chord-index="20" data-chord-scope-id="inline-chord-20">Gº</b> <b data-chord-name="F#7" data-chord-index="21" data-chord-scope-id="inline-chord-21">F#7</b>

[Primeira Parte]

</div><div class="kvMV">          <b data-chord-name="B" data-chord-index="22" data-chord-scope-id="inline-chord-22">B</b>          <b data-chord-name="Cº" data-chord-index="23" data-chord-scope-id="inline-chord-23">Cº</b>         <b data-chord-name="C#m7" data-chord-index="24" data-chord-scope-id="inline-chord-24">C#m7</b>
Chegou a hora dessa gente bronzeada
</div><div class="kvMV">         <b data-chord-name="F#" data-chord-index="25" data-chord-scope-id="inline-chord-25">F#</b>      <b data-chord-name="B" data-chord-index="26" data-chord-scope-id="inline-chord-26">B</b>   <b data-chord-name="B7" data-chord-index="27" data-chord-scope-id="inline-chord-27">B7</b>
Mostrar seu valor
</div><div class="kvMV">          <b data-chord-name="B7/F#" data-chord-index="28" data-chord-scope-id="inline-chord-28">B7/F#</b>
Eu fui à Penha
</div><div class="kvMV">                 <b data-chord-name="B7" data-chord-index="29" data-chord-scope-id="inline-chord-29">B7</b>
Fui pedir a Padroeira
</div><div class="kvMV">            <b data-chord-name="E" data-chord-index="30" data-chord-scope-id="inline-chord-30">E</b>  ( <b data-chord-name="E9" data-chord-index="31" data-chord-scope-id="inline-chord-31">E9</b>  <b data-chord-name="E" data-chord-index="32" data-chord-scope-id="inline-chord-32">E</b>  <b data-chord-name="E6" data-chord-index="33" data-chord-scope-id="inline-chord-33">E6</b> <b data-chord-name="E" data-chord-index="34" data-chord-scope-id="inline-chord-34">E</b> )
Para me ajudar
</div><div class="kvMV">         <b data-chord-name="Gº" data-chord-index="35" data-chord-scope-id="inline-chord-35">Gº</b>
Salve o Morro do Vintém
</div><div class="kvMV">           <b data-chord-name="F#" data-chord-index="36" data-chord-scope-id="inline-chord-36">F#</b>
Pendura a saia eu quero ver
</div><div class="kvMV">          <b data-chord-name="C#m7" data-chord-index="37" data-chord-scope-id="inline-chord-37">C#m7</b>      <b data-chord-name="F#" data-chord-index="38" data-chord-scope-id="inline-chord-38">F#</b>
Eu quero ver o tio Sam
</div><div class="kvMV">          <b data-chord-name="C#m7" data-chord-index="39" data-chord-scope-id="inline-chord-39">C#m7</b>
Tocar pandeiro para
</div><div class="kvMV">   <b data-chord-name="F#" data-chord-index="40" data-chord-scope-id="inline-chord-40">F#</b>       <b data-chord-name="B" data-chord-index="41" data-chord-scope-id="inline-chord-41">B</b>  <b data-chord-name="F#" data-chord-index="42" data-chord-scope-id="inline-chord-42">F#</b>  <b data-chord-name="F#9" data-chord-index="43" data-chord-scope-id="inline-chord-43">F#9</b>  <b data-chord-name="F#" data-chord-index="44" data-chord-scope-id="inline-chord-44">F#</b>
O mundo sambar

[Segunda Parte]

</div><div class="kvMV">       <b data-chord-name="B" data-chord-index="45" data-chord-scope-id="inline-chord-45">B</b>           <b data-chord-name="Cº" data-chord-index="46" data-chord-scope-id="inline-chord-46">Cº</b>         <b data-chord-name="C#m7" data-chord-index="47" data-chord-scope-id="inline-chord-47">C#m7</b>
O Tio Sam está querendo conhecer
</div><div class="kvMV">         <b data-chord-name="F#" data-chord-index="48" data-chord-scope-id="inline-chord-48">F#</b>  <b data-chord-name="B" data-chord-index="49" data-chord-scope-id="inline-chord-49">B</b>   <b data-chord-name="B7" data-chord-index="50" data-chord-scope-id="inline-chord-50">B7</b>
A nossa batucada
</div><div class="kvMV">        <b data-chord-name="B7/F#" data-chord-index="51" data-chord-scope-id="inline-chord-51">B7/F#</b>
Anda dizendo que o molho
</div><div class="kvMV"> <b data-chord-name="B7" data-chord-index="52" data-chord-scope-id="inline-chord-52">B7</b>                      <b data-chord-name="E" data-chord-index="53" data-chord-scope-id="inline-chord-53">E</b>  ( <b data-chord-name="E9" data-chord-index="54" data-chord-scope-id="inline-chord-54">E9</b>  <b data-chord-name="E" data-chord-index="55" data-chord-scope-id="inline-chord-55">E</b>  <b data-chord-name="E6" data-chord-index="56" data-chord-scope-id="inline-chord-56">E6</b> <b data-chord-name="E" data-chord-index="57" data-chord-scope-id="inline-chord-57">E</b> )
Da baiana melhorou seu prato
</div><div class="kvMV">        <b data-chord-name="Gº" data-chord-index="58" data-chord-scope-id="inline-chord-58">Gº</b>
Vai entrar no cuzcuz
</div><div class="kvMV">      <b data-chord-name="F#" data-chord-index="59" data-chord-scope-id="inline-chord-59">F#</b>
Acarajé e abará
</div><div class="kvMV">          <b data-chord-name="C#m7" data-chord-index="60" data-chord-scope-id="inline-chord-60">C#m7</b>        <b data-chord-name="F#" data-chord-index="61" data-chord-scope-id="inline-chord-61">F#</b>
Na Casa Branca já dançou
</div><div class="kvMV">       <b data-chord-name="C#m7" data-chord-index="62" data-chord-scope-id="inline-chord-62">C#m7</b>      <b data-chord-name="F#" data-chord-index="63" data-chord-scope-id="inline-chord-63">F#</b>    <b data-chord-name="B" data-chord-index="64" data-chord-scope-id="inline-chord-64">B</b>  <b data-chord-name="Cº" data-chord-index="65" data-chord-scope-id="inline-chord-65">Cº</b>
A batucada de ioiô, iaiá

[Pré-Refrão]

</div><div class="kvMV">    <b data-chord-name="C#m7" data-chord-index="66" data-chord-scope-id="inline-chord-66">C#m7</b>         <b data-chord-name="F#/A#" data-chord-index="67" data-chord-scope-id="inline-chord-67">F#/A#</b>
Brasil, esquentai
</div><div class="kvMV">           <b data-chord-name="D#m7(5-)" data-chord-index="68" data-chord-scope-id="inline-chord-68">D#m7(5-)</b>
Vossos pandeiros
</div><div class="kvMV">      <b data-chord-name="A7" data-chord-index="69" data-chord-scope-id="inline-chord-69">A7</b>  <b data-chord-name="G#7" data-chord-index="70" data-chord-scope-id="inline-chord-70">G#7</b>    <b data-chord-name="C#m7" data-chord-index="71" data-chord-scope-id="inline-chord-71">C#m7</b>
Iluminai  os terreiros
</div><div class="kvMV">     <b data-chord-name="G7" data-chord-index="72" data-chord-scope-id="inline-chord-72">G7</b>     <b data-chord-name="F#7" data-chord-index="73" data-chord-scope-id="inline-chord-73">F#7</b>      <b data-chord-name="B" data-chord-index="74" data-chord-scope-id="inline-chord-74">B</b>  <b data-chord-name="Cº" data-chord-index="75" data-chord-scope-id="inline-chord-75">Cº</b>
Que nós queremos sambar
</div><div class="kvMV"> <b data-chord-name="C#m7" data-chord-index="76" data-chord-scope-id="inline-chord-76">C#m7</b>    <b data-chord-name="F#/A#" data-chord-index="77" data-chord-scope-id="inline-chord-77">F#/A#</b>
Há quem sambe
</div><div class="kvMV">     <b data-chord-name="D#m7(5-)" data-chord-index="78" data-chord-scope-id="inline-chord-78">D#m7(5-)</b>      <b data-chord-name="A7" data-chord-index="79" data-chord-scope-id="inline-chord-79">A7</b>    <b data-chord-name="G#7" data-chord-index="80" data-chord-scope-id="inline-chord-80">G#7</b>
Diferente noutras terras
</div><div class="kvMV">       <b data-chord-name="C#m7" data-chord-index="81" data-chord-scope-id="inline-chord-81">C#m7</b>
Outra gente
</div><div class="kvMV">      <b data-chord-name="G7" data-chord-index="82" data-chord-scope-id="inline-chord-82">G7</b>    <b data-chord-name="F#" data-chord-index="83" data-chord-scope-id="inline-chord-83">F#</b>   <b data-chord-name="B" data-chord-index="84" data-chord-scope-id="inline-chord-84">B</b>  <b data-chord-name="Cº" data-chord-index="85" data-chord-scope-id="inline-chord-85">Cº</b>
Um batuque de matar
</div><div class="kvMV">    <b data-chord-name="C#m7" data-chord-index="86" data-chord-scope-id="inline-chord-86">C#m7</b>      <b data-chord-name="F#/A#" data-chord-index="87" data-chord-scope-id="inline-chord-87">F#/A#</b>
Batucada, reunir
</div><div class="kvMV">          <b data-chord-name="D#m7(5-)" data-chord-index="88" data-chord-scope-id="inline-chord-88">D#m7(5-)</b>
Nossos valores
</div><div class="kvMV">      <b data-chord-name="A7" data-chord-index="89" data-chord-scope-id="inline-chord-89">A7</b>   <b data-chord-name="G#7" data-chord-index="90" data-chord-scope-id="inline-chord-90">G#7</b>      <b data-chord-name="C#m7" data-chord-index="91" data-chord-scope-id="inline-chord-91">C#m7</b>
Pastorinhas   e cantores
</div><div class="kvMV">       <b data-chord-name="G7" data-chord-index="92" data-chord-scope-id="inline-chord-92">G7</b>  <b data-chord-name="F#7" data-chord-index="93" data-chord-scope-id="inline-chord-93">F#7</b>             <b data-chord-name="B" data-chord-index="94" data-chord-scope-id="inline-chord-94">B</b>
Expressão     que não tem par
</div><div class="kvMV">          <b data-chord-name="Cº" data-chord-index="95" data-chord-scope-id="inline-chord-95">Cº</b>
Ó meu Brasil

[Refrão]

</div><div class="kvMV">    <b data-chord-name="C#m7" data-chord-index="96" data-chord-scope-id="inline-chord-96">C#m7</b>       <b data-chord-name="F#/A#" data-chord-index="97" data-chord-scope-id="inline-chord-97">F#/A#</b>
Brasil, esquentai
</div><div class="kvMV">           <b data-chord-name="D#m7(5-)" data-chord-index="98" data-chord-scope-id="inline-chord-98">D#m7(5-)</b>
Vossos pandeiros
</div><div class="kvMV">      <b data-chord-name="G#7" data-chord-index="99" data-chord-scope-id="inline-chord-99">G#7</b>       <b data-chord-name="C#m7" data-chord-index="100" data-chord-scope-id="inline-chord-100">C#m7</b>
Iluminai os terreiros
</div><div class="kvMV">            <b data-chord-name="F#7" data-chord-index="101" data-chord-scope-id="inline-chord-101">F#7</b>      <b data-chord-name="F#m7" data-chord-index="102" data-chord-scope-id="inline-chord-102">F#m7</b>  <b data-chord-name="B7" data-chord-index="103" data-chord-scope-id="inline-chord-103">B7</b>
Que nós queremos sambar
</div><div class="kvMV">    <b data-chord-name="E" data-chord-index="104" data-chord-scope-id="inline-chord-104">E</b>          <b data-chord-name="Em" data-chord-index="105" data-chord-scope-id="inline-chord-105">Em</b>
Brasil, esquentai
</div><div class="kvMV">           <b data-chord-name="D#m7" data-chord-index="106" data-chord-scope-id="inline-chord-106">D#m7</b>
Vossos pandeiros
</div><div class="kvMV">      <b data-chord-name="G#7" data-chord-index="107" data-chord-scope-id="inline-chord-107">G#7</b>       <b data-chord-name="C#m7" data-chord-index="108" data-chord-scope-id="inline-chord-108">C#m7</b>
Iluminai os terreiros
</div><div class="kvMV">            <b data-chord-name="F#7" data-chord-index="109" data-chord-scope-id="inline-chord-109">F#7</b>      <b data-chord-name="B" data-chord-index="110" data-chord-scope-id="inline-chord-110">B</b>  <b data-chord-name="Cº" data-chord-index="111" data-chord-scope-id="inline-chord-111">Cº</b>
Que nós queremos sambar

</div><div class="kvMV">[Solo] <b data-chord-name="C#m7" data-chord-index="112" data-chord-scope-id="inline-chord-112">C#m7</b>  <b data-chord-name="F#/A#" data-chord-index="113" data-chord-scope-id="inline-chord-113">F#/A#</b>  <b data-chord-name="D#m7(5-)" data-chord-index="114" data-chord-scope-id="inline-chord-114">D#m7(5-)</b>  <b data-chord-name="A7" data-chord-index="115" data-chord-scope-id="inline-chord-115">A7</b>
</div><div class="kvMV">       <b data-chord-name="G#7" data-chord-index="116" data-chord-scope-id="inline-chord-116">G#7</b>  <b data-chord-name="C#m7" data-chord-index="117" data-chord-scope-id="inline-chord-117">C#m7</b>  <b data-chord-name="G7" data-chord-index="118" data-chord-scope-id="inline-chord-118">G7</b>  <b data-chord-name="F#7" data-chord-index="119" data-chord-scope-id="inline-chord-119">F#7</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">E|------------------------------------------| 
B|------------------------------------------| 
G|-------------------6-6/8------------------| 
D|-----4/6-9p8-6-8-9-------6-9\\8---8-6-6p4--| 
A|-4-7---------------------------9---------6| 
E|------------------------------------------| 
</span>
<span class="tab">E|---------------------------11-14-11-12----| 
B|------------------------12----------------| 
G|---------------------13-------------------| 
D|--9\\8---8-6---4---------------------------| 
A|------9-----9---9-6-----------------------| 
E|------------------------------------------| 
</span>
<span class="tab">E|-12\\11-9----9-----------------------------| 
B|---------12---9---------------------------| 
G|-----------------11-11p9----9\\8-----------| 
D|-------------------------11-----9---------| 
A|----------------------------------9-------| 
E|------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV">          <b data-chord-name="B" data-chord-index="120" data-chord-scope-id="inline-chord-120">B</b>          <b data-chord-name="Cº" data-chord-index="121" data-chord-scope-id="inline-chord-121">Cº</b>         <b data-chord-name="C#m7" data-chord-index="122" data-chord-scope-id="inline-chord-122">C#m7</b>
Chegou a hora dessa gente bronzeada
</div><div class="kvMV">         <b data-chord-name="F#" data-chord-index="123" data-chord-scope-id="inline-chord-123">F#</b>      <b data-chord-name="B" data-chord-index="124" data-chord-scope-id="inline-chord-124">B</b>   <b data-chord-name="B7" data-chord-index="125" data-chord-scope-id="inline-chord-125">B7</b>
Mostrar seu valor
</div><div class="kvMV">          <b data-chord-name="B7/F#" data-chord-index="126" data-chord-scope-id="inline-chord-126">B7/F#</b>
Eu fui à Penha
</div><div class="kvMV">                 <b data-chord-name="B7" data-chord-index="127" data-chord-scope-id="inline-chord-127">B7</b>
Fui pedir a Padroeira
</div><div class="kvMV">            <b data-chord-name="E" data-chord-index="128" data-chord-scope-id="inline-chord-128">E</b>  ( <b data-chord-name="E9" data-chord-index="129" data-chord-scope-id="inline-chord-129">E9</b>  <b data-chord-name="E" data-chord-index="130" data-chord-scope-id="inline-chord-130">E</b>  <b data-chord-name="E6" data-chord-index="131" data-chord-scope-id="inline-chord-131">E6</b> <b data-chord-name="E" data-chord-index="132" data-chord-scope-id="inline-chord-132">E</b> )
Para me ajudar
</div><div class="kvMV">         <b data-chord-name="Gº" data-chord-index="133" data-chord-scope-id="inline-chord-133">Gº</b>
Salve o Morro do Vintém
</div><div class="kvMV">           <b data-chord-name="F#" data-chord-index="134" data-chord-scope-id="inline-chord-134">F#</b>
Pendura a saia eu quero ver
</div><div class="kvMV">          <b data-chord-name="C#m7" data-chord-index="135" data-chord-scope-id="inline-chord-135">C#m7</b>      <b data-chord-name="F#" data-chord-index="136" data-chord-scope-id="inline-chord-136">F#</b>
Eu quero ver o tio Sam
</div><div class="kvMV">          <b data-chord-name="C#m7" data-chord-index="137" data-chord-scope-id="inline-chord-137">C#m7</b>
Tocar pandeiro para
</div><div class="kvMV">   <b data-chord-name="F#" data-chord-index="138" data-chord-scope-id="inline-chord-138">F#</b>       <b data-chord-name="B" data-chord-index="139" data-chord-scope-id="inline-chord-139">B</b>  <b data-chord-name="F#" data-chord-index="140" data-chord-scope-id="inline-chord-140">F#</b>  <b data-chord-name="F#9" data-chord-index="141" data-chord-scope-id="inline-chord-141">F#9</b>  <b data-chord-name="F#" data-chord-index="142" data-chord-scope-id="inline-chord-142">F#</b>
O mundo sambar

[Segunda Parte]

</div><div class="kvMV">       <b data-chord-name="B" data-chord-index="143" data-chord-scope-id="inline-chord-143">B</b>           <b data-chord-name="Cº" data-chord-index="144" data-chord-scope-id="inline-chord-144">Cº</b>         <b data-chord-name="C#m7" data-chord-index="145" data-chord-scope-id="inline-chord-145">C#m7</b>
O Tio Sam está querendo conhecer
</div><div class="kvMV">         <b data-chord-name="F#" data-chord-index="146" data-chord-scope-id="inline-chord-146">F#</b>  <b data-chord-name="B" data-chord-index="147" data-chord-scope-id="inline-chord-147">B</b>   <b data-chord-name="B7" data-chord-index="148" data-chord-scope-id="inline-chord-148">B7</b>
A nossa batucada
</div><div class="kvMV">        <b data-chord-name="B7/F#" data-chord-index="149" data-chord-scope-id="inline-chord-149">B7/F#</b>
Anda dizendo que o molho
</div><div class="kvMV"> <b data-chord-name="B7" data-chord-index="150" data-chord-scope-id="inline-chord-150">B7</b>                      <b data-chord-name="E" data-chord-index="151" data-chord-scope-id="inline-chord-151">E</b>  ( <b data-chord-name="E9" data-chord-index="152" data-chord-scope-id="inline-chord-152">E9</b>  <b data-chord-name="E" data-chord-index="153" data-chord-scope-id="inline-chord-153">E</b>  <b data-chord-name="E6" data-chord-index="154" data-chord-scope-id="inline-chord-154">E6</b> <b data-chord-name="E" data-chord-index="155" data-chord-scope-id="inline-chord-155">E</b> )
Da baiana melhorou seu prato
</div><div class="kvMV">        <b data-chord-name="Gº" data-chord-index="156" data-chord-scope-id="inline-chord-156">Gº</b>
Vai entrar no cuzcuz
</div><div class="kvMV">      <b data-chord-name="F#" data-chord-index="157" data-chord-scope-id="inline-chord-157">F#</b>
Acarajé e abará
</div><div class="kvMV">          <b data-chord-name="C#m7" data-chord-index="158" data-chord-scope-id="inline-chord-158">C#m7</b>        <b data-chord-name="F#" data-chord-index="159" data-chord-scope-id="inline-chord-159">F#</b>
Na Casa Branca já dançou
</div><div class="kvMV">       <b data-chord-name="C#m7" data-chord-index="160" data-chord-scope-id="inline-chord-160">C#m7</b>      <b data-chord-name="F#" data-chord-index="161" data-chord-scope-id="inline-chord-161">F#</b>    <b data-chord-name="B" data-chord-index="162" data-chord-scope-id="inline-chord-162">B</b>  <b data-chord-name="Cº" data-chord-index="163" data-chord-scope-id="inline-chord-163">Cº</b>
A batucada de ioiô, iaiá

[Pré-Refrão]

</div><div class="kvMV">    <b data-chord-name="C#m7" data-chord-index="164" data-chord-scope-id="inline-chord-164">C#m7</b>         <b data-chord-name="F#/A#" data-chord-index="165" data-chord-scope-id="inline-chord-165">F#/A#</b>
Brasil, esquentai
</div><div class="kvMV">           <b data-chord-name="D#m7(5-)" data-chord-index="166" data-chord-scope-id="inline-chord-166">D#m7(5-)</b>
Vossos pandeiros
</div><div class="kvMV">      <b data-chord-name="A7" data-chord-index="167" data-chord-scope-id="inline-chord-167">A7</b>  <b data-chord-name="G#7" data-chord-index="168" data-chord-scope-id="inline-chord-168">G#7</b>    <b data-chord-name="C#m7" data-chord-index="169" data-chord-scope-id="inline-chord-169">C#m7</b>
Iluminai  os terreiros
</div><div class="kvMV">     <b data-chord-name="G7" data-chord-index="170" data-chord-scope-id="inline-chord-170">G7</b>     <b data-chord-name="F#7" data-chord-index="171" data-chord-scope-id="inline-chord-171">F#7</b>      <b data-chord-name="B" data-chord-index="172" data-chord-scope-id="inline-chord-172">B</b>  <b data-chord-name="Cº" data-chord-index="173" data-chord-scope-id="inline-chord-173">Cº</b>
Que nós queremos sambar
</div><div class="kvMV"> <b data-chord-name="C#m7" data-chord-index="174" data-chord-scope-id="inline-chord-174">C#m7</b>    <b data-chord-name="F#/A#" data-chord-index="175" data-chord-scope-id="inline-chord-175">F#/A#</b>
Há quem sambe
</div><div class="kvMV">     <b data-chord-name="D#m7(5-)" data-chord-index="176" data-chord-scope-id="inline-chord-176">D#m7(5-)</b>      <b data-chord-name="A7" data-chord-index="177" data-chord-scope-id="inline-chord-177">A7</b>    <b data-chord-name="G#7" data-chord-index="178" data-chord-scope-id="inline-chord-178">G#7</b>
Diferente noutras terras
</div><div class="kvMV">       <b data-chord-name="C#m7" data-chord-index="179" data-chord-scope-id="inline-chord-179">C#m7</b>
Outra gente
</div><div class="kvMV">      <b data-chord-name="G7" data-chord-index="180" data-chord-scope-id="inline-chord-180">G7</b>    <b data-chord-name="F#" data-chord-index="181" data-chord-scope-id="inline-chord-181">F#</b>   <b data-chord-name="B" data-chord-index="182" data-chord-scope-id="inline-chord-182">B</b>  <b data-chord-name="Cº" data-chord-index="183" data-chord-scope-id="inline-chord-183">Cº</b>
Um batuque de matar
</div><div class="kvMV">    <b data-chord-name="C#m7" data-chord-index="184" data-chord-scope-id="inline-chord-184">C#m7</b>      <b data-chord-name="F#/A#" data-chord-index="185" data-chord-scope-id="inline-chord-185">F#/A#</b>
Batucada, reunir
</div><div class="kvMV">          <b data-chord-name="D#m7(5-)" data-chord-index="186" data-chord-scope-id="inline-chord-186">D#m7(5-)</b>
Nossos valores
</div><div class="kvMV">      <b data-chord-name="A7" data-chord-index="187" data-chord-scope-id="inline-chord-187">A7</b>   <b data-chord-name="G#7" data-chord-index="188" data-chord-scope-id="inline-chord-188">G#7</b>      <b data-chord-name="C#m7" data-chord-index="189" data-chord-scope-id="inline-chord-189">C#m7</b>
Pastorinhas   e cantores
</div><div class="kvMV">       <b data-chord-name="G7" data-chord-index="190" data-chord-scope-id="inline-chord-190">G7</b>  <b data-chord-name="F#7" data-chord-index="191" data-chord-scope-id="inline-chord-191">F#7</b>             <b data-chord-name="B" data-chord-index="192" data-chord-scope-id="inline-chord-192">B</b>
Expressão     que não tem par
</div><div class="kvMV">          <b data-chord-name="Cº" data-chord-index="193" data-chord-scope-id="inline-chord-193">Cº</b>
Ó meu Brasil

[Refrão]

</div><div class="kvMV">    <b data-chord-name="C#m7" data-chord-index="194" data-chord-scope-id="inline-chord-194">C#m7</b>       <b data-chord-name="F#/A#" data-chord-index="195" data-chord-scope-id="inline-chord-195">F#/A#</b>
Brasil, esquentai
</div><div class="kvMV">           <b data-chord-name="D#m7(5-)" data-chord-index="196" data-chord-scope-id="inline-chord-196">D#m7(5-)</b>
Vossos pandeiros
</div><div class="kvMV">      <b data-chord-name="G#7" data-chord-index="197" data-chord-scope-id="inline-chord-197">G#7</b>       <b data-chord-name="C#m7" data-chord-index="198" data-chord-scope-id="inline-chord-198">C#m7</b>
Iluminai os terreiros
</div><div class="kvMV">            <b data-chord-name="F#7" data-chord-index="199" data-chord-scope-id="inline-chord-199">F#7</b>      <b data-chord-name="F#m7" data-chord-index="200" data-chord-scope-id="inline-chord-200">F#m7</b>  <b data-chord-name="B7" data-chord-index="201" data-chord-scope-id="inline-chord-201">B7</b>
Que nós queremos sambar
</div><div class="kvMV">    <b data-chord-name="E" data-chord-index="202" data-chord-scope-id="inline-chord-202">E</b>          <b data-chord-name="Em" data-chord-index="203" data-chord-scope-id="inline-chord-203">Em</b>
Brasil, esquentai
</div><div class="kvMV">           <b data-chord-name="D#m7" data-chord-index="204" data-chord-scope-id="inline-chord-204">D#m7</b>
Vossos pandeiros
</div><div class="kvMV">      <b data-chord-name="G#7" data-chord-index="205" data-chord-scope-id="inline-chord-205">G#7</b>       <b data-chord-name="C#m7" data-chord-index="206" data-chord-scope-id="inline-chord-206">C#m7</b>
Iluminai os terreiros
</div><div class="kvMV">            <b data-chord-name="F#7" data-chord-index="207" data-chord-scope-id="inline-chord-207">F#7</b>      <b data-chord-name="B" data-chord-index="208" data-chord-scope-id="inline-chord-208">B</b>
Que nós queremos sambar
</div><div class="kvMV"> <b data-chord-name="A7M" data-chord-index="209" data-chord-scope-id="inline-chord-209">A7M</b>   <b data-chord-name="B" data-chord-index="210" data-chord-scope-id="inline-chord-210">B</b>    <b data-chord-name="A7M" data-chord-index="211" data-chord-scope-id="inline-chord-211">A7M</b>   <b data-chord-name="B" data-chord-index="212" data-chord-scope-id="inline-chord-212">B</b>
Ôô sambar, ôô sambar
</div><div class="kvMV"> <b data-chord-name="A7M" data-chord-index="213" data-chord-scope-id="inline-chord-213">A7M</b>   <b data-chord-name="B" data-chord-index="214" data-chord-scope-id="inline-chord-214">B</b>    <b data-chord-name="A7M" data-chord-index="215" data-chord-scope-id="inline-chord-215">A7M</b>   <b data-chord-name="B" data-chord-index="216" data-chord-scope-id="inline-chord-216">B</b>
Ôô sambar, ôô sambar
</div><div class="kvMV"> <b data-chord-name="A7M" data-chord-index="217" data-chord-scope-id="inline-chord-217">A7M</b>   <b data-chord-name="B" data-chord-index="218" data-chord-scope-id="inline-chord-218">B</b>    <b data-chord-name="A7M" data-chord-index="219" data-chord-scope-id="inline-chord-219">A7M</b>   <b data-chord-name="B" data-chord-index="220" data-chord-scope-id="inline-chord-220">B</b>
Ôô sambar, ôô sambar
</div><div class="kvMV"> <b data-chord-name="A7M" data-chord-index="221" data-chord-scope-id="inline-chord-221">A7M</b>   <b data-chord-name="B" data-chord-index="222" data-chord-scope-id="inline-chord-222">B</b>    <b data-chord-name="A7M" data-chord-index="223" data-chord-scope-id="inline-chord-223">A7M</b>   <b data-chord-name="B" data-chord-index="224" data-chord-scope-id="inline-chord-224">B</b>
Ôô sambar, ôô sambar
</div><div class="kvMV"> <b data-chord-name="A7M" data-chord-index="225" data-chord-scope-id="inline-chord-225">A7M</b>   <b data-chord-name="B" data-chord-index="226" data-chord-scope-id="inline-chord-226">B</b>    <b data-chord-name="A7M" data-chord-index="227" data-chord-scope-id="inline-chord-227">A7M</b>   <b data-chord-name="B" data-chord-index="228" data-chord-scope-id="inline-chord-228">B</b>
Ôô sambar, ôô sambar
</div><div class="kvMV"> <b data-chord-name="A7M" data-chord-index="229" data-chord-scope-id="inline-chord-229">A7M</b>   <b data-chord-name="B" data-chord-index="230" data-chord-scope-id="inline-chord-230">B</b>    <b data-chord-name="A7M" data-chord-index="231" data-chord-scope-id="inline-chord-231">A7M</b>   <b data-chord-name="B" data-chord-index="232" data-chord-scope-id="inline-chord-232">B</b>
Ôô sambar, ôô sambar

</div><div class="kvMV">[Final] <b data-chord-name="B7M(9)" data-chord-index="233" data-chord-scope-id="inline-chord-233">B7M(9)</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function BrasilPandeiroPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/os-novos-baianos/brasil-pandeiro/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="os-novos-baianos"
        songSlug="brasil-pandeiro"
      />
      <FloatingMenu />
    </>
  );
}
