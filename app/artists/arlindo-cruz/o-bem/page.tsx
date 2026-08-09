import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/arlindo-cruz/o-bem/

const cifra = `Arlindo Cruz - O Bem

<div class="kvMV">[Intro] <b data-chord-name="A7(4)" data-chord-index="0" data-chord-scope-id="inline-chord-0">A7(4)</b>  <b data-chord-name="A7(4)/G" data-chord-index="1" data-chord-scope-id="inline-chord-1">A7(4)/G</b>  <b data-chord-name="A7(4)/F#" data-chord-index="2" data-chord-scope-id="inline-chord-2">A7(4)/F#</b>  <b data-chord-name="A7(4)/E" data-chord-index="3" data-chord-scope-id="inline-chord-3">A7(4)/E</b>
</div><div class="kvMV">        <b data-chord-name="A7(4)/D" data-chord-index="4" data-chord-scope-id="inline-chord-4">A7(4)/D</b>  <b data-chord-name="A7(4)/C#" data-chord-index="5" data-chord-scope-id="inline-chord-5">A7(4)/C#</b>  <b data-chord-name="A7(4)/B" data-chord-index="6" data-chord-scope-id="inline-chord-6">A7(4)/B</b>  <b data-chord-name="A7(4)" data-chord-index="7" data-chord-scope-id="inline-chord-7">A7(4)</b>
</div><div class="kvMV">        <b data-chord-name="G6(9)" data-chord-index="8" data-chord-scope-id="inline-chord-8">G6(9)</b>  <b data-chord-name="F#7(13-)" data-chord-index="9" data-chord-scope-id="inline-chord-9">F#7(13-)</b>

[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="Bm7(9)" data-chord-index="10" data-chord-scope-id="inline-chord-10">Bm7(9)</b>              <b data-chord-name="Em7" data-chord-index="11" data-chord-scope-id="inline-chord-11">Em7</b>
O bem ilumina o sorriso
</div><div class="kvMV"><b data-chord-name="A7(4/9)" data-chord-index="12" data-chord-scope-id="inline-chord-12">A7(4/9)</b>                       <b data-chord-name="D6(9)" data-chord-index="13" data-chord-scope-id="inline-chord-13">D6(9)</b>  <b data-chord-name="F#7(13-)" data-chord-index="14" data-chord-scope-id="inline-chord-14">F#7(13-)</b>
        Também pode dar proteção
</div><div class="kvMV"><b data-chord-name="Bm7(9)" data-chord-index="15" data-chord-scope-id="inline-chord-15">Bm7(9)</b>                 <b data-chord-name="Em7(9)" data-chord-index="16" data-chord-scope-id="inline-chord-16">Em7(9)</b>
O bem é o verdadeiro amigo
</div><div class="kvMV">               <b data-chord-name="A7(4/9)" data-chord-index="17" data-chord-scope-id="inline-chord-17">A7(4/9)</b>  <b data-chord-name="A7" data-chord-index="18" data-chord-scope-id="inline-chord-18">A7</b>
É quem dá o abrigo
</div><div class="kvMV">                  <b data-chord-name="D6(9)" data-chord-index="19" data-chord-scope-id="inline-chord-19">D6(9)</b>
É quem estende a mão

[Segunda Parte]

</div><div class="kvMV"><b data-chord-name="B7(4)" data-chord-index="20" data-chord-scope-id="inline-chord-20">B7(4)</b>                   <b data-chord-name="B7(13-)" data-chord-index="21" data-chord-scope-id="inline-chord-21">B7(13-)</b>    <b data-chord-name="Em7(9)" data-chord-index="22" data-chord-scope-id="inline-chord-22">Em7(9)</b>
      Num mundo de armadilhas e pecados
</div><div class="kvMV"><b data-chord-name="A7(13)" data-chord-index="23" data-chord-scope-id="inline-chord-23">A7(13)</b>                          <b data-chord-name="D6(9)" data-chord-index="24" data-chord-scope-id="inline-chord-24">D6(9)</b>
       Armado, tão carente de amor
</div><div class="kvMV"><b data-chord-name="B7(4)" data-chord-index="25" data-chord-scope-id="inline-chord-25">B7(4)</b>             <b data-chord-name="B7(13-)" data-chord-index="26" data-chord-scope-id="inline-chord-26">B7(13-)</b>        <b data-chord-name="Em7(9)" data-chord-index="27" data-chord-scope-id="inline-chord-27">Em7(9)</b>
      As vezes é bem mais valorizado
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="28" data-chord-scope-id="inline-chord-28">F#m7</b>      <b data-chord-name="G7M" data-chord-index="29" data-chord-scope-id="inline-chord-29">G7M</b>    <b data-chord-name="A7(13)" data-chord-index="30" data-chord-scope-id="inline-chord-30">A7(13)</b>
Amado, endeusado
</div><div class="kvMV">            <b data-chord-name="D7" data-chord-index="31" data-chord-scope-id="inline-chord-31">D7</b>  <b data-chord-name="D7(4)" data-chord-index="32" data-chord-scope-id="inline-chord-32">D7(4)</b>  <b data-chord-name="D7(4+)" data-chord-index="33" data-chord-scope-id="inline-chord-33">D7(4+)</b>  <b data-chord-name="D7" data-chord-index="34" data-chord-scope-id="inline-chord-34">D7</b>
Quem é traidor
</div><div class="kvMV">                  <b data-chord-name="D7(4+)" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7(4+)</b>  <b data-chord-name="D7(4)" data-chord-index="36" data-chord-scope-id="inline-chord-36">D7(4)</b>  <b data-chord-name="D7" data-chord-index="37" data-chord-scope-id="inline-chord-37">D7</b>
E o bem é pra acabar com desamor

[Refrão]

</div><div class="kvMV">                     <b data-chord-name="G7M" data-chord-index="38" data-chord-scope-id="inline-chord-38">G7M</b>
Se a luz do sol não para de brilhar
</div><div class="kvMV">                 <b data-chord-name="A/G" data-chord-index="39" data-chord-scope-id="inline-chord-39">A/G</b>
Se ainda existe noite e luar
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="40" data-chord-scope-id="inline-chord-40">F#m7</b>
O mal não pode superar
</div><div class="kvMV">             <b data-chord-name="Fº" data-chord-index="41" data-chord-scope-id="inline-chord-41">Fº</b>      <b data-chord-name="Abº" data-chord-index="42" data-chord-scope-id="inline-chord-42">Abº</b>        <b data-chord-name="Am7" data-chord-index="43" data-chord-scope-id="inline-chord-43">Am7</b>
Quem tem fé     pra rezar diz amém
</div><div class="kvMV">   <b data-chord-name="D7" data-chord-index="44" data-chord-scope-id="inline-chord-44">D7</b>           <b data-chord-name="G7M" data-chord-index="45" data-chord-scope-id="inline-chord-45">G7M</b>       <b data-chord-name="D9/F#" data-chord-index="46" data-chord-scope-id="inline-chord-46">D9/F#</b>
E ver que todo mundo é capaz
</div><div class="kvMV">                 <b data-chord-name="Em7" data-chord-index="47" data-chord-scope-id="inline-chord-47">Em7</b>          <b data-chord-name="A7(4/9)" data-chord-index="48" data-chord-scope-id="inline-chord-48">A7(4/9)</b>
De ter um mundo só de amor e paz
</div><div class="kvMV">        <b data-chord-name="D6(9)" data-chord-index="49" data-chord-scope-id="inline-chord-49">D6(9)</b>    <b data-chord-name="A/C#" data-chord-index="50" data-chord-scope-id="inline-chord-50">A/C#</b>        <b data-chord-name="C6" data-chord-index="51" data-chord-scope-id="inline-chord-51">C6</b>          <b data-chord-name="D7" data-chord-index="52" data-chord-scope-id="inline-chord-52">D7</b>
Quando faz só o bem, quando faz só o bem

</div><div class="kvMV">                     <b data-chord-name="G7M" data-chord-index="53" data-chord-scope-id="inline-chord-53">G7M</b>
Se a luz do sol não para de brilhar
</div><div class="kvMV">                 <b data-chord-name="A/G" data-chord-index="54" data-chord-scope-id="inline-chord-54">A/G</b>
Se ainda existe noite e luar
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="55" data-chord-scope-id="inline-chord-55">F#m7</b>
O mal não pode superar
</div><div class="kvMV">              <b data-chord-name="Fº" data-chord-index="56" data-chord-scope-id="inline-chord-56">Fº</b>  <b data-chord-name="Abº" data-chord-index="57" data-chord-scope-id="inline-chord-57">Abº</b>        <b data-chord-name="Am7" data-chord-index="58" data-chord-scope-id="inline-chord-58">Am7</b>
Quem tem fé pra  rezar diz amém
</div><div class="kvMV">   <b data-chord-name="D7" data-chord-index="59" data-chord-scope-id="inline-chord-59">D7</b>           <b data-chord-name="G7M" data-chord-index="60" data-chord-scope-id="inline-chord-60">G7M</b>       <b data-chord-name="D9/F#" data-chord-index="61" data-chord-scope-id="inline-chord-61">D9/F#</b>
E ver que todo mundo é capaz
</div><div class="kvMV">                 <b data-chord-name="Em7" data-chord-index="62" data-chord-scope-id="inline-chord-62">Em7</b>          <b data-chord-name="A7(4/9)" data-chord-index="63" data-chord-scope-id="inline-chord-63">A7(4/9)</b>
De ter um mundo só de amor e paz
</div><div class="kvMV">        <b data-chord-name="D6(9)" data-chord-index="64" data-chord-scope-id="inline-chord-64">D6(9)</b>     ( <b data-chord-name="Em7" data-chord-index="65" data-chord-scope-id="inline-chord-65">Em7</b>  <b data-chord-name="D/F#" data-chord-index="66" data-chord-scope-id="inline-chord-66">D/F#</b>  <b data-chord-name="G" data-chord-index="67" data-chord-scope-id="inline-chord-67">G</b>  <b data-chord-name="E/G#" data-chord-index="68" data-chord-scope-id="inline-chord-68">E/G#</b>  <b data-chord-name="A" data-chord-index="69" data-chord-scope-id="inline-chord-69">A</b>  <b data-chord-name="F#/A#" data-chord-index="70" data-chord-scope-id="inline-chord-70">F#/A#</b> )
Quando faz  o bem

[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="Bm7(9)" data-chord-index="71" data-chord-scope-id="inline-chord-71">Bm7(9)</b>              <b data-chord-name="Em7" data-chord-index="72" data-chord-scope-id="inline-chord-72">Em7</b>
O bem ilumina o sorriso
</div><div class="kvMV"><b data-chord-name="A7(4/9)" data-chord-index="73" data-chord-scope-id="inline-chord-73">A7(4/9)</b>                       <b data-chord-name="D6(9)" data-chord-index="74" data-chord-scope-id="inline-chord-74">D6(9)</b>  <b data-chord-name="F#7(13-)" data-chord-index="75" data-chord-scope-id="inline-chord-75">F#7(13-)</b>
        Também pode dar proteção
</div><div class="kvMV"><b data-chord-name="Bm7(9)" data-chord-index="76" data-chord-scope-id="inline-chord-76">Bm7(9)</b>                 <b data-chord-name="Em7(9)" data-chord-index="77" data-chord-scope-id="inline-chord-77">Em7(9)</b>
O bem é o verdadeiro amigo
</div><div class="kvMV">               <b data-chord-name="A7(4/9)" data-chord-index="78" data-chord-scope-id="inline-chord-78">A7(4/9)</b>  <b data-chord-name="A7" data-chord-index="79" data-chord-scope-id="inline-chord-79">A7</b>
É quem dá o abrigo
</div><div class="kvMV">                  <b data-chord-name="D6(9)" data-chord-index="80" data-chord-scope-id="inline-chord-80">D6(9)</b>
É quem estende a mão

[Segunda Parte]

</div><div class="kvMV"><b data-chord-name="B7(4)" data-chord-index="81" data-chord-scope-id="inline-chord-81">B7(4)</b>                   <b data-chord-name="B7(13-)" data-chord-index="82" data-chord-scope-id="inline-chord-82">B7(13-)</b>    <b data-chord-name="Em7(9)" data-chord-index="83" data-chord-scope-id="inline-chord-83">Em7(9)</b>
      Num mundo de armadilhas e pecados
</div><div class="kvMV"><b data-chord-name="A7(13)" data-chord-index="84" data-chord-scope-id="inline-chord-84">A7(13)</b>                          <b data-chord-name="D6(9)" data-chord-index="85" data-chord-scope-id="inline-chord-85">D6(9)</b>
       Armado, tão carente de amor
</div><div class="kvMV"><b data-chord-name="B7(4)" data-chord-index="86" data-chord-scope-id="inline-chord-86">B7(4)</b>             <b data-chord-name="B7(13-)" data-chord-index="87" data-chord-scope-id="inline-chord-87">B7(13-)</b>        <b data-chord-name="Em7(9)" data-chord-index="88" data-chord-scope-id="inline-chord-88">Em7(9)</b>
      As vezes é bem mais valorizado
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="89" data-chord-scope-id="inline-chord-89">F#m7</b>      <b data-chord-name="G7M" data-chord-index="90" data-chord-scope-id="inline-chord-90">G7M</b>    <b data-chord-name="A7(13)" data-chord-index="91" data-chord-scope-id="inline-chord-91">A7(13)</b>
Amado, endeusado
</div><div class="kvMV">            <b data-chord-name="D7" data-chord-index="92" data-chord-scope-id="inline-chord-92">D7</b>  <b data-chord-name="D7(4)" data-chord-index="93" data-chord-scope-id="inline-chord-93">D7(4)</b>  <b data-chord-name="D7(4+)" data-chord-index="94" data-chord-scope-id="inline-chord-94">D7(4+)</b>  <b data-chord-name="D7" data-chord-index="95" data-chord-scope-id="inline-chord-95">D7</b>
Quem é traidor
</div><div class="kvMV">                  <b data-chord-name="D7(4+)" data-chord-index="96" data-chord-scope-id="inline-chord-96">D7(4+)</b>  <b data-chord-name="D7(4)" data-chord-index="97" data-chord-scope-id="inline-chord-97">D7(4)</b>  <b data-chord-name="D7" data-chord-index="98" data-chord-scope-id="inline-chord-98">D7</b>
E o bem é pra acabar com desamor

[Refrão Final]

</div><div class="kvMV">                     <b data-chord-name="G7M" data-chord-index="99" data-chord-scope-id="inline-chord-99">G7M</b>
Se a luz do sol não para de brilhar
</div><div class="kvMV">                 <b data-chord-name="A/G" data-chord-index="100" data-chord-scope-id="inline-chord-100">A/G</b>
Se ainda existe noite e luar
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="101" data-chord-scope-id="inline-chord-101">F#m7</b>
O mal não pode superar
</div><div class="kvMV">              <b data-chord-name="Fº" data-chord-index="102" data-chord-scope-id="inline-chord-102">Fº</b>  <b data-chord-name="Abº" data-chord-index="103" data-chord-scope-id="inline-chord-103">Abº</b>        <b data-chord-name="Am7" data-chord-index="104" data-chord-scope-id="inline-chord-104">Am7</b>
Quem tem fé pra  rezar diz amém
</div><div class="kvMV">   <b data-chord-name="D7" data-chord-index="105" data-chord-scope-id="inline-chord-105">D7</b>           <b data-chord-name="G7M" data-chord-index="106" data-chord-scope-id="inline-chord-106">G7M</b>       <b data-chord-name="D9/F#" data-chord-index="107" data-chord-scope-id="inline-chord-107">D9/F#</b>
E ver que todo mundo é capaz
</div><div class="kvMV">                 <b data-chord-name="Em7" data-chord-index="108" data-chord-scope-id="inline-chord-108">Em7</b>          <b data-chord-name="A7(4/9)" data-chord-index="109" data-chord-scope-id="inline-chord-109">A7(4/9)</b>
De ter um mundo só de amor e paz
</div><div class="kvMV">        <b data-chord-name="D6(9)" data-chord-index="110" data-chord-scope-id="inline-chord-110">D6(9)</b>  <b data-chord-name="A/C#" data-chord-index="111" data-chord-scope-id="inline-chord-111">A/C#</b>        <b data-chord-name="C6" data-chord-index="112" data-chord-scope-id="inline-chord-112">C6</b>          <b data-chord-name="D7" data-chord-index="113" data-chord-scope-id="inline-chord-113">D7</b>
Quando faz só bem, quando só faz o bem

</div><div class="kvMV">                     <b data-chord-name="G7M" data-chord-index="114" data-chord-scope-id="inline-chord-114">G7M</b>
Se a luz do sol não para de brilhar
</div><div class="kvMV">                 <b data-chord-name="A/G" data-chord-index="115" data-chord-scope-id="inline-chord-115">A/G</b>
Se ainda existe noite e luar
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="116" data-chord-scope-id="inline-chord-116">F#m7</b>
O mal não pode superar
</div><div class="kvMV">              <b data-chord-name="Fº" data-chord-index="117" data-chord-scope-id="inline-chord-117">Fº</b>  <b data-chord-name="Abº" data-chord-index="118" data-chord-scope-id="inline-chord-118">Abº</b>        <b data-chord-name="Am7" data-chord-index="119" data-chord-scope-id="inline-chord-119">Am7</b>
Quem tem fé pra  rezar diz amém
</div><div class="kvMV">   <b data-chord-name="D7" data-chord-index="120" data-chord-scope-id="inline-chord-120">D7</b>           <b data-chord-name="G7M" data-chord-index="121" data-chord-scope-id="inline-chord-121">G7M</b>       <b data-chord-name="D9/F#" data-chord-index="122" data-chord-scope-id="inline-chord-122">D9/F#</b>
E ver que todo mundo é capaz
</div><div class="kvMV">                 <b data-chord-name="Em7" data-chord-index="123" data-chord-scope-id="inline-chord-123">Em7</b>          <b data-chord-name="A7(4/9)" data-chord-index="124" data-chord-scope-id="inline-chord-124">A7(4/9)</b>
De ter um mundo só de amor e paz
</div><div class="kvMV">        <b data-chord-name="D6(9)" data-chord-index="125" data-chord-scope-id="inline-chord-125">D6(9)</b>    <b data-chord-name="A/C#" data-chord-index="126" data-chord-scope-id="inline-chord-126">A/C#</b>        <b data-chord-name="C6" data-chord-index="127" data-chord-scope-id="inline-chord-127">C6</b>          <b data-chord-name="D7" data-chord-index="128" data-chord-scope-id="inline-chord-128">D7</b>
Quando faz só o bem, quando só faz o bem

</div><div class="kvMV">             <b data-chord-name="G7M" data-chord-index="129" data-chord-scope-id="inline-chord-129">G7M</b>
Laiá laiá laiá, laiá laiá
</div><div class="kvMV">             <b data-chord-name="A/G" data-chord-index="130" data-chord-scope-id="inline-chord-130">A/G</b>
Laiá laiá laiá, laiá laiá
</div><div class="kvMV">                <b data-chord-name="F#m7" data-chord-index="131" data-chord-scope-id="inline-chord-131">F#m7</b>
O mal não pode superar
</div><div class="kvMV">              <b data-chord-name="Fº" data-chord-index="132" data-chord-scope-id="inline-chord-132">Fº</b>  <b data-chord-name="Abº" data-chord-index="133" data-chord-scope-id="inline-chord-133">Abº</b>        <b data-chord-name="Am7" data-chord-index="134" data-chord-scope-id="inline-chord-134">Am7</b>  <b data-chord-name="D7" data-chord-index="135" data-chord-scope-id="inline-chord-135">D7</b>
Quem tem fé pra  rezar diz amém

</div><div class="kvMV">             <b data-chord-name="G7M" data-chord-index="136" data-chord-scope-id="inline-chord-136">G7M</b>
Laiá laiá laiá, laiá laiá
</div><div class="kvMV">             <b data-chord-name="A/G" data-chord-index="137" data-chord-scope-id="inline-chord-137">A/G</b>
Laiá laiá laiá, laiá laiá
</div><div class="kvMV">        <b data-chord-name="D6(9)" data-chord-index="138" data-chord-scope-id="inline-chord-138">D6(9)</b>    <b data-chord-name="A/C#" data-chord-index="139" data-chord-scope-id="inline-chord-139">A/C#</b>
Quando faz o bem
</div><div class="kvMV">              <b data-chord-name="G7M" data-chord-index="140" data-chord-scope-id="inline-chord-140">G7M</b>  <b data-chord-name="A7(4/9)" data-chord-index="141" data-chord-scope-id="inline-chord-141">A7(4/9)</b>  <b data-chord-name="D6(9)" data-chord-index="142" data-chord-scope-id="inline-chord-142">D6(9)</b>
Quando faz o bem
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function OBemPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/arlindo-cruz/o-bem/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="arlindo-cruz"
        songSlug="o-bem"
      />
      <FloatingMenu />
    </>
  );
}
