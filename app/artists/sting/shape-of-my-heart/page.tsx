import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/sting/shape-of-my-heart/

const cifra = `Sting - Shape Of My Heart

<div class="kvMV">[Intro] <b data-chord-name="F#m" data-chord-index="0" data-chord-scope-id="inline-chord-0">F#m</b>  <b data-chord-name="E6" data-chord-index="1" data-chord-scope-id="inline-chord-1">E6</b>  <b data-chord-name="D6" data-chord-index="2" data-chord-scope-id="inline-chord-2">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="3" data-chord-scope-id="inline-chord-3">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="4" data-chord-scope-id="inline-chord-4">C#7</b>
</div><div class="kvMV">        <b data-chord-name="F#m6-" data-chord-index="5" data-chord-scope-id="inline-chord-5">F#m6-</b>  <b data-chord-name="E6" data-chord-index="6" data-chord-scope-id="inline-chord-6">E6</b>  <b data-chord-name="D6" data-chord-index="7" data-chord-scope-id="inline-chord-7">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="8" data-chord-scope-id="inline-chord-8">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="9" data-chord-scope-id="inline-chord-9">C#7</b>
</div><div class="kvMV">        <b data-chord-name="D6" data-chord-index="10" data-chord-scope-id="inline-chord-10">D6</b>  <b data-chord-name="A" data-chord-index="11" data-chord-scope-id="inline-chord-11">A</b>  <b data-chord-name="C#7" data-chord-index="12" data-chord-scope-id="inline-chord-12">C#7</b>  <b data-chord-name="D" data-chord-index="13" data-chord-scope-id="inline-chord-13">D</b>  <b data-chord-name="G#m7(11)" data-chord-index="14" data-chord-scope-id="inline-chord-14">G#m7(11)</b>  <b data-chord-name="F#m" data-chord-index="15" data-chord-scope-id="inline-chord-15">F#m</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Dedilhado]
Parte 1 de 3
   <b data-chord-name="F#m" data-chord-index="16" data-chord-scope-id="inline-chord-16">F#m</b>           <b data-chord-name="E6" data-chord-index="17" data-chord-scope-id="inline-chord-17">E6</b>       <b data-chord-name="D6" data-chord-index="18" data-chord-scope-id="inline-chord-18">D6</b>        <b data-chord-name="C#7(4)" data-chord-index="19" data-chord-scope-id="inline-chord-19">C#7(4)</b> <b data-chord-name="C#7" data-chord-index="20" data-chord-scope-id="inline-chord-20">C#7</b>
E|----------------------------------------------------| 
B|-10------10---9-----9---7-----7---7------6----------| 
G|------------------6---------4-----4------4----------| 
D|------11--------6---------4-----------6-------------| 
A|-9--9---------7---------5---------4-----------------| 
E|----------------------------------------------------| 
</span>
<span class="tab">Parte 2 de 3
   <b data-chord-name="F#m6-" data-chord-index="21" data-chord-scope-id="inline-chord-21">F#m6-</b>        <b data-chord-name="E6" data-chord-index="22" data-chord-scope-id="inline-chord-22">E6</b>        <b data-chord-name="D6" data-chord-index="23" data-chord-scope-id="inline-chord-23">D6</b>        <b data-chord-name="C#7(4)" data-chord-index="24" data-chord-scope-id="inline-chord-24">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="25" data-chord-scope-id="inline-chord-25">C#7</b>       
E|----------------------------------------------------| 
B|-10------10---9-----9---7-----7---7-------6---------| 
G|------------------6---------4-----4-------4---------| 
D|------12--------6---------4------------6------------| 
A|-9--9---------7---------5---------4-----------------| 
E|----------------------------------------------------| 
</span>
<span class="tab">Parte 3 de 3
   <b data-chord-name="D6" data-chord-index="26" data-chord-scope-id="inline-chord-26">D6</b>              <b data-chord-name="A" data-chord-index="27" data-chord-scope-id="inline-chord-27">A</b>    <b data-chord-name="C#7" data-chord-index="28" data-chord-scope-id="inline-chord-28">C#7</b>      <b data-chord-name="D" data-chord-index="29" data-chord-scope-id="inline-chord-29">D</b>      <b data-chord-name="G#m7(11)" data-chord-index="30" data-chord-scope-id="inline-chord-30">G#m7(11)</b> <b data-chord-name="F#m" data-chord-index="31" data-chord-scope-id="inline-chord-31">F#m</b>
E|---------5---------------------2-0-------------2----| 
B|-----7-----7---------------6---3---3---2-------2----| 
G|---4---4-----4---4-2-------4---2-------4-------2----| 
D|-----------------2-------6-----0-------4-------4----| 
A|-5---------------0-----4-----------------------4----| 
E|---------------------------------------4-------2----| 
                                                 ↓      
</span></div>
[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="F#m" data-chord-index="32" data-chord-scope-id="inline-chord-32">F#m</b>               <b data-chord-name="E6" data-chord-index="33" data-chord-scope-id="inline-chord-33">E6</b>
    He deals the cards
</div><div class="kvMV">      <b data-chord-name="D6" data-chord-index="34" data-chord-scope-id="inline-chord-34">D6</b>        <b data-chord-name="C#7(4)" data-chord-index="35" data-chord-scope-id="inline-chord-35">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="36" data-chord-scope-id="inline-chord-36">C#7</b>
As a meditation
</div><div class="kvMV"><b data-chord-name="F#m6-" data-chord-index="37" data-chord-scope-id="inline-chord-37">F#m6-</b>                <b data-chord-name="E6" data-chord-index="38" data-chord-scope-id="inline-chord-38">E6</b>
      And those he plays
</div><div class="kvMV">          <b data-chord-name="D6" data-chord-index="39" data-chord-scope-id="inline-chord-39">D6</b>  <b data-chord-name="C#7(11)" data-chord-index="40" data-chord-scope-id="inline-chord-40">C#7(11)</b>  <b data-chord-name="C#7" data-chord-index="41" data-chord-scope-id="inline-chord-41">C#7</b>
Never suspect
</div><div class="kvMV"><b data-chord-name="D6" data-chord-index="42" data-chord-scope-id="inline-chord-42">D6</b>
   He doesn&#x27;t play
</div><div class="kvMV">         <b data-chord-name="A" data-chord-index="43" data-chord-scope-id="inline-chord-43">A</b>        <b data-chord-name="C#7" data-chord-index="44" data-chord-scope-id="inline-chord-44">C#7</b>
For the money he wins
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="45" data-chord-scope-id="inline-chord-45">D</b>              <b data-chord-name="G#m7(11)" data-chord-index="46" data-chord-scope-id="inline-chord-46">G#m7(11)</b>  <b data-chord-name="F#m" data-chord-index="47" data-chord-scope-id="inline-chord-47">F#m</b>
  He doesn&#x27;t play for   respect

</div><div class="kvMV"><b data-chord-name="F#m" data-chord-index="48" data-chord-scope-id="inline-chord-48">F#m</b>               <b data-chord-name="E6" data-chord-index="49" data-chord-scope-id="inline-chord-49">E6</b>
    He deals the cards
</div><div class="kvMV">             <b data-chord-name="D6" data-chord-index="50" data-chord-scope-id="inline-chord-50">D6</b>     <b data-chord-name="C#7(4)" data-chord-index="51" data-chord-scope-id="inline-chord-51">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="52" data-chord-scope-id="inline-chord-52">C#7</b>
 To find the answer
</div><div class="kvMV"><b data-chord-name="F#m6-" data-chord-index="53" data-chord-scope-id="inline-chord-53">F#m6-</b>             <b data-chord-name="E6" data-chord-index="54" data-chord-scope-id="inline-chord-54">E6</b>
      The sacred geometry
</div><div class="kvMV">      <b data-chord-name="D6" data-chord-index="55" data-chord-scope-id="inline-chord-55">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="56" data-chord-scope-id="inline-chord-56">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="57" data-chord-scope-id="inline-chord-57">C#7</b>
Of chance
</div><div class="kvMV"><b data-chord-name="D6" data-chord-index="58" data-chord-scope-id="inline-chord-58">D6</b>                       <b data-chord-name="A" data-chord-index="59" data-chord-scope-id="inline-chord-59">A</b>      <b data-chord-name="C#7" data-chord-index="60" data-chord-scope-id="inline-chord-60">C#7</b>
   The hidden law of a probable outcome
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="61" data-chord-scope-id="inline-chord-61">D</b>              <b data-chord-name="G#m7(11)" data-chord-index="62" data-chord-scope-id="inline-chord-62">G#m7(11)</b>    <b data-chord-name="F#m" data-chord-index="63" data-chord-scope-id="inline-chord-63">F#m</b>
  The numbers lead a dance

[Refrão]

</div><div class="kvMV"><b data-chord-name="F#m" data-chord-index="64" data-chord-scope-id="inline-chord-64">F#m</b>                   <b data-chord-name="E6" data-chord-index="65" data-chord-scope-id="inline-chord-65">E6</b>
    I know that the spades
</div><div class="kvMV">      <b data-chord-name="D6" data-chord-index="66" data-chord-scope-id="inline-chord-66">D6</b>         <b data-chord-name="C#7(4)" data-chord-index="67" data-chord-scope-id="inline-chord-67">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="68" data-chord-scope-id="inline-chord-68">C#7</b>
Are swords of a soldier
</div><div class="kvMV"><b data-chord-name="F#m6-" data-chord-index="69" data-chord-scope-id="inline-chord-69">F#m6-</b>                   <b data-chord-name="E6" data-chord-index="70" data-chord-scope-id="inline-chord-70">E6</b>
      I know that the clubs
</div><div class="kvMV">                <b data-chord-name="D6" data-chord-index="71" data-chord-scope-id="inline-chord-71">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="72" data-chord-scope-id="inline-chord-72">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="73" data-chord-scope-id="inline-chord-73">C#7</b>
Are weapons of war
</div><div class="kvMV"><b data-chord-name="D6" data-chord-index="74" data-chord-scope-id="inline-chord-74">D6</b>
   I know that diamonds
</div><div class="kvMV">      <b data-chord-name="A" data-chord-index="75" data-chord-scope-id="inline-chord-75">A</b>             <b data-chord-name="C#7" data-chord-index="76" data-chord-scope-id="inline-chord-76">C#7</b>
Mean money for this art
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="77" data-chord-scope-id="inline-chord-77">D</b>              <b data-chord-name="G#m7(11)" data-chord-index="78" data-chord-scope-id="inline-chord-78">G#m7(11)</b>   <b data-chord-name="F#m" data-chord-index="79" data-chord-scope-id="inline-chord-79">F#m</b>
But that&#x27;s not the shape of my heart

[Segunda Parte]

</div><div class="kvMV"><b data-chord-name="F#m" data-chord-index="80" data-chord-scope-id="inline-chord-80">F#m</b>          <b data-chord-name="E6" data-chord-index="81" data-chord-scope-id="inline-chord-81">E6</b>
    He may play
</div><div class="kvMV">             <b data-chord-name="D6" data-chord-index="82" data-chord-scope-id="inline-chord-82">D6</b>      <b data-chord-name="C#7(4)" data-chord-index="83" data-chord-scope-id="inline-chord-83">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="84" data-chord-scope-id="inline-chord-84">C#7</b>
The jack of diamonds
</div><div class="kvMV"><b data-chord-name="F#m6-" data-chord-index="85" data-chord-scope-id="inline-chord-85">F#m6-</b>         <b data-chord-name="E6" data-chord-index="86" data-chord-scope-id="inline-chord-86">E6</b>
      He may lay the queen
</div><div class="kvMV">     <b data-chord-name="D6" data-chord-index="87" data-chord-scope-id="inline-chord-87">D6</b>   <b data-chord-name="C#7(4)" data-chord-index="88" data-chord-scope-id="inline-chord-88">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="89" data-chord-scope-id="inline-chord-89">C#7</b>
Of spades
</div><div class="kvMV"><b data-chord-name="D6" data-chord-index="90" data-chord-scope-id="inline-chord-90">D6</b>                   <b data-chord-name="A" data-chord-index="91" data-chord-scope-id="inline-chord-91">A</b>           <b data-chord-name="C#7" data-chord-index="92" data-chord-scope-id="inline-chord-92">C#7</b>
   He may conceal a king in his hand
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="93" data-chord-scope-id="inline-chord-93">D</b>              <b data-chord-name="G#m7(11)" data-chord-index="94" data-chord-scope-id="inline-chord-94">G#m7(11)</b>        <b data-chord-name="F#m" data-chord-index="95" data-chord-scope-id="inline-chord-95">F#m</b>
  While the memory of it fades

[Refrão]
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Dedilhado]
Parte 1 de 4
   <b data-chord-name="F#m" data-chord-index="96" data-chord-scope-id="inline-chord-96">F#m</b>           <b data-chord-name="E6" data-chord-index="97" data-chord-scope-id="inline-chord-97">E6</b>       <b data-chord-name="D6" data-chord-index="98" data-chord-scope-id="inline-chord-98">D6</b>        <b data-chord-name="C#7(4)" data-chord-index="99" data-chord-scope-id="inline-chord-99">C#7(4)</b> <b data-chord-name="C#7" data-chord-index="100" data-chord-scope-id="inline-chord-100">C#7</b>
E|----------------------------------------------------| 
B|-10------10---9-----9---7-----7---7------6----------| 
G|------------------6---------4-----4------4----------| 
D|------11--------6---------4-----------6-------------| 
A|-9--9---------7---------5---------4-----------------| 
E|----------------------------------------------------| 
</span>
<span class="tab">Parte 2 de 4
   <b data-chord-name="F#m6-" data-chord-index="101" data-chord-scope-id="inline-chord-101">F#m6-</b>        <b data-chord-name="E6" data-chord-index="102" data-chord-scope-id="inline-chord-102">E6</b>        <b data-chord-name="D6" data-chord-index="103" data-chord-scope-id="inline-chord-103">D6</b>        <b data-chord-name="C#7(4)" data-chord-index="104" data-chord-scope-id="inline-chord-104">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="105" data-chord-scope-id="inline-chord-105">C#7</b>       
E|----------------------------------------------------| 
B|-10------10---9-----9---7-----7---7-------6---------| 
G|------------------6---------4-----4-------4---------| 
D|------12--------6---------4------------6------------| 
A|-9--9---------7---------5---------4-----------------| 
E|----------------------------------------------------| 
</span>
<span class="tab">Parte 3 de 4
   <b data-chord-name="D6" data-chord-index="106" data-chord-scope-id="inline-chord-106">D6</b>              <b data-chord-name="A" data-chord-index="107" data-chord-scope-id="inline-chord-107">A</b>    <b data-chord-name="C#7" data-chord-index="108" data-chord-scope-id="inline-chord-108">C#7</b>      <b data-chord-name="D" data-chord-index="109" data-chord-scope-id="inline-chord-109">D</b>      <b data-chord-name="G#m7(11)" data-chord-index="110" data-chord-scope-id="inline-chord-110">G#m7(11)</b>
E|---------5---------------------2-0------------------| 
B|-----7-----6---------------6---3---3---2---2--------| 
G|---4---4-----4---4-2-------4---2-------4---4--------| 
D|-----------------2-------6-----0-------4-4---4------| 
A|-5---------------0-----4----------------------------| 
E|---------------------------------------4------------| 
</span>
<span class="tab"> Parte 4 de 4
   <b data-chord-name="F#m" data-chord-index="111" data-chord-scope-id="inline-chord-111">F#m</b>     <b data-chord-name="F#m7" data-chord-index="112" data-chord-scope-id="inline-chord-112">F#m7</b>      <b data-chord-name="D" data-chord-index="113" data-chord-scope-id="inline-chord-113">D</b>       <b data-chord-name="G#m7(11)" data-chord-index="114" data-chord-scope-id="inline-chord-114">G#m7(11)</b>
E|-------------------2--0-----------------------------| 
B|-2---2----2---2----3----3--2---2---2---2---2--------| 
G|-2---2----2---2----2-2-----4---4---4---4---4--------| 
D|-4-4---4--2-2---2--0-------4-4---4---4---4-4--------| 
A|----------------------------------------------------| 
E|-2--------2----------------4---------------4--------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="F#m" data-chord-index="115" data-chord-scope-id="inline-chord-115">F#m</b>                   <b data-chord-name="E6" data-chord-index="116" data-chord-scope-id="inline-chord-116">E6</b>
    I know that the spades
</div><div class="kvMV">      <b data-chord-name="D6" data-chord-index="117" data-chord-scope-id="inline-chord-117">D6</b>         <b data-chord-name="C#7(4)" data-chord-index="118" data-chord-scope-id="inline-chord-118">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="119" data-chord-scope-id="inline-chord-119">C#7</b>
Are swords of a soldier
</div><div class="kvMV"><b data-chord-name="F#m6-" data-chord-index="120" data-chord-scope-id="inline-chord-120">F#m6-</b>                   <b data-chord-name="E6" data-chord-index="121" data-chord-scope-id="inline-chord-121">E6</b>
      I know that the clubs
</div><div class="kvMV">                <b data-chord-name="D6" data-chord-index="122" data-chord-scope-id="inline-chord-122">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="123" data-chord-scope-id="inline-chord-123">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="124" data-chord-scope-id="inline-chord-124">C#7</b>
Are weapons of war
</div><div class="kvMV"><b data-chord-name="D6" data-chord-index="125" data-chord-scope-id="inline-chord-125">D6</b>
   I know that diamonds
</div><div class="kvMV">      <b data-chord-name="A" data-chord-index="126" data-chord-scope-id="inline-chord-126">A</b>             <b data-chord-name="C#7" data-chord-index="127" data-chord-scope-id="inline-chord-127">C#7</b>
Mean money for this art
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="128" data-chord-scope-id="inline-chord-128">D</b>
But that&#x27;s not the
</div><div class="kvMV">  <b data-chord-name="G#m7(11)" data-chord-index="129" data-chord-scope-id="inline-chord-129">G#m7(11)</b>   <b data-chord-name="F#m" data-chord-index="130" data-chord-scope-id="inline-chord-130">F#m</b>  <b data-chord-name="F#m7" data-chord-index="131" data-chord-scope-id="inline-chord-131">F#m7</b>
Shape of my heart
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="132" data-chord-scope-id="inline-chord-132">D</b>              <b data-chord-name="G#m7(11)" data-chord-index="133" data-chord-scope-id="inline-chord-133">G#m7(11)</b>
But that&#x27;s not the shape

Shape of my heart

</div><div class="kvMV">[Ponte] <b data-chord-name="C#m" data-chord-index="134" data-chord-scope-id="inline-chord-134">C#m</b>  <b data-chord-name="B6" data-chord-index="135" data-chord-scope-id="inline-chord-135">B6</b>  <b data-chord-name="A6" data-chord-index="136" data-chord-scope-id="inline-chord-136">A6</b>  <b data-chord-name="G#7(4)" data-chord-index="137" data-chord-scope-id="inline-chord-137">G#7(4)</b>  <b data-chord-name="G#7" data-chord-index="138" data-chord-scope-id="inline-chord-138">G#7</b>
</div><div class="kvMV">        <b data-chord-name="C#m6-" data-chord-index="139" data-chord-scope-id="inline-chord-139">C#m6-</b>  <b data-chord-name="B6" data-chord-index="140" data-chord-scope-id="inline-chord-140">B6</b>  <b data-chord-name="A6" data-chord-index="141" data-chord-scope-id="inline-chord-141">A6</b>  <b data-chord-name="G#7(4)" data-chord-index="142" data-chord-scope-id="inline-chord-142">G#7(4)</b>  <b data-chord-name="G#7" data-chord-index="143" data-chord-scope-id="inline-chord-143">G#7</b>
</div><div class="kvMV">        <b data-chord-name="A6" data-chord-index="144" data-chord-scope-id="inline-chord-144">A6</b>  <b data-chord-name="E" data-chord-index="145" data-chord-scope-id="inline-chord-145">E</b>  <b data-chord-name="G#7" data-chord-index="146" data-chord-scope-id="inline-chord-146">G#7</b>  <b data-chord-name="A" data-chord-index="147" data-chord-scope-id="inline-chord-147">A</b>  <b data-chord-name="D#m7" data-chord-index="148" data-chord-scope-id="inline-chord-148">D#m7</b>
</div><div class="kvMV">        <b data-chord-name="C#m" data-chord-index="149" data-chord-scope-id="inline-chord-149">C#m</b>  <b data-chord-name="C#m7" data-chord-index="150" data-chord-scope-id="inline-chord-150">C#m7</b>  <b data-chord-name="A" data-chord-index="151" data-chord-scope-id="inline-chord-151">A</b>  <b data-chord-name="G#7" data-chord-index="152" data-chord-scope-id="inline-chord-152">G#7</b>  <b data-chord-name="A" data-chord-index="153" data-chord-scope-id="inline-chord-153">A</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Dedilhado]
Parte 1 de 4
   <b data-chord-name="C#m" data-chord-index="154" data-chord-scope-id="inline-chord-154">C#m</b>      <b data-chord-name="B6" data-chord-index="155" data-chord-scope-id="inline-chord-155">B6</b>       <b data-chord-name="A6" data-chord-index="156" data-chord-scope-id="inline-chord-156">A6</b>       <b data-chord-name="G#7(4)" data-chord-index="157" data-chord-scope-id="inline-chord-157">G#7(4)</b>  <b data-chord-name="G#7" data-chord-index="158" data-chord-scope-id="inline-chord-158">G#7</b>
E|----------------------------------------------------| 
B|----------------------------------------------------| 
G|-9-----9--8-----8--6-----6--6-------5---------------| 
D|-----6--------6--------4----4-------4---------------| 
A|--------------------------------4-------------------| 
E|-9-9------7-7------5-5------4-----------------------| 
</span>
<span class="tab">Parte 2 de 4
   <b data-chord-name="C#m6-" data-chord-index="159" data-chord-scope-id="inline-chord-159">C#m6-</b>    <b data-chord-name="B6" data-chord-index="160" data-chord-scope-id="inline-chord-160">B6</b>       <b data-chord-name="A6" data-chord-index="161" data-chord-scope-id="inline-chord-161">A6</b>       <b data-chord-name="G#7(4)" data-chord-index="162" data-chord-scope-id="inline-chord-162">G#7(4)</b>  <b data-chord-name="G#7" data-chord-index="163" data-chord-scope-id="inline-chord-163">G#7</b>
E|----------------------------------------------------| 
B|----------------------------------------------------| 
G|-9-----9--8-----8--6-----6--6-------5---------------| 
D|-----7--------6--------4----4-------4---------------| 
A|--------------------------------4-------------------| 
E|-9-9------7-7------5-5------4-----------------------| 
</span>
<span class="tab">Parte 3 de 4
   <b data-chord-name="A6" data-chord-index="164" data-chord-scope-id="inline-chord-164">A6</b>             <b data-chord-name="E" data-chord-index="165" data-chord-scope-id="inline-chord-165">E</b>   <b data-chord-name="G#7" data-chord-index="166" data-chord-scope-id="inline-chord-166">G#7</b>       <b data-chord-name="A" data-chord-index="167" data-chord-scope-id="inline-chord-167">A</b>      <b data-chord-name="D#m7" data-chord-index="168" data-chord-scope-id="inline-chord-168">D#m7</b>
E|----------------------------------------------------| 
B|---------5---------------4----2-0----4---4----------| 
G|-----6-----6-------------5----2---2--6---6----------| 
D|---4---4-----4--4-2----4---4--2------4-4---4--------| 
A|----------------2-------------0------6--------------| 
E|-5--------------0----4------------------------------| 
</span>
<span class="tab">Parte 4 de 4
   <b data-chord-name="C#m" data-chord-index="169" data-chord-scope-id="inline-chord-169">C#m</b>     <b data-chord-name="C#m7" data-chord-index="170" data-chord-scope-id="inline-chord-170">C#m7</b>      <b data-chord-name="A" data-chord-index="171" data-chord-scope-id="inline-chord-171">A</b>       <b data-chord-name="G#7" data-chord-index="172" data-chord-scope-id="inline-chord-172">G#7</b>   <b data-chord-name="A" data-chord-index="173" data-chord-scope-id="inline-chord-173">A</b>
E|---------------------------4-----5------------------| 
B|-5---5----5---5----2--0----4-----5------------------| 
G|-6---6----4---4----2----2--5-----6------------------| 
D|-6-6---6--6-6---6--2-2-----4-----7------------------| 
A|-4--------4--------0-------6-----7------------------| 
E|---------------------------4-----5------------------| 
                             ↓     ↓                    
</span></div>
[Terceira Parte]

</div><div class="kvMV"><b data-chord-name="F#m" data-chord-index="174" data-chord-scope-id="inline-chord-174">F#m</b>           <b data-chord-name="E6" data-chord-index="175" data-chord-scope-id="inline-chord-175">E6</b>
    And if I told you
</div><div class="kvMV">        <b data-chord-name="D6" data-chord-index="176" data-chord-scope-id="inline-chord-176">D6</b>       <b data-chord-name="C#7(4)" data-chord-index="177" data-chord-scope-id="inline-chord-177">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="178" data-chord-scope-id="inline-chord-178">C#7</b>
That I loved you
</div><div class="kvMV"><b data-chord-name="F#m6-" data-chord-index="179" data-chord-scope-id="inline-chord-179">F#m6-</b>               <b data-chord-name="E6" data-chord-index="180" data-chord-scope-id="inline-chord-180">E6</b>
      You&#x27;d maybe think
</div><div class="kvMV">                    <b data-chord-name="D6" data-chord-index="181" data-chord-scope-id="inline-chord-181">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="182" data-chord-scope-id="inline-chord-182">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="183" data-chord-scope-id="inline-chord-183">C#7</b>
There&#x27;s something wrong
</div><div class="kvMV"><b data-chord-name="D6" data-chord-index="184" data-chord-scope-id="inline-chord-184">D6</b>                   <b data-chord-name="A" data-chord-index="185" data-chord-scope-id="inline-chord-185">A</b>          <b data-chord-name="C#7" data-chord-index="186" data-chord-scope-id="inline-chord-186">C#7</b>
   I&#x27;m not a man of too many faces
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="187" data-chord-scope-id="inline-chord-187">D</b>      <b data-chord-name="G#m7(11)" data-chord-index="188" data-chord-scope-id="inline-chord-188">G#m7(11)</b>          <b data-chord-name="F#m" data-chord-index="189" data-chord-scope-id="inline-chord-189">F#m</b>
  The mask I wear is one

</div><div class="kvMV"><b data-chord-name="F#m" data-chord-index="190" data-chord-scope-id="inline-chord-190">F#m</b>       <b data-chord-name="E6" data-chord-index="191" data-chord-scope-id="inline-chord-191">E6</b>
    But those who speak
</div><div class="kvMV">      <b data-chord-name="D6" data-chord-index="192" data-chord-scope-id="inline-chord-192">D6</b>     <b data-chord-name="C#7(4)" data-chord-index="193" data-chord-scope-id="inline-chord-193">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="194" data-chord-scope-id="inline-chord-194">C#7</b>
Know nothing
</div><div class="kvMV"><b data-chord-name="F#m6-" data-chord-index="195" data-chord-scope-id="inline-chord-195">F#m6-</b>      <b data-chord-name="E6" data-chord-index="196" data-chord-scope-id="inline-chord-196">E6</b>
      And find out
</div><div class="kvMV">          <b data-chord-name="D6" data-chord-index="197" data-chord-scope-id="inline-chord-197">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="198" data-chord-scope-id="inline-chord-198">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="199" data-chord-scope-id="inline-chord-199">C#7</b>
To their cost
</div><div class="kvMV"><b data-chord-name="D6" data-chord-index="200" data-chord-scope-id="inline-chord-200">D6</b>
   Like those who curse their luck
</div><div class="kvMV">    <b data-chord-name="A" data-chord-index="201" data-chord-scope-id="inline-chord-201">A</b>         <b data-chord-name="C#7" data-chord-index="202" data-chord-scope-id="inline-chord-202">C#7</b>
In too many places
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="203" data-chord-scope-id="inline-chord-203">D</b>                <b data-chord-name="G#m7(11)" data-chord-index="204" data-chord-scope-id="inline-chord-204">G#m7(11)</b>     <b data-chord-name="F#m" data-chord-index="205" data-chord-scope-id="inline-chord-205">F#m</b>
  And those who fear are lost

[Refrão]

</div><div class="kvMV"><b data-chord-name="F#m" data-chord-index="206" data-chord-scope-id="inline-chord-206">F#m</b>                   <b data-chord-name="E6" data-chord-index="207" data-chord-scope-id="inline-chord-207">E6</b>
    I know that the spades
</div><div class="kvMV">      <b data-chord-name="D6" data-chord-index="208" data-chord-scope-id="inline-chord-208">D6</b>         <b data-chord-name="C#7(4)" data-chord-index="209" data-chord-scope-id="inline-chord-209">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="210" data-chord-scope-id="inline-chord-210">C#7</b>
Are swords of a soldier
</div><div class="kvMV"><b data-chord-name="F#m6-" data-chord-index="211" data-chord-scope-id="inline-chord-211">F#m6-</b>                   <b data-chord-name="E6" data-chord-index="212" data-chord-scope-id="inline-chord-212">E6</b>
      I know that the clubs
</div><div class="kvMV">                <b data-chord-name="D6" data-chord-index="213" data-chord-scope-id="inline-chord-213">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="214" data-chord-scope-id="inline-chord-214">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="215" data-chord-scope-id="inline-chord-215">C#7</b>
Are weapons of war
</div><div class="kvMV"><b data-chord-name="D6" data-chord-index="216" data-chord-scope-id="inline-chord-216">D6</b>
   I know that diamonds
</div><div class="kvMV">      <b data-chord-name="A" data-chord-index="217" data-chord-scope-id="inline-chord-217">A</b>             <b data-chord-name="C#7" data-chord-index="218" data-chord-scope-id="inline-chord-218">C#7</b>
Mean money for this art
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="219" data-chord-scope-id="inline-chord-219">D</b>
But that&#x27;s not the
</div><div class="kvMV">  <b data-chord-name="G#m7(11)" data-chord-index="220" data-chord-scope-id="inline-chord-220">G#m7(11)</b>   <b data-chord-name="F#m" data-chord-index="221" data-chord-scope-id="inline-chord-221">F#m</b>  <b data-chord-name="F#m7" data-chord-index="222" data-chord-scope-id="inline-chord-222">F#m7</b>
Shape of my heart
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="223" data-chord-scope-id="inline-chord-223">D</b>
But that&#x27;s not the
</div><div class="kvMV">  <b data-chord-name="G#m7(11)" data-chord-index="224" data-chord-scope-id="inline-chord-224">G#m7(11)</b>   <b data-chord-name="F#m" data-chord-index="225" data-chord-scope-id="inline-chord-225">F#m</b>  <b data-chord-name="F#m7" data-chord-index="226" data-chord-scope-id="inline-chord-226">F#m7</b>
Shape of my heart
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="227" data-chord-scope-id="inline-chord-227">D</b>              <b data-chord-name="G#m7(11)" data-chord-index="228" data-chord-scope-id="inline-chord-228">G#m7(11)</b>
But that&#x27;s not the shape

Shape of my heart

</div><div class="kvMV">[Final] <b data-chord-name="F#m" data-chord-index="229" data-chord-scope-id="inline-chord-229">F#m</b>  <b data-chord-name="E6" data-chord-index="230" data-chord-scope-id="inline-chord-230">E6</b>  <b data-chord-name="D6" data-chord-index="231" data-chord-scope-id="inline-chord-231">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="232" data-chord-scope-id="inline-chord-232">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="233" data-chord-scope-id="inline-chord-233">C#7</b>
</div><div class="kvMV">        <b data-chord-name="F#m6-" data-chord-index="234" data-chord-scope-id="inline-chord-234">F#m6-</b>  <b data-chord-name="E6" data-chord-index="235" data-chord-scope-id="inline-chord-235">E6</b>  <b data-chord-name="D6" data-chord-index="236" data-chord-scope-id="inline-chord-236">D6</b>  <b data-chord-name="C#7(4)" data-chord-index="237" data-chord-scope-id="inline-chord-237">C#7(4)</b>  <b data-chord-name="C#7" data-chord-index="238" data-chord-scope-id="inline-chord-238">C#7</b>  <b data-chord-name="F#m" data-chord-index="239" data-chord-scope-id="inline-chord-239">F#m</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function ShapeOfMyHeartPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/sting/shape-of-my-heart/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="sting"
        songSlug="shape-of-my-heart"
      />
      <FloatingMenu />
    </>
  );
}
