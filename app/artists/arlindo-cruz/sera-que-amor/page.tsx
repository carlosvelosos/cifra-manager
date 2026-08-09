import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/arlindo-cruz/sera-que-amor/

const cifra = `Arlindo Cruz - Sera Que Amor

<div class="kvMV">[Intro] <b data-chord-name="A7M" data-chord-index="0" data-chord-scope-id="inline-chord-0">A7M</b>  <b data-chord-name="E/G#" data-chord-index="1" data-chord-scope-id="inline-chord-1">E/G#</b>  <b data-chord-name="Em/G" data-chord-index="2" data-chord-scope-id="inline-chord-2">Em/G</b>  <b data-chord-name="F#7" data-chord-index="3" data-chord-scope-id="inline-chord-3">F#7</b>
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="4" data-chord-scope-id="inline-chord-4">B7(9)</b>  <b data-chord-name="E7(9)" data-chord-index="5" data-chord-scope-id="inline-chord-5">E7(9)</b>  <b data-chord-name="A7M" data-chord-index="6" data-chord-scope-id="inline-chord-6">A7M</b>  <b data-chord-name="A7(4)" data-chord-index="7" data-chord-scope-id="inline-chord-7">A7(4)</b>

</div><div class="kvMV"> <b data-chord-name="A7M" data-chord-index="8" data-chord-scope-id="inline-chord-8">A7M</b>            <b data-chord-name="E/G#" data-chord-index="9" data-chord-scope-id="inline-chord-9">E/G#</b>  <b data-chord-name="C#m7(5-)" data-chord-index="10" data-chord-scope-id="inline-chord-10">C#m7(5-)</b>
La lalaiá  lalaiá
</div><div class="kvMV"> <b data-chord-name="Em/G" data-chord-index="11" data-chord-scope-id="inline-chord-11">Em/G</b>      <b data-chord-name="F#7" data-chord-index="12" data-chord-scope-id="inline-chord-12">F#7</b>
Lalaiá lalaiá
</div><div class="kvMV"> <b data-chord-name="B7(9)" data-chord-index="13" data-chord-scope-id="inline-chord-13">B7(9)</b>         <b data-chord-name="E7(9)" data-chord-index="14" data-chord-scope-id="inline-chord-14">E7(9)</b>   <b data-chord-name="A7M" data-chord-index="15" data-chord-scope-id="inline-chord-15">A7M</b>  <b data-chord-name="F#7" data-chord-index="16" data-chord-scope-id="inline-chord-16">F#7</b>
La lalaiá lalaiá    laiá

[Primeira Parte]

</div><div class="kvMV">                 <b data-chord-name="C#m7(5-)" data-chord-index="17" data-chord-scope-id="inline-chord-17">C#m7(5-)</b>   <b data-chord-name="F#7" data-chord-index="18" data-chord-scope-id="inline-chord-18">F#7</b>
Eu tenho tanto pra te falar
</div><div class="kvMV">                  <b data-chord-name="C#m7(5-)" data-chord-index="19" data-chord-scope-id="inline-chord-19">C#m7(5-)</b>  <b data-chord-name="F#7" data-chord-index="20" data-chord-scope-id="inline-chord-20">F#7</b>
Não sei por onde vou começar
</div><div class="kvMV"><b data-chord-name="B7(9)" data-chord-index="21" data-chord-scope-id="inline-chord-21">B7(9)</b>
    Toda hora que eu te vejo
</div><div class="kvMV"><b data-chord-name="B7(4)" data-chord-index="22" data-chord-scope-id="inline-chord-22">B7(4)</b>             <b data-chord-name="B7(9)" data-chord-index="23" data-chord-scope-id="inline-chord-23">B7(9)</b>
     Quase morro de desejo
</div><div class="kvMV"><b data-chord-name="D7(9)" data-chord-index="24" data-chord-scope-id="inline-chord-24">D7(9)</b>    <b data-chord-name="C#7" data-chord-index="25" data-chord-scope-id="inline-chord-25">C#7</b>   <b data-chord-name="F#m7" data-chord-index="26" data-chord-scope-id="inline-chord-26">F#m7</b>  <b data-chord-name="A7(13)" data-chord-index="27" data-chord-scope-id="inline-chord-27">A7(13)</b>
Acho que é paixão
</div><div class="kvMV">              <b data-chord-name="C#m7(5-)" data-chord-index="28" data-chord-scope-id="inline-chord-28">C#m7(5-)</b>    <b data-chord-name="F#7" data-chord-index="29" data-chord-scope-id="inline-chord-29">F#7</b>
A timidez tentou me calar
</div><div class="kvMV">                   <b data-chord-name="C#m7(5-)" data-chord-index="30" data-chord-scope-id="inline-chord-30">C#m7(5-)</b>    <b data-chord-name="F#7" data-chord-index="31" data-chord-scope-id="inline-chord-31">F#7</b>
Mas dessa vez não posso guardar

</div><div class="kvMV"><b data-chord-name="B7(9)" data-chord-index="32" data-chord-scope-id="inline-chord-32">B7(9)</b>
Toda hora eu te admiro
</div><div class="kvMV"><b data-chord-name="B7(4)" data-chord-index="33" data-chord-scope-id="inline-chord-33">B7(4)</b>             <b data-chord-name="B7(9)" data-chord-index="34" data-chord-scope-id="inline-chord-34">B7(9)</b>
    Toda hora eu te respiro
</div><div class="kvMV"><b data-chord-name="D7(9)" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7(9)</b>    <b data-chord-name="C#7" data-chord-index="36" data-chord-scope-id="inline-chord-36">C#7</b>   <b data-chord-name="F#m7" data-chord-index="37" data-chord-scope-id="inline-chord-37">F#m7</b>  <b data-chord-name="A7(13)" data-chord-index="38" data-chord-scope-id="inline-chord-38">A7(13)</b>
Acho que é paixão

[Pré-Refrão]

</div><div class="kvMV">             <b data-chord-name="C#7" data-chord-index="39" data-chord-scope-id="inline-chord-39">C#7</b>  <b data-chord-name="A7(13)" data-chord-index="40" data-chord-scope-id="inline-chord-40">A7(13)</b>
Será que é amor
</div><div class="kvMV">        <b data-chord-name="D7M" data-chord-index="41" data-chord-scope-id="inline-chord-41">D7M</b>      <b data-chord-name="A/C#" data-chord-index="42" data-chord-scope-id="inline-chord-42">A/C#</b>
Parece muito mais
</div><div class="kvMV">                 <b data-chord-name="Bm7" data-chord-index="43" data-chord-scope-id="inline-chord-43">Bm7</b>  <b data-chord-name="Bm7/A" data-chord-index="44" data-chord-scope-id="inline-chord-44">Bm7/A</b>
Meu anjo minha flor
</div><div class="kvMV">          <b data-chord-name="G#m7(5-)" data-chord-index="45" data-chord-scope-id="inline-chord-45">G#m7(5-)</b>  <b data-chord-name="C#7" data-chord-index="46" data-chord-scope-id="inline-chord-46">C#7</b>
Minha canção de paz
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="47" data-chord-scope-id="inline-chord-47">F#m7</b>
A luz do teu olhar

</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="48" data-chord-scope-id="inline-chord-48">Em7</b>           <b data-chord-name="A7" data-chord-index="49" data-chord-scope-id="inline-chord-49">A7</b>    <b data-chord-name="D7M" data-chord-index="50" data-chord-scope-id="inline-chord-50">D7M</b>  <b data-chord-name="A/C#" data-chord-index="51" data-chord-scope-id="inline-chord-51">A/C#</b>
   Clareia o meu viver
</div><div class="kvMV">           <b data-chord-name="Bm7" data-chord-index="52" data-chord-scope-id="inline-chord-52">Bm7</b>       <b data-chord-name="E7" data-chord-index="53" data-chord-scope-id="inline-chord-53">E7</b>
Não posso mais ficar
</div><div class="kvMV">       <b data-chord-name="A7M" data-chord-index="54" data-chord-scope-id="inline-chord-54">A7M</b>          <b data-chord-name="Bm7" data-chord-index="55" data-chord-scope-id="inline-chord-55">Bm7</b>   <b data-chord-name="E7(4/9)" data-chord-index="56" data-chord-scope-id="inline-chord-56">E7(4/9)</b>
Sem você,  não deixa

[Refrão]

</div><div class="kvMV">             <b data-chord-name="A7M" data-chord-index="57" data-chord-scope-id="inline-chord-57">A7M</b>
Não deixa o nosso desejo
</div><div class="kvMV">   <b data-chord-name="E/G#" data-chord-index="58" data-chord-scope-id="inline-chord-58">E/G#</b>    <b data-chord-name="Em/G" data-chord-index="59" data-chord-scope-id="inline-chord-59">Em/G</b>  <b data-chord-name="F#7" data-chord-index="60" data-chord-scope-id="inline-chord-60">F#7</b>
Virar poeira
</div><div class="kvMV">      <b data-chord-name="B7(9)" data-chord-index="61" data-chord-scope-id="inline-chord-61">B7(9)</b>
Um oceano de amor
</div><div class="kvMV">         <b data-chord-name="E7" data-chord-index="62" data-chord-scope-id="inline-chord-62">E7</b>     <b data-chord-name="A7M" data-chord-index="63" data-chord-scope-id="inline-chord-63">A7M</b>  <b data-chord-name="Bm7" data-chord-index="64" data-chord-scope-id="inline-chord-64">Bm7</b>
Que não pode secar
</div><div class="kvMV">    <b data-chord-name="E7(4/9)" data-chord-index="65" data-chord-scope-id="inline-chord-65">E7(4/9)</b>    <b data-chord-name="A7M" data-chord-index="66" data-chord-scope-id="inline-chord-66">A7M</b>
Minha      paixão eu te juro
</div><div class="kvMV">       <b data-chord-name="E/G#" data-chord-index="67" data-chord-scope-id="inline-chord-67">E/G#</b>   <b data-chord-name="Em/G" data-chord-index="68" data-chord-scope-id="inline-chord-68">Em/G</b>   <b data-chord-name="F#7" data-chord-index="69" data-chord-scope-id="inline-chord-69">F#7</b>
É pra vida inteira
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="70" data-chord-scope-id="inline-chord-70">B7(9)</b>          <b data-chord-name="E7" data-chord-index="71" data-chord-scope-id="inline-chord-71">E7</b>      <b data-chord-name="A7M" data-chord-index="72" data-chord-scope-id="inline-chord-72">A7M</b>  <b data-chord-name="Bm7" data-chord-index="73" data-chord-scope-id="inline-chord-73">Bm7</b>
E você pode usar e abusar de amar

</div><div class="kvMV">     <b data-chord-name="E7(4/9)" data-chord-index="74" data-chord-scope-id="inline-chord-74">E7(4/9)</b>   <b data-chord-name="A7M" data-chord-index="75" data-chord-scope-id="inline-chord-75">A7M</b>
Não deixa   o nosso desejo
</div><div class="kvMV">   <b data-chord-name="E/G#" data-chord-index="76" data-chord-scope-id="inline-chord-76">E/G#</b>    <b data-chord-name="Em/G" data-chord-index="77" data-chord-scope-id="inline-chord-77">Em/G</b>  <b data-chord-name="F#7" data-chord-index="78" data-chord-scope-id="inline-chord-78">F#7</b>
Virar poeira
</div><div class="kvMV">      <b data-chord-name="B7(9)" data-chord-index="79" data-chord-scope-id="inline-chord-79">B7(9)</b>
Um oceano de amor
</div><div class="kvMV">         <b data-chord-name="E7" data-chord-index="80" data-chord-scope-id="inline-chord-80">E7</b>     <b data-chord-name="A7M" data-chord-index="81" data-chord-scope-id="inline-chord-81">A7M</b>  <b data-chord-name="Bm7" data-chord-index="82" data-chord-scope-id="inline-chord-82">Bm7</b>
Que não pode secar
</div><div class="kvMV">    <b data-chord-name="E7(4/9)" data-chord-index="83" data-chord-scope-id="inline-chord-83">E7(4/9)</b>    <b data-chord-name="A7M" data-chord-index="84" data-chord-scope-id="inline-chord-84">A7M</b>
Minha      paixão eu te juro
</div><div class="kvMV">       <b data-chord-name="E/G#" data-chord-index="85" data-chord-scope-id="inline-chord-85">E/G#</b>      <b data-chord-name="Em/G" data-chord-index="86" data-chord-scope-id="inline-chord-86">Em/G</b>  <b data-chord-name="F#7" data-chord-index="87" data-chord-scope-id="inline-chord-87">F#7</b>
É pra vida inteira
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="88" data-chord-scope-id="inline-chord-88">B7(9)</b>          <b data-chord-name="E7" data-chord-index="89" data-chord-scope-id="inline-chord-89">E7</b>      <b data-chord-name="A7M" data-chord-index="90" data-chord-scope-id="inline-chord-90">A7M</b>  <b data-chord-name="F#7" data-chord-index="91" data-chord-scope-id="inline-chord-91">F#7</b>
E você pode usar e abusar de amar

[Primeira Parte]

</div><div class="kvMV">                 <b data-chord-name="C#m7(5-)" data-chord-index="92" data-chord-scope-id="inline-chord-92">C#m7(5-)</b>   <b data-chord-name="F#7" data-chord-index="93" data-chord-scope-id="inline-chord-93">F#7</b>
Eu tenho tanto pra te falar
</div><div class="kvMV">                  <b data-chord-name="C#m7(5-)" data-chord-index="94" data-chord-scope-id="inline-chord-94">C#m7(5-)</b>  <b data-chord-name="F#7" data-chord-index="95" data-chord-scope-id="inline-chord-95">F#7</b>
Não sei por onde vou começar
</div><div class="kvMV"><b data-chord-name="B7(9)" data-chord-index="96" data-chord-scope-id="inline-chord-96">B7(9)</b>
    Toda hora que eu te vejo
</div><div class="kvMV"><b data-chord-name="B7(4)" data-chord-index="97" data-chord-scope-id="inline-chord-97">B7(4)</b>             <b data-chord-name="B7(9)" data-chord-index="98" data-chord-scope-id="inline-chord-98">B7(9)</b>
     Quase morro de desejo
</div><div class="kvMV"><b data-chord-name="D7(9)" data-chord-index="99" data-chord-scope-id="inline-chord-99">D7(9)</b>    <b data-chord-name="C#7" data-chord-index="100" data-chord-scope-id="inline-chord-100">C#7</b>   <b data-chord-name="F#m7" data-chord-index="101" data-chord-scope-id="inline-chord-101">F#m7</b>  <b data-chord-name="A7(13)" data-chord-index="102" data-chord-scope-id="inline-chord-102">A7(13)</b>
Acho que é paixão
</div><div class="kvMV">              <b data-chord-name="C#m7(5-)" data-chord-index="103" data-chord-scope-id="inline-chord-103">C#m7(5-)</b>    <b data-chord-name="F#7" data-chord-index="104" data-chord-scope-id="inline-chord-104">F#7</b>
A timidez tentou me calar
</div><div class="kvMV">                   <b data-chord-name="C#m7(5-)" data-chord-index="105" data-chord-scope-id="inline-chord-105">C#m7(5-)</b>    <b data-chord-name="F#7" data-chord-index="106" data-chord-scope-id="inline-chord-106">F#7</b>
Mas dessa vez não posso guardar

</div><div class="kvMV"><b data-chord-name="B7(9)" data-chord-index="107" data-chord-scope-id="inline-chord-107">B7(9)</b>
Toda hora eu te admiro
</div><div class="kvMV"><b data-chord-name="B7(4)" data-chord-index="108" data-chord-scope-id="inline-chord-108">B7(4)</b>             <b data-chord-name="B7(9)" data-chord-index="109" data-chord-scope-id="inline-chord-109">B7(9)</b>
    Toda hora eu te respiro
</div><div class="kvMV"><b data-chord-name="D7(9)" data-chord-index="110" data-chord-scope-id="inline-chord-110">D7(9)</b>    <b data-chord-name="C#7" data-chord-index="111" data-chord-scope-id="inline-chord-111">C#7</b>   <b data-chord-name="F#m7" data-chord-index="112" data-chord-scope-id="inline-chord-112">F#m7</b>  <b data-chord-name="A7(13)" data-chord-index="113" data-chord-scope-id="inline-chord-113">A7(13)</b>
Acho que é paixão

[Pré-Refrão]

</div><div class="kvMV">             <b data-chord-name="C#7" data-chord-index="114" data-chord-scope-id="inline-chord-114">C#7</b>  <b data-chord-name="A7/13" data-chord-index="115" data-chord-scope-id="inline-chord-115">A7/13</b>
Será que é amor
</div><div class="kvMV">        <b data-chord-name="D7M" data-chord-index="116" data-chord-scope-id="inline-chord-116">D7M</b>      <b data-chord-name="A/C#" data-chord-index="117" data-chord-scope-id="inline-chord-117">A/C#</b>
Parece muito mais
</div><div class="kvMV">                 <b data-chord-name="Bm7" data-chord-index="118" data-chord-scope-id="inline-chord-118">Bm7</b>  <b data-chord-name="Bm7/A" data-chord-index="119" data-chord-scope-id="inline-chord-119">Bm7/A</b>
Meu anjo minha flor
</div><div class="kvMV">          <b data-chord-name="G#m7(5-)" data-chord-index="120" data-chord-scope-id="inline-chord-120">G#m7(5-)</b>  <b data-chord-name="C#7" data-chord-index="121" data-chord-scope-id="inline-chord-121">C#7</b>
Minha canção de paz
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="122" data-chord-scope-id="inline-chord-122">F#m7</b>
A luz do teu olhar

</div><div class="kvMV"><b data-chord-name="Em7" data-chord-index="123" data-chord-scope-id="inline-chord-123">Em7</b>           <b data-chord-name="A7" data-chord-index="124" data-chord-scope-id="inline-chord-124">A7</b>    <b data-chord-name="D7M" data-chord-index="125" data-chord-scope-id="inline-chord-125">D7M</b>  <b data-chord-name="A/C#" data-chord-index="126" data-chord-scope-id="inline-chord-126">A/C#</b>
   Clareia o meu viver
</div><div class="kvMV">           <b data-chord-name="Bm7" data-chord-index="127" data-chord-scope-id="inline-chord-127">Bm7</b>       <b data-chord-name="E7" data-chord-index="128" data-chord-scope-id="inline-chord-128">E7</b>
Não posso mais ficar
</div><div class="kvMV">       <b data-chord-name="A7M" data-chord-index="129" data-chord-scope-id="inline-chord-129">A7M</b>          <b data-chord-name="Bm7" data-chord-index="130" data-chord-scope-id="inline-chord-130">Bm7</b>   <b data-chord-name="E7(4/9)" data-chord-index="131" data-chord-scope-id="inline-chord-131">E7(4/9)</b>
Sem você,  não deixa

[Refrão]

</div><div class="kvMV">             <b data-chord-name="A7M" data-chord-index="132" data-chord-scope-id="inline-chord-132">A7M</b>
Não deixa o nosso desejo
</div><div class="kvMV">   <b data-chord-name="E/G#" data-chord-index="133" data-chord-scope-id="inline-chord-133">E/G#</b>    <b data-chord-name="Em/G" data-chord-index="134" data-chord-scope-id="inline-chord-134">Em/G</b>  <b data-chord-name="F#7" data-chord-index="135" data-chord-scope-id="inline-chord-135">F#7</b>
Virar poeira
</div><div class="kvMV">      <b data-chord-name="B7(9)" data-chord-index="136" data-chord-scope-id="inline-chord-136">B7(9)</b>
Um oceano de amor
</div><div class="kvMV">         <b data-chord-name="E7" data-chord-index="137" data-chord-scope-id="inline-chord-137">E7</b>     <b data-chord-name="A7M" data-chord-index="138" data-chord-scope-id="inline-chord-138">A7M</b>  <b data-chord-name="Bm7" data-chord-index="139" data-chord-scope-id="inline-chord-139">Bm7</b>
Que não pode secar
</div><div class="kvMV">    <b data-chord-name="E7(4/9)" data-chord-index="140" data-chord-scope-id="inline-chord-140">E7(4/9)</b>    <b data-chord-name="A7M" data-chord-index="141" data-chord-scope-id="inline-chord-141">A7M</b>
Minha      paixão eu te juro
</div><div class="kvMV">       <b data-chord-name="E/G#" data-chord-index="142" data-chord-scope-id="inline-chord-142">E/G#</b>   <b data-chord-name="Em/G" data-chord-index="143" data-chord-scope-id="inline-chord-143">Em/G</b>   <b data-chord-name="F#7" data-chord-index="144" data-chord-scope-id="inline-chord-144">F#7</b>
É pra vida inteira
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="145" data-chord-scope-id="inline-chord-145">B7(9)</b>          <b data-chord-name="E7" data-chord-index="146" data-chord-scope-id="inline-chord-146">E7</b>      <b data-chord-name="A7M" data-chord-index="147" data-chord-scope-id="inline-chord-147">A7M</b>  <b data-chord-name="Bm7" data-chord-index="148" data-chord-scope-id="inline-chord-148">Bm7</b>
E você pode usar e abusar de amar

</div><div class="kvMV">     <b data-chord-name="E7(4/9)" data-chord-index="149" data-chord-scope-id="inline-chord-149">E7(4/9)</b>   <b data-chord-name="A7M" data-chord-index="150" data-chord-scope-id="inline-chord-150">A7M</b>
Não deixa   o nosso desejo
</div><div class="kvMV">   <b data-chord-name="E/G#" data-chord-index="151" data-chord-scope-id="inline-chord-151">E/G#</b>    <b data-chord-name="Em/G" data-chord-index="152" data-chord-scope-id="inline-chord-152">Em/G</b>  <b data-chord-name="F#7" data-chord-index="153" data-chord-scope-id="inline-chord-153">F#7</b>
Virar poeira
</div><div class="kvMV">      <b data-chord-name="B7(9)" data-chord-index="154" data-chord-scope-id="inline-chord-154">B7(9)</b>
Um oceano de amor
</div><div class="kvMV">         <b data-chord-name="E7" data-chord-index="155" data-chord-scope-id="inline-chord-155">E7</b>     <b data-chord-name="A7M" data-chord-index="156" data-chord-scope-id="inline-chord-156">A7M</b>  <b data-chord-name="Bm7" data-chord-index="157" data-chord-scope-id="inline-chord-157">Bm7</b>
Que não pode secar
</div><div class="kvMV">    <b data-chord-name="E7(4/9)" data-chord-index="158" data-chord-scope-id="inline-chord-158">E7(4/9)</b>    <b data-chord-name="A7M" data-chord-index="159" data-chord-scope-id="inline-chord-159">A7M</b>
Minha      paixão eu te juro
</div><div class="kvMV">       <b data-chord-name="E/G#" data-chord-index="160" data-chord-scope-id="inline-chord-160">E/G#</b>      <b data-chord-name="Em/G" data-chord-index="161" data-chord-scope-id="inline-chord-161">Em/G</b>  <b data-chord-name="F#7" data-chord-index="162" data-chord-scope-id="inline-chord-162">F#7</b>
É pra vida inteira
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="163" data-chord-scope-id="inline-chord-163">B7(9)</b>          <b data-chord-name="E7" data-chord-index="164" data-chord-scope-id="inline-chord-164">E7</b>      <b data-chord-name="A7M" data-chord-index="165" data-chord-scope-id="inline-chord-165">A7M</b>
E você pode usar e abusar de amar
</div><div class="kvMV">          <b data-chord-name="Bm7" data-chord-index="166" data-chord-scope-id="inline-chord-166">Bm7</b>
Não deixa

</div><div class="kvMV">     <b data-chord-name="E7(4/9)" data-chord-index="167" data-chord-scope-id="inline-chord-167">E7(4/9)</b>  <b data-chord-name="A7M" data-chord-index="168" data-chord-scope-id="inline-chord-168">A7M</b>
Não deixa o  nosso desejo
</div><div class="kvMV">   <b data-chord-name="E/G#" data-chord-index="169" data-chord-scope-id="inline-chord-169">E/G#</b>    <b data-chord-name="Em/G" data-chord-index="170" data-chord-scope-id="inline-chord-170">Em/G</b>  <b data-chord-name="F#7" data-chord-index="171" data-chord-scope-id="inline-chord-171">F#7</b>
Virar poeira
</div><div class="kvMV">      <b data-chord-name="B7(9)" data-chord-index="172" data-chord-scope-id="inline-chord-172">B7(9)</b>
Um oceano de amor
</div><div class="kvMV">         <b data-chord-name="E7" data-chord-index="173" data-chord-scope-id="inline-chord-173">E7</b>     <b data-chord-name="A7M" data-chord-index="174" data-chord-scope-id="inline-chord-174">A7M</b>  <b data-chord-name="Bm7" data-chord-index="175" data-chord-scope-id="inline-chord-175">Bm7</b>
Que não pode secar
</div><div class="kvMV">    <b data-chord-name="E7(4/9)" data-chord-index="176" data-chord-scope-id="inline-chord-176">E7(4/9)</b>    <b data-chord-name="A7M" data-chord-index="177" data-chord-scope-id="inline-chord-177">A7M</b>
Minha      paixão eu te juro
</div><div class="kvMV">       <b data-chord-name="E/G#" data-chord-index="178" data-chord-scope-id="inline-chord-178">E/G#</b>   <b data-chord-name="Em/G" data-chord-index="179" data-chord-scope-id="inline-chord-179">Em/G</b>   <b data-chord-name="F#7" data-chord-index="180" data-chord-scope-id="inline-chord-180">F#7</b>
É pra vida inteira
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="181" data-chord-scope-id="inline-chord-181">B7(9)</b>          <b data-chord-name="E7" data-chord-index="182" data-chord-scope-id="inline-chord-182">E7</b>      <b data-chord-name="A7M" data-chord-index="183" data-chord-scope-id="inline-chord-183">A7M</b>  <b data-chord-name="Bm7" data-chord-index="184" data-chord-scope-id="inline-chord-184">Bm7</b>
E você pode usar e abusar de amar

</div><div class="kvMV">     <b data-chord-name="E7(4/9)" data-chord-index="185" data-chord-scope-id="inline-chord-185">E7(4/9)</b>   <b data-chord-name="A7M" data-chord-index="186" data-chord-scope-id="inline-chord-186">A7M</b>
Não deixa   o nosso desejo
</div><div class="kvMV">   <b data-chord-name="E/G#" data-chord-index="187" data-chord-scope-id="inline-chord-187">E/G#</b>    <b data-chord-name="Em/G" data-chord-index="188" data-chord-scope-id="inline-chord-188">Em/G</b>  <b data-chord-name="F#7" data-chord-index="189" data-chord-scope-id="inline-chord-189">F#7</b>
Virar poeira
</div><div class="kvMV">      <b data-chord-name="B7(9)" data-chord-index="190" data-chord-scope-id="inline-chord-190">B7(9)</b>
Um oceano de amor
</div><div class="kvMV">         <b data-chord-name="E7" data-chord-index="191" data-chord-scope-id="inline-chord-191">E7</b>     <b data-chord-name="A7M" data-chord-index="192" data-chord-scope-id="inline-chord-192">A7M</b>  <b data-chord-name="Bm7" data-chord-index="193" data-chord-scope-id="inline-chord-193">Bm7</b>
Que não pode secar
</div><div class="kvMV">    <b data-chord-name="E7(4/9)" data-chord-index="194" data-chord-scope-id="inline-chord-194">E7(4/9)</b>    <b data-chord-name="A7M" data-chord-index="195" data-chord-scope-id="inline-chord-195">A7M</b>
Minha      paixão eu te juro
</div><div class="kvMV">       <b data-chord-name="E/G#" data-chord-index="196" data-chord-scope-id="inline-chord-196">E/G#</b>      <b data-chord-name="Em/G" data-chord-index="197" data-chord-scope-id="inline-chord-197">Em/G</b>  <b data-chord-name="F#7" data-chord-index="198" data-chord-scope-id="inline-chord-198">F#7</b>
É pra vida inteira
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="199" data-chord-scope-id="inline-chord-199">B7(9)</b>          <b data-chord-name="E7" data-chord-index="200" data-chord-scope-id="inline-chord-200">E7</b>      <b data-chord-name="A7M" data-chord-index="201" data-chord-scope-id="inline-chord-201">A7M</b>  <b data-chord-name="F#7" data-chord-index="202" data-chord-scope-id="inline-chord-202">F#7</b>
E você pode usar e abusar de amar
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="203" data-chord-scope-id="inline-chord-203">B7(9)</b>          <b data-chord-name="E7" data-chord-index="204" data-chord-scope-id="inline-chord-204">E7</b>      <b data-chord-name="C#m7(5-)" data-chord-index="205" data-chord-scope-id="inline-chord-205">C#m7(5-)</b>  <b data-chord-name="F#7" data-chord-index="206" data-chord-scope-id="inline-chord-206">F#7</b>
E você pode usar e abusar de amar
</div><div class="kvMV">        <b data-chord-name="B7(9)" data-chord-index="207" data-chord-scope-id="inline-chord-207">B7(9)</b>          <b data-chord-name="E7" data-chord-index="208" data-chord-scope-id="inline-chord-208">E7</b>      <b data-chord-name="F7M" data-chord-index="209" data-chord-scope-id="inline-chord-209">F7M</b>
E você pode usar e abusar de amar

</div><div class="kvMV">[Final] <b data-chord-name="A7M" data-chord-index="210" data-chord-scope-id="inline-chord-210">A7M</b>  <b data-chord-name="A7M(9)" data-chord-index="211" data-chord-scope-id="inline-chord-211">A7M(9)</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function SeraQueAmorPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/arlindo-cruz/sera-que-amor/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="arlindo-cruz" songSlug="sera-que-amor" />
      <FloatingMenu />
    </>
  );
}
