import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/sting/englishman-in-new-york/

const cifra = `Sting - Englishman In New York

<div class="kvMV">[Intro] <b data-chord-name="Em" data-chord-index="0" data-chord-scope-id="inline-chord-0">Em</b>  <b data-chord-name="A" data-chord-index="1" data-chord-scope-id="inline-chord-1">A</b>  <b data-chord-name="Bm" data-chord-index="2" data-chord-scope-id="inline-chord-2">Bm</b>  <b data-chord-name="Bm7" data-chord-index="3" data-chord-scope-id="inline-chord-3">Bm7</b>  <b data-chord-name="A" data-chord-index="4" data-chord-scope-id="inline-chord-4">A</b>

</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="5" data-chord-scope-id="inline-chord-5">Em</b>             <b data-chord-name="A" data-chord-index="6" data-chord-scope-id="inline-chord-6">A</b>            <b data-chord-name="Bm" data-chord-index="7" data-chord-scope-id="inline-chord-7">Bm</b>          <b data-chord-name="Bm7" data-chord-index="8" data-chord-scope-id="inline-chord-8">Bm7</b> <b data-chord-name="A" data-chord-index="9" data-chord-scope-id="inline-chord-9">A</b>
I don&#x27;t drink coffee I take tea my dear
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="10" data-chord-scope-id="inline-chord-10">Em</b>         <b data-chord-name="A" data-chord-index="11" data-chord-scope-id="inline-chord-11">A</b>                   <b data-chord-name="Bm" data-chord-index="12" data-chord-scope-id="inline-chord-12">Bm</b>   <b data-chord-name="Bm7" data-chord-index="13" data-chord-scope-id="inline-chord-13">Bm7</b> <b data-chord-name="A" data-chord-index="14" data-chord-scope-id="inline-chord-14">A</b>
I like my toast done on one side
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="15" data-chord-scope-id="inline-chord-15">Em</b>           <b data-chord-name="A" data-chord-index="16" data-chord-scope-id="inline-chord-16">A</b>            <b data-chord-name="Bm" data-chord-index="17" data-chord-scope-id="inline-chord-17">Bm</b>            <b data-chord-name="Bm7" data-chord-index="18" data-chord-scope-id="inline-chord-18">Bm7</b>  <b data-chord-name="A" data-chord-index="19" data-chord-scope-id="inline-chord-19">A</b>
And you can hear it in my accent when I talk
</div><div class="kvMV">        <b data-chord-name="Em" data-chord-index="20" data-chord-scope-id="inline-chord-20">Em</b>        <b data-chord-name="A" data-chord-index="21" data-chord-scope-id="inline-chord-21">A</b>       <b data-chord-name="Bm" data-chord-index="22" data-chord-scope-id="inline-chord-22">Bm</b>  <b data-chord-name="Bm7" data-chord-index="23" data-chord-scope-id="inline-chord-23">Bm7</b> <b data-chord-name="A" data-chord-index="24" data-chord-scope-id="inline-chord-24">A</b>
I&#x27;m an Englishman in New York

</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="25" data-chord-scope-id="inline-chord-25">Em</b>       <b data-chord-name="A" data-chord-index="26" data-chord-scope-id="inline-chord-26">A</b>           <b data-chord-name="Bm" data-chord-index="27" data-chord-scope-id="inline-chord-27">Bm</b>         <b data-chord-name="Bm7" data-chord-index="28" data-chord-scope-id="inline-chord-28">Bm7</b> <b data-chord-name="A" data-chord-index="29" data-chord-scope-id="inline-chord-29">A</b>
See me walking down Fifth Avenue
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="30" data-chord-scope-id="inline-chord-30">Em</b>         <b data-chord-name="A" data-chord-index="31" data-chord-scope-id="inline-chord-31">A</b>                <b data-chord-name="Bm" data-chord-index="32" data-chord-scope-id="inline-chord-32">Bm</b>  <b data-chord-name="Bm7" data-chord-index="33" data-chord-scope-id="inline-chord-33">Bm7</b> <b data-chord-name="A" data-chord-index="34" data-chord-scope-id="inline-chord-34">A</b>
A walking cane here at my side
</div><div class="kvMV">  <b data-chord-name="Em" data-chord-index="35" data-chord-scope-id="inline-chord-35">Em</b>.      <b data-chord-name="A" data-chord-index="36" data-chord-scope-id="inline-chord-36">A</b>              <b data-chord-name="Bm" data-chord-index="37" data-chord-scope-id="inline-chord-37">Bm</b>  <b data-chord-name="Bm7" data-chord-index="38" data-chord-scope-id="inline-chord-38">Bm7</b> <b data-chord-name="A" data-chord-index="39" data-chord-scope-id="inline-chord-39">A</b>
I take it everywhere I walk
</div><div class="kvMV">        <b data-chord-name="Em" data-chord-index="40" data-chord-scope-id="inline-chord-40">Em</b>        <b data-chord-name="A" data-chord-index="41" data-chord-scope-id="inline-chord-41">A</b>       <b data-chord-name="Bm" data-chord-index="42" data-chord-scope-id="inline-chord-42">Bm</b>  <b data-chord-name="Bm7" data-chord-index="43" data-chord-scope-id="inline-chord-43">Bm7</b> <b data-chord-name="A" data-chord-index="44" data-chord-scope-id="inline-chord-44">A</b>
I&#x27;m an Englishman in New York

</div><div class="kvMV">     <b data-chord-name="Em" data-chord-index="45" data-chord-scope-id="inline-chord-45">Em</b>      <b data-chord-name="A" data-chord-index="46" data-chord-scope-id="inline-chord-46">A</b>     <b data-chord-name="Bm" data-chord-index="47" data-chord-scope-id="inline-chord-47">Bm</b>          <b data-chord-name="Bm7" data-chord-index="48" data-chord-scope-id="inline-chord-48">Bm7</b>  <b data-chord-name="A" data-chord-index="49" data-chord-scope-id="inline-chord-49">A</b>
Ohh, I&#x27;m an alien, I&#x27;m a legal alien
</div><div class="kvMV">        <b data-chord-name="Em" data-chord-index="50" data-chord-scope-id="inline-chord-50">Em</b>        <b data-chord-name="A" data-chord-index="51" data-chord-scope-id="inline-chord-51">A</b>       <b data-chord-name="Bm" data-chord-index="52" data-chord-scope-id="inline-chord-52">Bm</b>  <b data-chord-name="Bm7" data-chord-index="53" data-chord-scope-id="inline-chord-53">Bm7</b> <b data-chord-name="A" data-chord-index="54" data-chord-scope-id="inline-chord-54">A</b>
I&#x27;m an Englishman in New York
</div><div class="kvMV">     <b data-chord-name="Em" data-chord-index="55" data-chord-scope-id="inline-chord-55">Em</b>      <b data-chord-name="A" data-chord-index="56" data-chord-scope-id="inline-chord-56">A</b>     <b data-chord-name="Bm" data-chord-index="57" data-chord-scope-id="inline-chord-57">Bm</b>          <b data-chord-name="Bm7" data-chord-index="58" data-chord-scope-id="inline-chord-58">Bm7</b>   <b data-chord-name="A" data-chord-index="59" data-chord-scope-id="inline-chord-59">A</b>
Ohh, I&#x27;m an alien, I&#x27;m a legal alien
</div><div class="kvMV">        <b data-chord-name="Em" data-chord-index="60" data-chord-scope-id="inline-chord-60">Em</b>        <b data-chord-name="A" data-chord-index="61" data-chord-scope-id="inline-chord-61">A</b>       <b data-chord-name="Bm" data-chord-index="62" data-chord-scope-id="inline-chord-62">Bm</b>  <b data-chord-name="Bm7" data-chord-index="63" data-chord-scope-id="inline-chord-63">Bm7</b> <b data-chord-name="A" data-chord-index="64" data-chord-scope-id="inline-chord-64">A</b>
I&#x27;m an Englishman in New York

</div><div class="kvMV">   <b data-chord-name="Em" data-chord-index="65" data-chord-scope-id="inline-chord-65">Em</b>       <b data-chord-name="A" data-chord-index="66" data-chord-scope-id="inline-chord-66">A</b>              <b data-chord-name="Bm" data-chord-index="67" data-chord-scope-id="inline-chord-67">Bm</b>         <b data-chord-name="Bm7" data-chord-index="68" data-chord-scope-id="inline-chord-68">Bm7</b> <b data-chord-name="A" data-chord-index="69" data-chord-scope-id="inline-chord-69">A</b>
If "manners maketh man" as someone said
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="70" data-chord-scope-id="inline-chord-70">Em</b>        <b data-chord-name="A" data-chord-index="71" data-chord-scope-id="inline-chord-71">A</b>                <b data-chord-name="Bm" data-chord-index="72" data-chord-scope-id="inline-chord-72">Bm</b>  <b data-chord-name="Bm7" data-chord-index="73" data-chord-scope-id="inline-chord-73">Bm7</b> <b data-chord-name="A" data-chord-index="74" data-chord-scope-id="inline-chord-74">A</b>
Then he&#x27;s the hero of the day
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="75" data-chord-scope-id="inline-chord-75">Em</b>           <b data-chord-name="A" data-chord-index="76" data-chord-scope-id="inline-chord-76">A</b>           <b data-chord-name="Bm" data-chord-index="77" data-chord-scope-id="inline-chord-77">Bm</b>            <b data-chord-name="Bm7" data-chord-index="78" data-chord-scope-id="inline-chord-78">Bm7</b>  <b data-chord-name="A" data-chord-index="79" data-chord-scope-id="inline-chord-79">A</b>
It takes a man to suffer ignorance and smile
</div><div class="kvMV">   <b data-chord-name="Em" data-chord-index="80" data-chord-scope-id="inline-chord-80">Em</b>           <b data-chord-name="A" data-chord-index="81" data-chord-scope-id="inline-chord-81">A</b>.              <b data-chord-name="Bm" data-chord-index="82" data-chord-scope-id="inline-chord-82">Bm</b>  <b data-chord-name="Bm7" data-chord-index="83" data-chord-scope-id="inline-chord-83">Bm7</b> <b data-chord-name="A" data-chord-index="84" data-chord-scope-id="inline-chord-84">A</b>
Be yourself no matter what they say

</div><div class="kvMV">     <b data-chord-name="Em" data-chord-index="85" data-chord-scope-id="inline-chord-85">Em</b>      <b data-chord-name="A" data-chord-index="86" data-chord-scope-id="inline-chord-86">A</b>     <b data-chord-name="Bm" data-chord-index="87" data-chord-scope-id="inline-chord-87">Bm</b>          <b data-chord-name="Bm7" data-chord-index="88" data-chord-scope-id="inline-chord-88">Bm7</b>  <b data-chord-name="A" data-chord-index="89" data-chord-scope-id="inline-chord-89">A</b>
Ohh, I&#x27;m an alien, I&#x27;m a legal alien
</div><div class="kvMV">        <b data-chord-name="Em" data-chord-index="90" data-chord-scope-id="inline-chord-90">Em</b>        <b data-chord-name="A" data-chord-index="91" data-chord-scope-id="inline-chord-91">A</b>       <b data-chord-name="Bm" data-chord-index="92" data-chord-scope-id="inline-chord-92">Bm</b>  <b data-chord-name="Bm7" data-chord-index="93" data-chord-scope-id="inline-chord-93">Bm7</b> <b data-chord-name="A" data-chord-index="94" data-chord-scope-id="inline-chord-94">A</b>
I&#x27;m an Englishman in New York
</div><div class="kvMV">     <b data-chord-name="Em" data-chord-index="95" data-chord-scope-id="inline-chord-95">Em</b>      <b data-chord-name="A" data-chord-index="96" data-chord-scope-id="inline-chord-96">A</b>     <b data-chord-name="Bm" data-chord-index="97" data-chord-scope-id="inline-chord-97">Bm</b>          <b data-chord-name="Bm7" data-chord-index="98" data-chord-scope-id="inline-chord-98">Bm7</b>  <b data-chord-name="A" data-chord-index="99" data-chord-scope-id="inline-chord-99">A</b>
Ohh, I&#x27;m an alien, I&#x27;m a legal alien
</div><div class="kvMV">        <b data-chord-name="Em" data-chord-index="100" data-chord-scope-id="inline-chord-100">Em</b>        <b data-chord-name="A7" data-chord-index="101" data-chord-scope-id="inline-chord-101">A7</b>       <b data-chord-name="Bm" data-chord-index="102" data-chord-scope-id="inline-chord-102">Bm</b>  <b data-chord-name="Bm7" data-chord-index="103" data-chord-scope-id="inline-chord-103">Bm7</b> <b data-chord-name="A" data-chord-index="104" data-chord-scope-id="inline-chord-104">A</b>
I&#x27;m an Englishman in New York

</div><div class="kvMV"><b data-chord-name="D" data-chord-index="105" data-chord-scope-id="inline-chord-105">D</b>                       <b data-chord-name="A" data-chord-index="106" data-chord-scope-id="inline-chord-106">A</b>         <b data-chord-name="A7" data-chord-index="107" data-chord-scope-id="inline-chord-107">A7</b>
Modesty, propriety can lead to notoriety
</div><div class="kvMV"><b data-chord-name="Bm" data-chord-index="108" data-chord-scope-id="inline-chord-108">Bm</b>           <b data-chord-name="Bm7" data-chord-index="109" data-chord-scope-id="inline-chord-109">Bm7</b>             <b data-chord-name="F#" data-chord-index="110" data-chord-scope-id="inline-chord-110">F#</b>
You could end up as the only one
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="111" data-chord-scope-id="inline-chord-111">G</b>                        <b data-chord-name="A" data-chord-index="112" data-chord-scope-id="inline-chord-112">A</b>
Gentleness, sobriety are rare in this society
</div><div class="kvMV">   <b data-chord-name="A#°" data-chord-index="113" data-chord-scope-id="inline-chord-113">A#°</b>                                 <b data-chord-name="Bm" data-chord-index="114" data-chord-scope-id="inline-chord-114">Bm</b>
At night a candle&#x27;s brighter than the sun

</div><div class="kvMV">[Solo] <b data-chord-name="Em" data-chord-index="115" data-chord-scope-id="inline-chord-115">Em</b>  <b data-chord-name="A" data-chord-index="116" data-chord-scope-id="inline-chord-116">A</b>  <b data-chord-name="Bm" data-chord-index="117" data-chord-scope-id="inline-chord-117">Bm</b>  <b data-chord-name="Bm7" data-chord-index="118" data-chord-scope-id="inline-chord-118">Bm7</b>  <b data-chord-name="A" data-chord-index="119" data-chord-scope-id="inline-chord-119">A</b>

</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="120" data-chord-scope-id="inline-chord-120">Em</b>               <b data-chord-name="A" data-chord-index="121" data-chord-scope-id="inline-chord-121">A</b>                    <b data-chord-name="Bm" data-chord-index="122" data-chord-scope-id="inline-chord-122">Bm</b>  <b data-chord-name="Bm7" data-chord-index="123" data-chord-scope-id="inline-chord-123">Bm7</b> <b data-chord-name="A" data-chord-index="124" data-chord-scope-id="inline-chord-124">A</b>
Takes more than combat gear to make a man
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="125" data-chord-scope-id="inline-chord-125">Em</b>               <b data-chord-name="A" data-chord-index="126" data-chord-scope-id="inline-chord-126">A</b>            <b data-chord-name="Bm" data-chord-index="127" data-chord-scope-id="inline-chord-127">Bm</b>  <b data-chord-name="Bm7" data-chord-index="128" data-chord-scope-id="inline-chord-128">Bm7</b> <b data-chord-name="A" data-chord-index="129" data-chord-scope-id="inline-chord-129">A</b>
Takes more than license for a gun
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="130" data-chord-scope-id="inline-chord-130">Em</b>            <b data-chord-name="A" data-chord-index="131" data-chord-scope-id="inline-chord-131">A</b>          <b data-chord-name="Bm" data-chord-index="132" data-chord-scope-id="inline-chord-132">Bm</b>                 <b data-chord-name="Bm7" data-chord-index="133" data-chord-scope-id="inline-chord-133">Bm7</b> <b data-chord-name="A" data-chord-index="134" data-chord-scope-id="inline-chord-134">A</b>
Confront your enemies, avoid them when you can
</div><div class="kvMV">   <b data-chord-name="Em" data-chord-index="135" data-chord-scope-id="inline-chord-135">Em</b>            <b data-chord-name="A" data-chord-index="136" data-chord-scope-id="inline-chord-136">A</b>               <b data-chord-name="Bm" data-chord-index="137" data-chord-scope-id="inline-chord-137">Bm</b>  <b data-chord-name="Bm7" data-chord-index="138" data-chord-scope-id="inline-chord-138">Bm7</b> <b data-chord-name="A" data-chord-index="139" data-chord-scope-id="inline-chord-139">A</b>
A gentleman will walk but never run

</div><div class="kvMV">   <b data-chord-name="Em" data-chord-index="140" data-chord-scope-id="inline-chord-140">Em</b>       <b data-chord-name="A" data-chord-index="141" data-chord-scope-id="inline-chord-141">A</b>              <b data-chord-name="Bm" data-chord-index="142" data-chord-scope-id="inline-chord-142">Bm</b>         <b data-chord-name="Bm7" data-chord-index="143" data-chord-scope-id="inline-chord-143">Bm7</b> <b data-chord-name="A" data-chord-index="144" data-chord-scope-id="inline-chord-144">A</b>
If "manners maketh man" as someone said
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="145" data-chord-scope-id="inline-chord-145">Em</b>        <b data-chord-name="A" data-chord-index="146" data-chord-scope-id="inline-chord-146">A</b>               <b data-chord-name="Bm" data-chord-index="147" data-chord-scope-id="inline-chord-147">Bm</b>  <b data-chord-name="Bm7" data-chord-index="148" data-chord-scope-id="inline-chord-148">Bm7</b> <b data-chord-name="A" data-chord-index="149" data-chord-scope-id="inline-chord-149">A</b>
Then he&#x27;s the hero of the day
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="150" data-chord-scope-id="inline-chord-150">Em</b>           <b data-chord-name="A" data-chord-index="151" data-chord-scope-id="inline-chord-151">A</b>           <b data-chord-name="Bm" data-chord-index="152" data-chord-scope-id="inline-chord-152">Bm</b>            <b data-chord-name="Bm7" data-chord-index="153" data-chord-scope-id="inline-chord-153">Bm7</b>  <b data-chord-name="A" data-chord-index="154" data-chord-scope-id="inline-chord-154">A</b>
It takes a man to suffer ignorance and smile
</div><div class="kvMV">   <b data-chord-name="Em" data-chord-index="155" data-chord-scope-id="inline-chord-155">Em</b>           <b data-chord-name="A" data-chord-index="156" data-chord-scope-id="inline-chord-156">A</b>               <b data-chord-name="Bm" data-chord-index="157" data-chord-scope-id="inline-chord-157">Bm</b>  <b data-chord-name="Bm7" data-chord-index="158" data-chord-scope-id="inline-chord-158">Bm7</b> <b data-chord-name="A" data-chord-index="159" data-chord-scope-id="inline-chord-159">A</b>
Be yourself no matter what they say
</div><div class="kvMV">   <b data-chord-name="Em" data-chord-index="160" data-chord-scope-id="inline-chord-160">Em</b>           <b data-chord-name="A" data-chord-index="161" data-chord-scope-id="inline-chord-161">A</b>               <b data-chord-name="Bm" data-chord-index="162" data-chord-scope-id="inline-chord-162">Bm</b>  <b data-chord-name="Bm7" data-chord-index="163" data-chord-scope-id="inline-chord-163">Bm7</b> <b data-chord-name="A" data-chord-index="164" data-chord-scope-id="inline-chord-164">A</b>
Be yourself no matter what they say
</div><div class="kvMV">   <b data-chord-name="Em" data-chord-index="165" data-chord-scope-id="inline-chord-165">Em</b>           <b data-chord-name="A" data-chord-index="166" data-chord-scope-id="inline-chord-166">A</b>               <b data-chord-name="Bm" data-chord-index="167" data-chord-scope-id="inline-chord-167">Bm</b>  <b data-chord-name="Bm7" data-chord-index="168" data-chord-scope-id="inline-chord-168">Bm7</b> <b data-chord-name="A" data-chord-index="169" data-chord-scope-id="inline-chord-169">A</b>
Be yourself no matter what they say

</div><div class="kvMV">     <b data-chord-name="Em" data-chord-index="170" data-chord-scope-id="inline-chord-170">Em</b>      <b data-chord-name="A" data-chord-index="171" data-chord-scope-id="inline-chord-171">A</b>     <b data-chord-name="Bm" data-chord-index="172" data-chord-scope-id="inline-chord-172">Bm</b>          <b data-chord-name="Bm7" data-chord-index="173" data-chord-scope-id="inline-chord-173">Bm7</b>  <b data-chord-name="A" data-chord-index="174" data-chord-scope-id="inline-chord-174">A</b>
Ohh, I&#x27;m an alien, I&#x27;m a legal alien

(Be yourself no matter what they say)
</div><div class="kvMV">        <b data-chord-name="Em" data-chord-index="175" data-chord-scope-id="inline-chord-175">Em</b>        <b data-chord-name="A" data-chord-index="176" data-chord-scope-id="inline-chord-176">A</b>       <b data-chord-name="Bm" data-chord-index="177" data-chord-scope-id="inline-chord-177">Bm</b>  <b data-chord-name="Bm7" data-chord-index="178" data-chord-scope-id="inline-chord-178">Bm7</b> <b data-chord-name="A" data-chord-index="179" data-chord-scope-id="inline-chord-179">A</b>
I&#x27;m an Englishman in New York

(Be yourself no matter what they say)
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function EnglishmanInNewYorkPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/sting/englishman-in-new-york/"
  );

  return (
    <>
      <CifraDisplay
        title={title || ""}
        cifraData={cifraStructure}
      />
      <FloatingMenu />
    </>
  );
}
