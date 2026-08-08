import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/so-pra-contrariar/que-se-chama-amor/

const cifra = `So Pra Contrariar - Que Se Chama Amor

<div class="kvMV">[Intro] <b data-chord-name="G7M" data-chord-index="0" data-chord-scope-id="inline-chord-0">G7M</b>  <b data-chord-name="Bm7" data-chord-index="1" data-chord-scope-id="inline-chord-1">Bm7</b>  <b data-chord-name="C7M" data-chord-index="2" data-chord-scope-id="inline-chord-2">C7M</b>  <b data-chord-name="Cm7" data-chord-index="3" data-chord-scope-id="inline-chord-3">Cm7</b>
</div><div class="kvMV">        <b data-chord-name="G7M" data-chord-index="4" data-chord-scope-id="inline-chord-4">G7M</b>  <b data-chord-name="Bm7" data-chord-index="5" data-chord-scope-id="inline-chord-5">Bm7</b>  <b data-chord-name="C7M" data-chord-index="6" data-chord-scope-id="inline-chord-6">C7M</b>  <b data-chord-name="Cm7" data-chord-index="7" data-chord-scope-id="inline-chord-7">Cm7</b>

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="8" data-chord-scope-id="inline-chord-8">G</b>                  <b data-chord-name="Bm" data-chord-index="9" data-chord-scope-id="inline-chord-9">Bm</b>                   <b data-chord-name="C" data-chord-index="10" data-chord-scope-id="inline-chord-10">C</b>
   Como é que uma coisa assim machuca tanto
</div><div class="kvMV">      <b data-chord-name="D7" data-chord-index="11" data-chord-scope-id="inline-chord-11">D7</b>                    <b data-chord-name="G" data-chord-index="12" data-chord-scope-id="inline-chord-12">G</b>
E toma conta de todo o meu ser
</div><div class="kvMV">               <b data-chord-name="Bm" data-chord-index="13" data-chord-scope-id="inline-chord-13">Bm</b>                      <b data-chord-name="C" data-chord-index="14" data-chord-scope-id="inline-chord-14">C</b>
É uma saudade imensa que partiu meu coração
</div><div class="kvMV">            <b data-chord-name="D7" data-chord-index="15" data-chord-scope-id="inline-chord-15">D7</b>                         <b data-chord-name="G" data-chord-index="16" data-chord-scope-id="inline-chord-16">G</b>
É a dor mais funda que a pessoa pode ter
</div><div class="kvMV">                  <b data-chord-name="Bm" data-chord-index="17" data-chord-scope-id="inline-chord-17">Bm</b>                <b data-chord-name="C" data-chord-index="18" data-chord-scope-id="inline-chord-18">C</b>
É um vírus que se pega com mil fantasias
</div><div class="kvMV">   <b data-chord-name="D7" data-chord-index="19" data-chord-scope-id="inline-chord-19">D7</b>                     <b data-chord-name="G" data-chord-index="20" data-chord-scope-id="inline-chord-20">G</b>
Num simples toque  de olhar
</div><div class="kvMV">               <b data-chord-name="Bm" data-chord-index="21" data-chord-scope-id="inline-chord-21">Bm</b>                          <b data-chord-name="C" data-chord-index="22" data-chord-scope-id="inline-chord-22">C</b>
Me sinto tão carente em consequência desta dor
</div><div class="kvMV">           <b data-chord-name="D7" data-chord-index="23" data-chord-scope-id="inline-chord-23">D7</b>                         <b data-chord-name="G" data-chord-index="24" data-chord-scope-id="inline-chord-24">G</b>
Que não tem dia e nem tem hora para acabar
</div><div class="kvMV">          <b data-chord-name="Bm" data-chord-index="25" data-chord-scope-id="inline-chord-25">Bm</b>                   <b data-chord-name="C" data-chord-index="26" data-chord-scope-id="inline-chord-26">C</b>
Aí eu me afogo num copo de cerveja
</div><div class="kvMV">         <b data-chord-name="D7" data-chord-index="27" data-chord-scope-id="inline-chord-27">D7</b>                <b data-chord-name="G" data-chord-index="28" data-chord-scope-id="inline-chord-28">G</b>
Que nela esteja minha solução
</div><div class="kvMV">                  <b data-chord-name="Bm" data-chord-index="29" data-chord-scope-id="inline-chord-29">Bm</b>                   <b data-chord-name="C" data-chord-index="30" data-chord-scope-id="inline-chord-30">C</b>
Então eu chego em casa todo dia embriagado
</div><div class="kvMV">                <b data-chord-name="D7" data-chord-index="31" data-chord-scope-id="inline-chord-31">D7</b>                         <b data-chord-name="G" data-chord-index="32" data-chord-scope-id="inline-chord-32">G</b>
Vou enfrentar o quarto e dormir com a solidão
</div><div class="kvMV">           <b data-chord-name="Bm" data-chord-index="33" data-chord-scope-id="inline-chord-33">Bm</b>
Meu Deus não
</div><div class="kvMV">       <b data-chord-name="C" data-chord-index="34" data-chord-scope-id="inline-chord-34">C</b>                    <b data-chord-name="D7" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7</b>
Eu não posso enfrentar essa dor

[Refrāo]

</div><div class="kvMV">              <b data-chord-name="G" data-chord-index="36" data-chord-scope-id="inline-chord-36">G</b>    <b data-chord-name="Bm" data-chord-index="37" data-chord-scope-id="inline-chord-37">Bm</b>  <b data-chord-name="C" data-chord-index="38" data-chord-scope-id="inline-chord-38">C</b>
Que se chama amor
</div><div class="kvMV">     <b data-chord-name="D7" data-chord-index="39" data-chord-scope-id="inline-chord-39">D7</b>            <b data-chord-name="G" data-chord-index="40" data-chord-scope-id="inline-chord-40">G</b>     <b data-chord-name="Bm" data-chord-index="41" data-chord-scope-id="inline-chord-41">Bm</b>  <b data-chord-name="C" data-chord-index="42" data-chord-scope-id="inline-chord-42">C</b>
Tomou conta do meu   ser
</div><div class="kvMV">      <b data-chord-name="D7" data-chord-index="43" data-chord-scope-id="inline-chord-43">D7</b>           <b data-chord-name="G" data-chord-index="44" data-chord-scope-id="inline-chord-44">G</b>
Dia-a-dia pouco a pouco
</div><div class="kvMV">     <b data-chord-name="Bm" data-chord-index="45" data-chord-scope-id="inline-chord-45">Bm</b>           <b data-chord-name="C" data-chord-index="46" data-chord-scope-id="inline-chord-46">C</b>
Já estou ficando louco
</div><div class="kvMV">       <b data-chord-name="D7" data-chord-index="47" data-chord-scope-id="inline-chord-47">D7</b>        <b data-chord-name="G" data-chord-index="48" data-chord-scope-id="inline-chord-48">G</b>    <b data-chord-name="Bm" data-chord-index="49" data-chord-scope-id="inline-chord-49">Bm</b>   <b data-chord-name="C" data-chord-index="50" data-chord-scope-id="inline-chord-50">C</b>  <b data-chord-name="D7" data-chord-index="51" data-chord-scope-id="inline-chord-51">D7</b>
Só por causa de você


</div><div class="kvMV">[Solo] <b data-chord-name="G7M" data-chord-index="52" data-chord-scope-id="inline-chord-52">G7M</b>  <b data-chord-name="Bm7" data-chord-index="53" data-chord-scope-id="inline-chord-53">Bm7</b>  <b data-chord-name="C7M" data-chord-index="54" data-chord-scope-id="inline-chord-54">C7M</b>  <b data-chord-name="Cm7" data-chord-index="55" data-chord-scope-id="inline-chord-55">Cm7</b>
</div><div class="kvMV">       <b data-chord-name="G7M" data-chord-index="56" data-chord-scope-id="inline-chord-56">G7M</b>  <b data-chord-name="Bm7" data-chord-index="57" data-chord-scope-id="inline-chord-57">Bm7</b>  <b data-chord-name="C7M" data-chord-index="58" data-chord-scope-id="inline-chord-58">C7M</b>  <b data-chord-name="Cm7" data-chord-index="59" data-chord-scope-id="inline-chord-59">Cm7</b>

</div><div class="kvMV">( <b data-chord-name="G7M" data-chord-index="60" data-chord-scope-id="inline-chord-60">G7M</b>  <b data-chord-name="Bm7" data-chord-index="61" data-chord-scope-id="inline-chord-61">Bm7</b>  <b data-chord-name="C7M" data-chord-index="62" data-chord-scope-id="inline-chord-62">C7M</b>  <b data-chord-name="Cm7" data-chord-index="63" data-chord-scope-id="inline-chord-63">Cm7</b> )
</div><div class="kvMV">( <b data-chord-name="G7M" data-chord-index="64" data-chord-scope-id="inline-chord-64">G7M</b>  <b data-chord-name="Bm7" data-chord-index="65" data-chord-scope-id="inline-chord-65">Bm7</b>  <b data-chord-name="C7M" data-chord-index="66" data-chord-scope-id="inline-chord-66">C7M</b>  <b data-chord-name="Cm7" data-chord-index="67" data-chord-scope-id="inline-chord-67">Cm7</b> )

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="68" data-chord-scope-id="inline-chord-68">G</b>                  <b data-chord-name="Bm" data-chord-index="69" data-chord-scope-id="inline-chord-69">Bm</b>                   <b data-chord-name="C" data-chord-index="70" data-chord-scope-id="inline-chord-70">C</b>
   Como é que uma coisa assim machuca tanto
</div><div class="kvMV">      <b data-chord-name="D7" data-chord-index="71" data-chord-scope-id="inline-chord-71">D7</b>                    <b data-chord-name="G" data-chord-index="72" data-chord-scope-id="inline-chord-72">G</b>
E toma conta de todo o meu ser
</div><div class="kvMV">               <b data-chord-name="Bm" data-chord-index="73" data-chord-scope-id="inline-chord-73">Bm</b>                      <b data-chord-name="C" data-chord-index="74" data-chord-scope-id="inline-chord-74">C</b>
É uma saudade imensa que partiu meu coração
</div><div class="kvMV">            <b data-chord-name="D7" data-chord-index="75" data-chord-scope-id="inline-chord-75">D7</b>                         <b data-chord-name="G" data-chord-index="76" data-chord-scope-id="inline-chord-76">G</b>
É a dor mais funda que a pessoa pode ter
</div><div class="kvMV">                  <b data-chord-name="Bm" data-chord-index="77" data-chord-scope-id="inline-chord-77">Bm</b>                <b data-chord-name="C" data-chord-index="78" data-chord-scope-id="inline-chord-78">C</b>
É um vírus que se pega com mil fantasias
</div><div class="kvMV">   <b data-chord-name="D7" data-chord-index="79" data-chord-scope-id="inline-chord-79">D7</b>                     <b data-chord-name="G" data-chord-index="80" data-chord-scope-id="inline-chord-80">G</b>
Num simples toque  de olhar
</div><div class="kvMV">               <b data-chord-name="Bm" data-chord-index="81" data-chord-scope-id="inline-chord-81">Bm</b>                          <b data-chord-name="C" data-chord-index="82" data-chord-scope-id="inline-chord-82">C</b>
Me sinto tão carente em consequência desta dor
</div><div class="kvMV">           <b data-chord-name="D7" data-chord-index="83" data-chord-scope-id="inline-chord-83">D7</b>                         <b data-chord-name="G" data-chord-index="84" data-chord-scope-id="inline-chord-84">G</b>
Que não tem dia e nem tem hora para acabar
</div><div class="kvMV">          <b data-chord-name="Bm" data-chord-index="85" data-chord-scope-id="inline-chord-85">Bm</b>                   <b data-chord-name="C" data-chord-index="86" data-chord-scope-id="inline-chord-86">C</b>
Aí eu me afogo num copo de cerveja
</div><div class="kvMV">         <b data-chord-name="D7" data-chord-index="87" data-chord-scope-id="inline-chord-87">D7</b>                <b data-chord-name="G" data-chord-index="88" data-chord-scope-id="inline-chord-88">G</b>
Que nela esteja minha solução
</div><div class="kvMV">                  <b data-chord-name="Bm" data-chord-index="89" data-chord-scope-id="inline-chord-89">Bm</b>                   <b data-chord-name="C" data-chord-index="90" data-chord-scope-id="inline-chord-90">C</b>
Então eu chego em casa todo dia embriagado
</div><div class="kvMV">                <b data-chord-name="D7" data-chord-index="91" data-chord-scope-id="inline-chord-91">D7</b>                         <b data-chord-name="G" data-chord-index="92" data-chord-scope-id="inline-chord-92">G</b>
Vou enfrentar o quarto e dormir com a solidão
</div><div class="kvMV">           <b data-chord-name="Bm" data-chord-index="93" data-chord-scope-id="inline-chord-93">Bm</b>
Meu Deus não
</div><div class="kvMV">       <b data-chord-name="C" data-chord-index="94" data-chord-scope-id="inline-chord-94">C</b>                    <b data-chord-name="D7" data-chord-index="95" data-chord-scope-id="inline-chord-95">D7</b>
Eu não posso enfrentar essa dor

[Refrāo]

</div><div class="kvMV">              <b data-chord-name="G" data-chord-index="96" data-chord-scope-id="inline-chord-96">G</b>    <b data-chord-name="Bm" data-chord-index="97" data-chord-scope-id="inline-chord-97">Bm</b>  <b data-chord-name="C" data-chord-index="98" data-chord-scope-id="inline-chord-98">C</b>
Que se chama amor
</div><div class="kvMV">     <b data-chord-name="D7" data-chord-index="99" data-chord-scope-id="inline-chord-99">D7</b>            <b data-chord-name="G" data-chord-index="100" data-chord-scope-id="inline-chord-100">G</b>     <b data-chord-name="Bm" data-chord-index="101" data-chord-scope-id="inline-chord-101">Bm</b>  <b data-chord-name="C" data-chord-index="102" data-chord-scope-id="inline-chord-102">C</b>
Tomou conta do meu   ser
</div><div class="kvMV">      <b data-chord-name="D7" data-chord-index="103" data-chord-scope-id="inline-chord-103">D7</b>           <b data-chord-name="G" data-chord-index="104" data-chord-scope-id="inline-chord-104">G</b>
Dia-a-dia pouco a pouco
</div><div class="kvMV">     <b data-chord-name="Bm" data-chord-index="105" data-chord-scope-id="inline-chord-105">Bm</b>           <b data-chord-name="C" data-chord-index="106" data-chord-scope-id="inline-chord-106">C</b>
Já estou ficando louco
</div><div class="kvMV">       <b data-chord-name="D7" data-chord-index="107" data-chord-scope-id="inline-chord-107">D7</b>        <b data-chord-name="G" data-chord-index="108" data-chord-scope-id="inline-chord-108">G</b>    <b data-chord-name="Bm" data-chord-index="109" data-chord-scope-id="inline-chord-109">Bm</b>   <b data-chord-name="C" data-chord-index="110" data-chord-scope-id="inline-chord-110">C</b>  <b data-chord-name="D7" data-chord-index="111" data-chord-scope-id="inline-chord-111">D7</b>
Só por causa de você

</div><div class="kvMV"><b data-chord-name="D7" data-chord-index="112" data-chord-scope-id="inline-chord-112">D7</b>              <b data-chord-name="G" data-chord-index="113" data-chord-scope-id="inline-chord-113">G</b>     <b data-chord-name="Bm" data-chord-index="114" data-chord-scope-id="inline-chord-114">Bm</b>  <b data-chord-name="C" data-chord-index="115" data-chord-scope-id="inline-chord-115">C</b>
    Que se chama amor
</div><div class="kvMV">     <b data-chord-name="D7" data-chord-index="116" data-chord-scope-id="inline-chord-116">D7</b>            <b data-chord-name="G" data-chord-index="117" data-chord-scope-id="inline-chord-117">G</b>    <b data-chord-name="Bm" data-chord-index="118" data-chord-scope-id="inline-chord-118">Bm</b>    <b data-chord-name="C" data-chord-index="119" data-chord-scope-id="inline-chord-119">C</b>
Tomou conta do meu   ser
</div><div class="kvMV">     <b data-chord-name="D7" data-chord-index="120" data-chord-scope-id="inline-chord-120">D7</b>            <b data-chord-name="G" data-chord-index="121" data-chord-scope-id="inline-chord-121">G</b>
Dia-a-dia pouco a pouco
</div><div class="kvMV">     <b data-chord-name="Bm" data-chord-index="122" data-chord-scope-id="inline-chord-122">Bm</b>         <b data-chord-name="C" data-chord-index="123" data-chord-scope-id="inline-chord-123">C</b>
Já estou ficando louco
</div><div class="kvMV">        <b data-chord-name="D7" data-chord-index="124" data-chord-scope-id="inline-chord-124">D7</b>         <b data-chord-name="G" data-chord-index="125" data-chord-scope-id="inline-chord-125">G</b>      <b data-chord-name="Bm" data-chord-index="126" data-chord-scope-id="inline-chord-126">Bm</b>   <b data-chord-name="C" data-chord-index="127" data-chord-scope-id="inline-chord-127">C</b>
Só por causa  de você
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function QueSeChamaAmorPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/so-pra-contrariar/que-se-chama-amor/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="so-pra-contrariar"
        songSlug="que-se-chama-amor"
      />
      <FloatingMenu />
    </>
  );
}
