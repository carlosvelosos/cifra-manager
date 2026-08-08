import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-ben-jor/pais-tropical/

const cifra = `Jorge Ben Jor - Pais Tropical

<div class="kvMV">[Intro]

[Parte 1]
</div><div class="kvMV"><div class="tabs"><span class="tab">E|-0-3--5-5/6-6--5--3--5--------------------------------| 
B|-0-3--5-5/6-6--5--3--5--------------------------------| 
G|-0-3--5-5/6-6--5--3--5--------------------------------| 
D|------------------------------------------------------| 
A|------------------------------------------------------| 
E|------------------------------------------------------| 
</span></div>
[Parte 2]
</div><div class="kvMV"><div class="tabs"><span class="tab">E|-0-3--5-5/6-6--5--3-----------------------------------| 
B|-0-3--5-5/6-6--5--3-----------------------------------| 
G|-0-3--5-5/6-6--5--3-----------------------------------| 
D|------------------------------------------------------| 
A|------------------------------------------------------| 
E|------------------------------------------------------| 
</span></div>
</div><div class="kvMV">( <b data-chord-name="G7" data-chord-index="0" data-chord-scope-id="inline-chord-0">G7</b>  <b data-chord-name="C7" data-chord-index="1" data-chord-scope-id="inline-chord-1">C7</b>  <b data-chord-name="D7" data-chord-index="2" data-chord-scope-id="inline-chord-2">D7</b> )
</div><div class="kvMV">( <b data-chord-name="G7" data-chord-index="3" data-chord-scope-id="inline-chord-3">G7</b>  <b data-chord-name="C7" data-chord-index="4" data-chord-scope-id="inline-chord-4">C7</b>  <b data-chord-name="D7" data-chord-index="5" data-chord-scope-id="inline-chord-5">D7</b> )
</div><div class="kvMV">( <b data-chord-name="G7" data-chord-index="6" data-chord-scope-id="inline-chord-6">G7</b>  <b data-chord-name="C7" data-chord-index="7" data-chord-scope-id="inline-chord-7">C7</b>  <b data-chord-name="D7" data-chord-index="8" data-chord-scope-id="inline-chord-8">D7</b> )
</div><div class="kvMV">( <b data-chord-name="G7" data-chord-index="9" data-chord-scope-id="inline-chord-9">G7</b>  <b data-chord-name="C7" data-chord-index="10" data-chord-scope-id="inline-chord-10">C7</b>  <b data-chord-name="D7" data-chord-index="11" data-chord-scope-id="inline-chord-11">D7</b> )

[Refrão]

</div><div class="kvMV"> <b data-chord-name="Em7" data-chord-index="12" data-chord-scope-id="inline-chord-12">Em7</b>  <b data-chord-name="D" data-chord-index="13" data-chord-scope-id="inline-chord-13">D</b>  <b data-chord-name="C" data-chord-index="14" data-chord-scope-id="inline-chord-14">C</b>       <b data-chord-name="D7" data-chord-index="15" data-chord-scope-id="inline-chord-15">D7</b>       <b data-chord-name="Em7" data-chord-index="16" data-chord-scope-id="inline-chord-16">Em7</b>
Moro       num país tropical
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="17" data-chord-scope-id="inline-chord-17">D</b>  <b data-chord-name="C" data-chord-index="18" data-chord-scope-id="inline-chord-18">C</b>       <b data-chord-name="D7" data-chord-index="19" data-chord-scope-id="inline-chord-19">D7</b>       <b data-chord-name="Em7" data-chord-index="20" data-chord-scope-id="inline-chord-20">Em7</b>
     Abençoado por Deus
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="21" data-chord-scope-id="inline-chord-21">D</b>      <b data-chord-name="C" data-chord-index="22" data-chord-scope-id="inline-chord-22">C</b>        <b data-chord-name="D7" data-chord-index="23" data-chord-scope-id="inline-chord-23">D7</b>  <b data-chord-name="Em7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Em7</b>
  E bonito por natureza
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="25" data-chord-scope-id="inline-chord-25">D</b>    <b data-chord-name="C" data-chord-index="26" data-chord-scope-id="inline-chord-26">C</b>
Mas que beleza
</div><div class="kvMV">    <b data-chord-name="D7" data-chord-index="27" data-chord-scope-id="inline-chord-27">D7</b>  <b data-chord-name="Em7" data-chord-index="28" data-chord-scope-id="inline-chord-28">Em7</b>  <b data-chord-name="D" data-chord-index="29" data-chord-scope-id="inline-chord-29">D</b>  <b data-chord-name="C" data-chord-index="30" data-chord-scope-id="inline-chord-30">C</b>
Em fevereiro
</div><div class="kvMV"> <b data-chord-name="D7" data-chord-index="31" data-chord-scope-id="inline-chord-31">D7</b>       <b data-chord-name="Em7" data-chord-index="32" data-chord-scope-id="inline-chord-32">Em7</b>  <b data-chord-name="D" data-chord-index="33" data-chord-scope-id="inline-chord-33">D</b>  <b data-chord-name="C" data-chord-index="34" data-chord-scope-id="inline-chord-34">C</b>
Tem carnaval
</div><div class="kvMV">             <b data-chord-name="D7" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7</b>
Eu tenho um carro
</div><div class="kvMV">                <b data-chord-name="Em7" data-chord-index="36" data-chord-scope-id="inline-chord-36">Em7</b>     <b data-chord-name="D" data-chord-index="37" data-chord-scope-id="inline-chord-37">D</b>
E uma guitarra cantante
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="38" data-chord-scope-id="inline-chord-38">C</b>
Sou Flamengo
</div><div class="kvMV">         <b data-chord-name="D7" data-chord-index="39" data-chord-scope-id="inline-chord-39">D7</b>            <b data-chord-name="G7" data-chord-index="40" data-chord-scope-id="inline-chord-40">G7</b>
E minha nega continua deliciante

[Segunda Parte]

</div><div class="kvMV">    <b data-chord-name="C7" data-chord-index="41" data-chord-scope-id="inline-chord-41">C7</b>
Sambaby

Sambaby
</div><div class="kvMV">                          <b data-chord-name="G7" data-chord-index="42" data-chord-scope-id="inline-chord-42">G7</b>
Eu posso não ser um band leader
</div><div class="kvMV">                   <b data-chord-name="C7" data-chord-index="43" data-chord-scope-id="inline-chord-43">C7</b>
Pois é, mas assim mesmo lá em casa

Todos meus amigos
</div><div class="kvMV">                         <b data-chord-name="G7" data-chord-index="44" data-chord-scope-id="inline-chord-44">G7</b>
Meus camaradinhas me respeitam
</div><div class="kvMV">        <b data-chord-name="C7" data-chord-index="45" data-chord-scope-id="inline-chord-45">C7</b>
Pois é, essa é a razão da simpatia
</div><div class="kvMV">                   <b data-chord-name="D7" data-chord-index="46" data-chord-scope-id="inline-chord-46">D7</b>
Do poder, do algo mais e da alegria

[Refrão]

</div><div class="kvMV"> <b data-chord-name="Em7" data-chord-index="47" data-chord-scope-id="inline-chord-47">Em7</b>  <b data-chord-name="D" data-chord-index="48" data-chord-scope-id="inline-chord-48">D</b>  <b data-chord-name="C" data-chord-index="49" data-chord-scope-id="inline-chord-49">C</b>       <b data-chord-name="D7" data-chord-index="50" data-chord-scope-id="inline-chord-50">D7</b>       <b data-chord-name="Em7" data-chord-index="51" data-chord-scope-id="inline-chord-51">Em7</b>
Moro       num país tropical
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="52" data-chord-scope-id="inline-chord-52">D</b>  <b data-chord-name="C" data-chord-index="53" data-chord-scope-id="inline-chord-53">C</b>       <b data-chord-name="D7" data-chord-index="54" data-chord-scope-id="inline-chord-54">D7</b>       <b data-chord-name="Em7" data-chord-index="55" data-chord-scope-id="inline-chord-55">Em7</b>
     Abençoado por Deus
</div><div class="kvMV"><b data-chord-name="D" data-chord-index="56" data-chord-scope-id="inline-chord-56">D</b>      <b data-chord-name="C" data-chord-index="57" data-chord-scope-id="inline-chord-57">C</b>        <b data-chord-name="D7" data-chord-index="58" data-chord-scope-id="inline-chord-58">D7</b>  <b data-chord-name="Em7" data-chord-index="59" data-chord-scope-id="inline-chord-59">Em7</b>
  E bonito por natureza
</div><div class="kvMV">      <b data-chord-name="D" data-chord-index="60" data-chord-scope-id="inline-chord-60">D</b>    <b data-chord-name="C" data-chord-index="61" data-chord-scope-id="inline-chord-61">C</b>
Mas que beleza
</div><div class="kvMV">    <b data-chord-name="D7" data-chord-index="62" data-chord-scope-id="inline-chord-62">D7</b>  <b data-chord-name="Em7" data-chord-index="63" data-chord-scope-id="inline-chord-63">Em7</b>  <b data-chord-name="D" data-chord-index="64" data-chord-scope-id="inline-chord-64">D</b>  <b data-chord-name="C" data-chord-index="65" data-chord-scope-id="inline-chord-65">C</b>
Em fevereiro
</div><div class="kvMV"> <b data-chord-name="D7" data-chord-index="66" data-chord-scope-id="inline-chord-66">D7</b>       <b data-chord-name="Em7" data-chord-index="67" data-chord-scope-id="inline-chord-67">Em7</b>  <b data-chord-name="D" data-chord-index="68" data-chord-scope-id="inline-chord-68">D</b>  <b data-chord-name="C" data-chord-index="69" data-chord-scope-id="inline-chord-69">C</b>
Tem carnaval
</div><div class="kvMV">             <b data-chord-name="D7" data-chord-index="70" data-chord-scope-id="inline-chord-70">D7</b>
Eu tenho um carro
</div><div class="kvMV">                <b data-chord-name="Em7" data-chord-index="71" data-chord-scope-id="inline-chord-71">Em7</b>     <b data-chord-name="D" data-chord-index="72" data-chord-scope-id="inline-chord-72">D</b>
E uma guitarra cantante
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="73" data-chord-scope-id="inline-chord-73">C</b>
Sou Flamengo
</div><div class="kvMV">         <b data-chord-name="D7" data-chord-index="74" data-chord-scope-id="inline-chord-74">D7</b>            <b data-chord-name="G7" data-chord-index="75" data-chord-scope-id="inline-chord-75">G7</b>
E minha nega continua deliciante

[Segunda Parte]

</div><div class="kvMV">    <b data-chord-name="C7" data-chord-index="76" data-chord-scope-id="inline-chord-76">C7</b>
Sambaby

Sambaby
</div><div class="kvMV">                                 <b data-chord-name="G7" data-chord-index="77" data-chord-scope-id="inline-chord-77">G7</b>
Sou um menino de mentalidade mediana
</div><div class="kvMV">                   <b data-chord-name="C7" data-chord-index="78" data-chord-scope-id="inline-chord-78">C7</b>
Pois é, mas assim mesmo

Feliz da vida, contente
</div><div class="kvMV">                     <b data-chord-name="G7" data-chord-index="79" data-chord-scope-id="inline-chord-79">G7</b>
Não devo nada a ninguém
</div><div class="kvMV">         <b data-chord-name="C7" data-chord-index="80" data-chord-scope-id="inline-chord-80">C7</b>
Pois é, pois eu sou feliz
</div><div class="kvMV">                    <b data-chord-name="D7" data-chord-index="81" data-chord-scope-id="inline-chord-81">D7</b>
Muito feliz comigo mesmo

[Refrão Final]

</div><div class="kvMV"> <b data-chord-name="Em7" data-chord-index="82" data-chord-scope-id="inline-chord-82">Em7</b>  <b data-chord-name="D" data-chord-index="83" data-chord-scope-id="inline-chord-83">D</b>  <b data-chord-name="C" data-chord-index="84" data-chord-scope-id="inline-chord-84">C</b>
Mó
</div><div class="kvMV">     <b data-chord-name="D7" data-chord-index="85" data-chord-scope-id="inline-chord-85">D7</b>     <b data-chord-name="Em7" data-chord-index="86" data-chord-scope-id="inline-chord-86">Em7</b>  <b data-chord-name="D" data-chord-index="87" data-chord-scope-id="inline-chord-87">D</b>  <b data-chord-name="C" data-chord-index="88" data-chord-scope-id="inline-chord-88">C</b>
Num pa-tro-pi
</div><div class="kvMV">      <b data-chord-name="D7" data-chord-index="89" data-chord-scope-id="inline-chord-89">D7</b>     <b data-chord-name="Em7" data-chord-index="90" data-chord-scope-id="inline-chord-90">Em7</b>  <b data-chord-name="D" data-chord-index="91" data-chord-scope-id="inline-chord-91">D</b>
Abençoa-por-dê
</div><div class="kvMV">     <b data-chord-name="C" data-chord-index="92" data-chord-scope-id="inline-chord-92">C</b>      <b data-chord-name="D7" data-chord-index="93" data-chord-scope-id="inline-chord-93">D7</b>   <b data-chord-name="Em7" data-chord-index="94" data-chord-scope-id="inline-chord-94">Em7</b>
E-buni-por-na-turê
</div><div class="kvMV">     <b data-chord-name="D" data-chord-index="95" data-chord-scope-id="inline-chord-95">D</b>    <b data-chord-name="C" data-chord-index="96" data-chord-scope-id="inline-chord-96">C</b>
Ma-que-belê
</div><div class="kvMV">    <b data-chord-name="D7" data-chord-index="97" data-chord-scope-id="inline-chord-97">D7</b>    <b data-chord-name="Em7" data-chord-index="98" data-chord-scope-id="inline-chord-98">Em7</b>  <b data-chord-name="D" data-chord-index="99" data-chord-scope-id="inline-chord-99">D</b>  <b data-chord-name="C" data-chord-index="100" data-chord-scope-id="inline-chord-100">C</b>
Em feverê
</div><div class="kvMV"> <b data-chord-name="D7" data-chord-index="101" data-chord-scope-id="inline-chord-101">D7</b>     <b data-chord-name="Em7" data-chord-index="102" data-chord-scope-id="inline-chord-102">Em7</b>  <b data-chord-name="D" data-chord-index="103" data-chord-scope-id="inline-chord-103">D</b>  <b data-chord-name="C" data-chord-index="104" data-chord-scope-id="inline-chord-104">C</b>
Tem carná
</div><div class="kvMV">        <b data-chord-name="D7" data-chord-index="105" data-chord-scope-id="inline-chord-105">D7</b>      <b data-chord-name="Em7" data-chord-index="106" data-chord-scope-id="inline-chord-106">Em7</b>  <b data-chord-name="D" data-chord-index="107" data-chord-scope-id="inline-chord-107">D</b>
Tem um cá, um viô
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="108" data-chord-scope-id="inline-chord-108">C</b>
Sou flamê
</div><div class="kvMV">         <b data-chord-name="D7" data-chord-index="109" data-chord-scope-id="inline-chord-109">D7</b>      <b data-chord-name="G7" data-chord-index="110" data-chord-scope-id="inline-chord-110">G7</b>
Tenhuma nê chamá____terê
</div><div class="kvMV">          <b data-chord-name="C7" data-chord-index="111" data-chord-scope-id="inline-chord-111">C7</b>
Sou fla-fla
</div><div class="kvMV">    <b data-chord-name="D7" data-chord-index="112" data-chord-scope-id="inline-chord-112">D7</b>      <b data-chord-name="G7" data-chord-index="113" data-chord-scope-id="inline-chord-113">G7</b>
Ela é mê-mê
</div><div class="kvMV">          <b data-chord-name="C7" data-chord-index="114" data-chord-scope-id="inline-chord-114">C7</b>
Sou fla-fla
</div><div class="kvMV">    <b data-chord-name="D7" data-chord-index="115" data-chord-scope-id="inline-chord-115">D7</b>      <b data-chord-name="G7" data-chord-index="116" data-chord-scope-id="inline-chord-116">G7</b>
Ela é mê-mê

</div><div class="kvMV">[Final] <b data-chord-name="C7" data-chord-index="117" data-chord-scope-id="inline-chord-117">C7</b>  <b data-chord-name="D7" data-chord-index="118" data-chord-scope-id="inline-chord-118">D7</b>  <b data-chord-name="G7" data-chord-index="119" data-chord-scope-id="inline-chord-119">G7</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function PaisTropicalPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-ben-jor/pais-tropical/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-ben-jor"
        songSlug="pais-tropical"
      />
      <FloatingMenu />
    </>
  );
}
