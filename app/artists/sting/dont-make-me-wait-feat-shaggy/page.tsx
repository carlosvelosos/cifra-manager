import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/sting/dont-make-me-wait-feat-shaggy/

const cifra = `Sting - Dont Make Me Wait Feat Shaggy

<div class="kvMV"><b data-chord-name="G" data-chord-index="0" data-chord-scope-id="inline-chord-0">G</b>     <b data-chord-name="B7" data-chord-index="1" data-chord-scope-id="inline-chord-1">B7</b>          <b data-chord-name="Em" data-chord-index="2" data-chord-scope-id="inline-chord-2">Em</b>
Don&#x27;t make me wait
</div><div class="kvMV"><b data-chord-name="C" data-chord-index="3" data-chord-scope-id="inline-chord-3">C</b>                                      <b data-chord-name="G" data-chord-index="4" data-chord-scope-id="inline-chord-4">G</b>
Don&#x27;t make me wait in vain, to love you
</div><div class="kvMV">                                   <b data-chord-name="B7" data-chord-index="5" data-chord-scope-id="inline-chord-5">B7</b>
Can&#x27;t wait to give you me last name
</div><div class="kvMV">                 <b data-chord-name="Em" data-chord-index="6" data-chord-scope-id="inline-chord-6">Em</b>                            <b data-chord-name="C" data-chord-index="7" data-chord-scope-id="inline-chord-7">C</b>
Don&#x27;t make me wait, don&#x27;t make me too long girl
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="8" data-chord-scope-id="inline-chord-8">G</b>        <b data-chord-name="B7" data-chord-index="9" data-chord-scope-id="inline-chord-9">B7</b>         <b data-chord-name="Em" data-chord-index="10" data-chord-scope-id="inline-chord-10">Em</b>    <b data-chord-name="C" data-chord-index="11" data-chord-scope-id="inline-chord-11">C</b>
Don&#x27;t make me wait, don&#x27;t make me wait
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="12" data-chord-scope-id="inline-chord-12">G</b>        <b data-chord-name="B7" data-chord-index="13" data-chord-scope-id="inline-chord-13">B7</b>           <b data-chord-name="Em" data-chord-index="14" data-chord-scope-id="inline-chord-14">Em</b>         <b data-chord-name="C" data-chord-index="15" data-chord-scope-id="inline-chord-15">C</b>
To love, to love you, to love you
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="16" data-chord-scope-id="inline-chord-16">G</b>        <b data-chord-name="B7" data-chord-index="17" data-chord-scope-id="inline-chord-17">B7</b>           <b data-chord-name="Em" data-chord-index="18" data-chord-scope-id="inline-chord-18">Em</b>         <b data-chord-name="C" data-chord-index="19" data-chord-scope-id="inline-chord-19">C</b>
Don&#x27;t make me wait, don&#x27;t make me wait
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="20" data-chord-scope-id="inline-chord-20">G</b>        <b data-chord-name="B7" data-chord-index="21" data-chord-scope-id="inline-chord-21">B7</b>           <b data-chord-name="Em" data-chord-index="22" data-chord-scope-id="inline-chord-22">Em</b>
To love, to love you, to love you
</div><div class="kvMV"><b data-chord-name="C" data-chord-index="23" data-chord-scope-id="inline-chord-23">C</b>
A wah mi say

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="24" data-chord-scope-id="inline-chord-24">G</b>                 <b data-chord-name="B7" data-chord-index="25" data-chord-scope-id="inline-chord-25">B7</b>                             <b data-chord-name="Em" data-chord-index="26" data-chord-scope-id="inline-chord-26">Em</b>                   <b data-chord-name="C" data-chord-index="27" data-chord-scope-id="inline-chord-27">C</b>
It didn&#x27;t take me long to fall in love with your mind
</div><div class="kvMV">      <b data-chord-name="G" data-chord-index="28" data-chord-scope-id="inline-chord-28">G</b>                                    <b data-chord-name="B7" data-chord-index="29" data-chord-scope-id="inline-chord-29">B7</b>        <b data-chord-name="Em" data-chord-index="30" data-chord-scope-id="inline-chord-30">Em</b>               <b data-chord-name="C" data-chord-index="31" data-chord-scope-id="inline-chord-31">C</b>
And I won&#x27;t even mention the way your body perfectly design, so fine
</div><div class="kvMV">      <b data-chord-name="G" data-chord-index="32" data-chord-scope-id="inline-chord-32">G</b>                           <b data-chord-name="B7" data-chord-index="33" data-chord-scope-id="inline-chord-33">B7</b>                        <b data-chord-name="Em" data-chord-index="34" data-chord-scope-id="inline-chord-34">Em</b>                   <b data-chord-name="C" data-chord-index="35" data-chord-scope-id="inline-chord-35">C</b>
And judging from your outlook on life, I knew this would be more than just one night
</div><div class="kvMV">            <b data-chord-name="G" data-chord-index="36" data-chord-scope-id="inline-chord-36">G</b>                     <b data-chord-name="B7" data-chord-index="37" data-chord-scope-id="inline-chord-37">B7</b>                                       <b data-chord-name="Em" data-chord-index="38" data-chord-scope-id="inline-chord-38">Em</b>    <b data-chord-name="C" data-chord-index="39" data-chord-scope-id="inline-chord-39">C</b>
But now I&#x27;m ready for the next level and you&#x27;re telling me you need more time, no crime
</div><div class="kvMV">                   <b data-chord-name="G" data-chord-index="40" data-chord-scope-id="inline-chord-40">G</b>              <b data-chord-name="B7" data-chord-index="41" data-chord-scope-id="inline-chord-41">B7</b>                                 <b data-chord-name="Em" data-chord-index="42" data-chord-scope-id="inline-chord-42">Em</b>                     <b data-chord-name="C" data-chord-index="43" data-chord-scope-id="inline-chord-43">C</b>
Nothing wrong with waiting a little bit, yuh know this is more to me than just hittin&#x27; it
</div><div class="kvMV">                   <b data-chord-name="G" data-chord-index="44" data-chord-scope-id="inline-chord-44">G</b>              <b data-chord-name="B7" data-chord-index="45" data-chord-scope-id="inline-chord-45">B7</b>                                 <b data-chord-name="Em" data-chord-index="46" data-chord-scope-id="inline-chord-46">Em</b>                     <b data-chord-name="C" data-chord-index="47" data-chord-scope-id="inline-chord-47">C</b>
But only get a love like this once inna life time and if this is our change I ain&#x27;t missing it
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="48" data-chord-scope-id="inline-chord-48">G</b>                        <b data-chord-name="B7" data-chord-index="49" data-chord-scope-id="inline-chord-49">B7</b>                 <b data-chord-name="Em" data-chord-index="50" data-chord-scope-id="inline-chord-50">Em</b>                  <b data-chord-name="C" data-chord-index="51" data-chord-scope-id="inline-chord-51">C</b>
My whole life I never felt like this, just wanna run where I don&#x27;t wanna fight this
</div><div class="kvMV">         <b data-chord-name="G" data-chord-index="52" data-chord-scope-id="inline-chord-52">G</b>                        <b data-chord-name="B7" data-chord-index="53" data-chord-scope-id="inline-chord-53">B7</b>                 <b data-chord-name="Em" data-chord-index="54" data-chord-scope-id="inline-chord-54">Em</b>                  <b data-chord-name="C" data-chord-index="55" data-chord-scope-id="inline-chord-55">C</b>
I ain&#x27;t rushing yuh to make up yo mind, just wanna put some more quality in a we time

</div><div class="kvMV">Come on, girl

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="56" data-chord-scope-id="inline-chord-56">G</b>        <b data-chord-name="B7" data-chord-index="57" data-chord-scope-id="inline-chord-57">B7</b>       <b data-chord-name="Em" data-chord-index="58" data-chord-scope-id="inline-chord-58">Em</b>          <b data-chord-name="C" data-chord-index="59" data-chord-scope-id="inline-chord-59">C</b>
Don&#x27;t make me wait, don&#x27;t make me wait
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="60" data-chord-scope-id="inline-chord-60">G</b>        <b data-chord-name="B7" data-chord-index="61" data-chord-scope-id="inline-chord-61">B7</b>       <b data-chord-name="Em" data-chord-index="62" data-chord-scope-id="inline-chord-62">Em</b>          <b data-chord-name="C" data-chord-index="63" data-chord-scope-id="inline-chord-63">C</b>
To love, to love, to love you
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="64" data-chord-scope-id="inline-chord-64">G</b>        <b data-chord-name="B7" data-chord-index="65" data-chord-scope-id="inline-chord-65">B7</b>       <b data-chord-name="Em" data-chord-index="66" data-chord-scope-id="inline-chord-66">Em</b>          <b data-chord-name="C" data-chord-index="67" data-chord-scope-id="inline-chord-67">C</b>
Don&#x27;t make me wait, don&#x27;t make me wait
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="68" data-chord-scope-id="inline-chord-68">G</b>        <b data-chord-name="B7" data-chord-index="69" data-chord-scope-id="inline-chord-69">B7</b>       <b data-chord-name="Em" data-chord-index="70" data-chord-scope-id="inline-chord-70">Em</b>          <b data-chord-name="C" data-chord-index="71" data-chord-scope-id="inline-chord-71">C</b>
To love, to love, to love you

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="72" data-chord-scope-id="inline-chord-72">G</b>            <b data-chord-name="B7" data-chord-index="73" data-chord-scope-id="inline-chord-73">B7</b>               <b data-chord-name="Em" data-chord-index="74" data-chord-scope-id="inline-chord-74">Em</b>               <b data-chord-name="C" data-chord-index="75" data-chord-scope-id="inline-chord-75">C</b>
I don&#x27;t want you to think I&#x27;m rushing you
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="76" data-chord-scope-id="inline-chord-76">G</b>            <b data-chord-name="B7" data-chord-index="77" data-chord-scope-id="inline-chord-77">B7</b>               <b data-chord-name="Em" data-chord-index="78" data-chord-scope-id="inline-chord-78">Em</b>               <b data-chord-name="C" data-chord-index="79" data-chord-scope-id="inline-chord-79">C</b>
I know you like to take your time (time, time, time)
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="80" data-chord-scope-id="inline-chord-80">G</b>            <b data-chord-name="B7" data-chord-index="81" data-chord-scope-id="inline-chord-81">B7</b>               <b data-chord-name="Em" data-chord-index="82" data-chord-scope-id="inline-chord-82">Em</b>               <b data-chord-name="C" data-chord-index="83" data-chord-scope-id="inline-chord-83">C</b>
I&#x27;m already sold by the idea, of you and I
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="84" data-chord-scope-id="inline-chord-84">G</b>            <b data-chord-name="B7" data-chord-index="85" data-chord-scope-id="inline-chord-85">B7</b>               <b data-chord-name="Em" data-chord-index="86" data-chord-scope-id="inline-chord-86">Em</b>               <b data-chord-name="C" data-chord-index="87" data-chord-scope-id="inline-chord-87">C</b>
Just tell me where I need to sign (sign, sign, sign)
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="88" data-chord-scope-id="inline-chord-88">G</b>            <b data-chord-name="B7" data-chord-index="89" data-chord-scope-id="inline-chord-89">B7</b>               <b data-chord-name="Em" data-chord-index="90" data-chord-scope-id="inline-chord-90">Em</b>        <b data-chord-name="C" data-chord-index="91" data-chord-scope-id="inline-chord-91">C</b>
&#x27;Cause I&#x27;ve been searching for a while, girl
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="92" data-chord-scope-id="inline-chord-92">G</b>            <b data-chord-name="B7" data-chord-index="93" data-chord-scope-id="inline-chord-93">B7</b>           <b data-chord-name="Em" data-chord-index="94" data-chord-scope-id="inline-chord-94">Em</b>      <b data-chord-name="C" data-chord-index="95" data-chord-scope-id="inline-chord-95">C</b>
And I know what works for me (oh, oh)
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="96" data-chord-scope-id="inline-chord-96">G</b>            <b data-chord-name="B7" data-chord-index="97" data-chord-scope-id="inline-chord-97">B7</b>           <b data-chord-name="Em" data-chord-index="98" data-chord-scope-id="inline-chord-98">Em</b>                   <b data-chord-name="C" data-chord-index="99" data-chord-scope-id="inline-chord-99">C</b>
All I need to know if this is what you want, girl
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="100" data-chord-scope-id="inline-chord-100">G</b>            <b data-chord-name="B7" data-chord-index="101" data-chord-scope-id="inline-chord-101">B7</b>           <b data-chord-name="Em" data-chord-index="102" data-chord-scope-id="inline-chord-102">Em</b>                   <b data-chord-name="C" data-chord-index="103" data-chord-scope-id="inline-chord-103">C</b>
&#x27;Cause I&#x27;m already where I need to be, so don&#x27;t make me wait

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="104" data-chord-scope-id="inline-chord-104">G</b>        <b data-chord-name="B7" data-chord-index="105" data-chord-scope-id="inline-chord-105">B7</b>       <b data-chord-name="Em" data-chord-index="106" data-chord-scope-id="inline-chord-106">Em</b>          <b data-chord-name="C" data-chord-index="107" data-chord-scope-id="inline-chord-107">C</b>
Don&#x27;t make me wait, don&#x27;t make me wait
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="108" data-chord-scope-id="inline-chord-108">G</b>        <b data-chord-name="B7" data-chord-index="109" data-chord-scope-id="inline-chord-109">B7</b>       <b data-chord-name="Em" data-chord-index="110" data-chord-scope-id="inline-chord-110">Em</b>          <b data-chord-name="C" data-chord-index="111" data-chord-scope-id="inline-chord-111">C</b>
To love, to love, to love you
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="112" data-chord-scope-id="inline-chord-112">G</b>        <b data-chord-name="B7" data-chord-index="113" data-chord-scope-id="inline-chord-113">B7</b>       <b data-chord-name="Em" data-chord-index="114" data-chord-scope-id="inline-chord-114">Em</b>          <b data-chord-name="C" data-chord-index="115" data-chord-scope-id="inline-chord-115">C</b>
Don&#x27;t make me wait, don&#x27;t make me wait
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="116" data-chord-scope-id="inline-chord-116">G</b>        <b data-chord-name="B7" data-chord-index="117" data-chord-scope-id="inline-chord-117">B7</b>       <b data-chord-name="Em" data-chord-index="118" data-chord-scope-id="inline-chord-118">Em</b>
To love, to love, to love you
</div><div class="kvMV"><b data-chord-name="C" data-chord-index="119" data-chord-scope-id="inline-chord-119">C</b>
Fi wah

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="120" data-chord-scope-id="inline-chord-120">G</b>                          <b data-chord-name="B7" data-chord-index="121" data-chord-scope-id="inline-chord-121">B7</b>
You don&#x27;t wanna rush and I don&#x27;t wanna take my time
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="122" data-chord-scope-id="inline-chord-122">Em</b>                         <b data-chord-name="C" data-chord-index="123" data-chord-scope-id="inline-chord-123">C</b>
I&#x27;m putting everything on the line
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="124" data-chord-scope-id="inline-chord-124">G</b>                          <b data-chord-name="B7" data-chord-index="125" data-chord-scope-id="inline-chord-125">B7</b>
They say that true love&#x27;s hard to find
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="126" data-chord-scope-id="inline-chord-126">Em</b>                         <b data-chord-name="C" data-chord-index="127" data-chord-scope-id="inline-chord-127">C</b>
I&#x27;m ready now to make you mine

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="128" data-chord-scope-id="inline-chord-128">G</b>
Don&#x27;t make me wait
</div><div class="kvMV">      <b data-chord-name="B7" data-chord-index="129" data-chord-scope-id="inline-chord-129">B7</b>              <b data-chord-name="Em" data-chord-index="130" data-chord-scope-id="inline-chord-130">Em</b>            <b data-chord-name="C" data-chord-index="131" data-chord-scope-id="inline-chord-131">C</b>
Baby, now, baby, now, don&#x27;t make me wait
</div><div class="kvMV"><b data-chord-name="G" data-chord-index="132" data-chord-scope-id="inline-chord-132">G</b>            <b data-chord-name="B7" data-chord-index="133" data-chord-scope-id="inline-chord-133">B7</b>     <b data-chord-name="Em" data-chord-index="134" data-chord-scope-id="inline-chord-134">Em</b>    <b data-chord-name="C" data-chord-index="135" data-chord-scope-id="inline-chord-135">C</b>
You gotta say yeah, yeah, yeah
</div><div class="kvMV">              <b data-chord-name="G" data-chord-index="136" data-chord-scope-id="inline-chord-136">G</b>
Don&#x27;t make me wait
</div><div class="kvMV">      <b data-chord-name="B7" data-chord-index="137" data-chord-scope-id="inline-chord-137">B7</b>         <b data-chord-name="Em" data-chord-index="138" data-chord-scope-id="inline-chord-138">Em</b>                 <b data-chord-name="C" data-chord-index="139" data-chord-scope-id="inline-chord-139">C</b>    <b data-chord-name="G" data-chord-index="140" data-chord-scope-id="inline-chord-140">G</b>  <b data-chord-name="B7" data-chord-index="141" data-chord-scope-id="inline-chord-141">B7</b>
Baby, now, baby, now, don&#x27;t make me wait
</div><div class="kvMV">      <b data-chord-name="Em" data-chord-index="142" data-chord-scope-id="inline-chord-142">Em</b>      <b data-chord-name="C" data-chord-index="143" data-chord-scope-id="inline-chord-143">C</b>
Don&#x27;t make me wait

</div><div class="kvMV">( <b data-chord-name="G" data-chord-index="144" data-chord-scope-id="inline-chord-144">G</b>  <b data-chord-name="B7" data-chord-index="145" data-chord-scope-id="inline-chord-145">B7</b>  <b data-chord-name="Em" data-chord-index="146" data-chord-scope-id="inline-chord-146">Em</b>  <b data-chord-name="C" data-chord-index="147" data-chord-scope-id="inline-chord-147">C</b> )
</div><div class="kvMV">( <b data-chord-name="G" data-chord-index="148" data-chord-scope-id="inline-chord-148">G</b>  <b data-chord-name="B7" data-chord-index="149" data-chord-scope-id="inline-chord-149">B7</b>  <b data-chord-name="Em" data-chord-index="150" data-chord-scope-id="inline-chord-150">Em</b>  <b data-chord-name="C" data-chord-index="151" data-chord-scope-id="inline-chord-151">C</b> )
</div><div class="kvMV">( <b data-chord-name="G" data-chord-index="152" data-chord-scope-id="inline-chord-152">G</b> )
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function DontMakeMeWaitFeatShaggyPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/sting/dont-make-me-wait-feat-shaggy/"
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
