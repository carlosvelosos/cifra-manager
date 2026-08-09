import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/arlindo-cruz/o-show-tem-que-continuar/

const cifra = `Arlindo Cruz - O Show Tem Que Continuar

<div class="kvMV">[Intro] <b data-chord-name="C7M" data-chord-index="0" data-chord-scope-id="inline-chord-0">C7M</b>  <b data-chord-name="C7" data-chord-index="1" data-chord-scope-id="inline-chord-1">C7</b>

</div><div class="kvMV">            <b data-chord-name="F#m7(5-)" data-chord-index="2" data-chord-scope-id="inline-chord-2">F#m7(5-)</b>
Lalaia lalaia laia
</div><div class="kvMV"><b data-chord-name="Fm6" data-chord-index="3" data-chord-scope-id="inline-chord-3">Fm6</b>             <b data-chord-name="Em7" data-chord-index="4" data-chord-scope-id="inline-chord-4">Em7</b>
    Lalaia lalaia laia
</div><div class="kvMV"><b data-chord-name="Eb°" data-chord-index="5" data-chord-scope-id="inline-chord-5">Eb°</b>             <b data-chord-name="Dm7(9)" data-chord-index="6" data-chord-scope-id="inline-chord-6">Dm7(9)</b>
    Lalaia Lalaia
</div><div class="kvMV"> <b data-chord-name="G7(13)" data-chord-index="7" data-chord-scope-id="inline-chord-7">G7(13)</b>   <b data-chord-name="Gm7" data-chord-index="8" data-chord-scope-id="inline-chord-8">Gm7</b>   <b data-chord-name="C7(9)" data-chord-index="9" data-chord-scope-id="inline-chord-9">C7(9)</b>
La_______ia

</div><div class="kvMV">            <b data-chord-name="F#m7(5-)" data-chord-index="10" data-chord-scope-id="inline-chord-10">F#m7(5-)</b>
Lalaia lalaia laia
</div><div class="kvMV"><b data-chord-name="Fm6" data-chord-index="11" data-chord-scope-id="inline-chord-11">Fm6</b>             <b data-chord-name="Em7" data-chord-index="12" data-chord-scope-id="inline-chord-12">Em7</b>
    Lalaia lalaia laia
</div><div class="kvMV"><b data-chord-name="Eb°" data-chord-index="13" data-chord-scope-id="inline-chord-13">Eb°</b>             <b data-chord-name="Dm7(9)" data-chord-index="14" data-chord-scope-id="inline-chord-14">Dm7(9)</b>
    Lalaia Lalaia
</div><div class="kvMV"> <b data-chord-name="G7(13)" data-chord-index="15" data-chord-scope-id="inline-chord-15">G7(13)</b>
Laia

[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="C6(9)" data-chord-index="16" data-chord-scope-id="inline-chord-16">C6(9)</b>         <b data-chord-name="Eb°" data-chord-index="17" data-chord-scope-id="inline-chord-17">Eb°</b>         <b data-chord-name="Dm7(9)" data-chord-index="18" data-chord-scope-id="inline-chord-18">Dm7(9)</b>
      O teu choro já não toca
</div><div class="kvMV"><b data-chord-name="G7(13)" data-chord-index="19" data-chord-scope-id="inline-chord-19">G7(13)</b>      <b data-chord-name="C6(9)" data-chord-index="20" data-chord-scope-id="inline-chord-20">C6(9)</b>
       Meu bandolim
</div><div class="kvMV"> <b data-chord-name="Ebº" data-chord-index="21" data-chord-scope-id="inline-chord-21">Ebº</b>                 <b data-chord-name="Dm7(9)" data-chord-index="22" data-chord-scope-id="inline-chord-22">Dm7(9)</b>
Diz que minha voz sufoca
</div><div class="kvMV"><b data-chord-name="G7(13)" data-chord-index="23" data-chord-scope-id="inline-chord-23">G7(13)</b>         <b data-chord-name="Gm7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Gm7</b>
       Seu violão
</div><div class="kvMV"><b data-chord-name="C7(9)" data-chord-index="25" data-chord-scope-id="inline-chord-25">C7(9)</b>             <b data-chord-name="F#m7(5-)" data-chord-index="26" data-chord-scope-id="inline-chord-26">F#m7(5-)</b>
Afrouxaram-se as cordas
</div><div class="kvMV">     <b data-chord-name="Fm6" data-chord-index="27" data-chord-scope-id="inline-chord-27">Fm6</b>     <b data-chord-name="Em7" data-chord-index="28" data-chord-scope-id="inline-chord-28">Em7</b>  <b data-chord-name="Eb°" data-chord-index="29" data-chord-scope-id="inline-chord-29">Eb°</b>
E assim desafina
</div><div class="kvMV">             <b data-chord-name="Dm7(9)" data-chord-index="30" data-chord-scope-id="inline-chord-30">Dm7(9)</b>
E pobre das rimas
</div><div class="kvMV"> <b data-chord-name="G7(13)" data-chord-index="31" data-chord-scope-id="inline-chord-31">G7(13)</b>      <b data-chord-name="Gm7" data-chord-index="32" data-chord-scope-id="inline-chord-32">Gm7</b>
Da nossa canção
</div><div class="kvMV"> <b data-chord-name="C7(9)" data-chord-index="33" data-chord-scope-id="inline-chord-33">C7(9)</b>            <b data-chord-name="F#m7(5-)" data-chord-index="34" data-chord-scope-id="inline-chord-34">F#m7(5-)</b>
Hoje somos folha morta
</div><div class="kvMV"> <b data-chord-name="Fm6" data-chord-index="35" data-chord-scope-id="inline-chord-35">Fm6</b>          <b data-chord-name="Em7" data-chord-index="36" data-chord-scope-id="inline-chord-36">Em7</b>  <b data-chord-name="Ebº" data-chord-index="37" data-chord-scope-id="inline-chord-37">Ebº</b>
Metais em surdina
</div><div class="kvMV">               <b data-chord-name="Dm7(9)" data-chord-index="38" data-chord-scope-id="inline-chord-38">Dm7(9)</b>
Fechando a cortina
</div><div class="kvMV"><b data-chord-name="G7(13)" data-chord-index="39" data-chord-scope-id="inline-chord-39">G7(13)</b>            <b data-chord-name="C6(9)" data-chord-index="40" data-chord-scope-id="inline-chord-40">C6(9)</b>
       Vazio o salão

[Segunda Parte]

</div><div class="kvMV">        <b data-chord-name="Eb°" data-chord-index="41" data-chord-scope-id="inline-chord-41">Eb°</b>
Se os duetos
</div><div class="kvMV">          <b data-chord-name="Dm7(9)" data-chord-index="42" data-chord-scope-id="inline-chord-42">Dm7(9)</b>      <b data-chord-name="G7(13)" data-chord-index="43" data-chord-scope-id="inline-chord-43">G7(13)</b>
Não se encontram mais
</div><div class="kvMV">      <b data-chord-name="Em7" data-chord-index="44" data-chord-scope-id="inline-chord-44">Em7</b>               <b data-chord-name="Eb°" data-chord-index="45" data-chord-scope-id="inline-chord-45">Eb°</b>
E os solos perderam emoção
</div><div class="kvMV">       <b data-chord-name="Dm7(9)" data-chord-index="46" data-chord-scope-id="inline-chord-46">Dm7(9)</b>   <b data-chord-name="G7(13)" data-chord-index="47" data-chord-scope-id="inline-chord-47">G7(13)</b>
Se acabou o gás
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="48" data-chord-scope-id="inline-chord-48">C6(9)</b>
Pra cantar o mais simples refrão

</div><div class="kvMV">            <b data-chord-name="Bm7(5-)" data-chord-index="49" data-chord-scope-id="inline-chord-49">Bm7(5-)</b>
Se a gente nota
</div><div class="kvMV"><b data-chord-name="E7" data-chord-index="50" data-chord-scope-id="inline-chord-50">E7</b>             <b data-chord-name="Am7" data-chord-index="51" data-chord-scope-id="inline-chord-51">Am7</b>  <b data-chord-name="Am/G" data-chord-index="52" data-chord-scope-id="inline-chord-52">Am/G</b>
   Que uma só nota
</div><div class="kvMV">          <b data-chord-name="Dm7(9)" data-chord-index="53" data-chord-scope-id="inline-chord-53">Dm7(9)</b>
Já nos esgota
</div><div class="kvMV">      <b data-chord-name="G7(13)" data-chord-index="54" data-chord-scope-id="inline-chord-54">G7(13)</b>        <b data-chord-name="Gm7" data-chord-index="55" data-chord-scope-id="inline-chord-55">Gm7</b>  <b data-chord-name="C7(9)" data-chord-index="56" data-chord-scope-id="inline-chord-56">C7(9)</b>
E o show perde a razão

[Refrão]

</div><div class="kvMV">              <b data-chord-name="F#m7(5-)" data-chord-index="57" data-chord-scope-id="inline-chord-57">F#m7(5-)</b>  <b data-chord-name="Fm6" data-chord-index="58" data-chord-scope-id="inline-chord-58">Fm6</b>
Nós iremos achar o tom
</div><div class="kvMV">                  <b data-chord-name="Em7" data-chord-index="59" data-chord-scope-id="inline-chord-59">Em7</b>      <b data-chord-name="Eb°" data-chord-index="60" data-chord-scope-id="inline-chord-60">Eb°</b>
Um acorde com um lindo som
</div><div class="kvMV">                 <b data-chord-name="Dm7(9)" data-chord-index="61" data-chord-scope-id="inline-chord-61">Dm7(9)</b>
E fazer com que fique bom
</div><div class="kvMV"><b data-chord-name="G7(13)" data-chord-index="62" data-chord-scope-id="inline-chord-62">G7(13)</b>     <b data-chord-name="Gm7" data-chord-index="63" data-chord-scope-id="inline-chord-63">Gm7</b>             <b data-chord-name="C7(9)" data-chord-index="64" data-chord-scope-id="inline-chord-64">C7(9)</b>
Outra vez,     o nosso cantar

</div><div class="kvMV">               <b data-chord-name="F#m7(5-)" data-chord-index="65" data-chord-scope-id="inline-chord-65">F#m7(5-)</b>  <b data-chord-name="Fm6" data-chord-index="66" data-chord-scope-id="inline-chord-66">Fm6</b>
E a gente vai ser feliz
</div><div class="kvMV">                <b data-chord-name="Em7" data-chord-index="67" data-chord-scope-id="inline-chord-67">Em7</b>      <b data-chord-name="Eb°" data-chord-index="68" data-chord-scope-id="inline-chord-68">Eb°</b>
Olha nós outra vez no ar
</div><div class="kvMV">                   <b data-chord-name="Dm7(9)" data-chord-index="69" data-chord-scope-id="inline-chord-69">Dm7(9)</b>  <b data-chord-name="G7(13)" data-chord-index="70" data-chord-scope-id="inline-chord-70">G7(13)</b>
O show tem que conti______nuar

</div><div class="kvMV">( <b data-chord-name="C6(9)" data-chord-index="71" data-chord-scope-id="inline-chord-71">C6(9)</b> )

[Segunda Parte]

</div><div class="kvMV">        <b data-chord-name="Eb°" data-chord-index="72" data-chord-scope-id="inline-chord-72">Eb°</b>
Se os duetos
</div><div class="kvMV">          <b data-chord-name="Dm7(9)" data-chord-index="73" data-chord-scope-id="inline-chord-73">Dm7(9)</b>      <b data-chord-name="G7(13)" data-chord-index="74" data-chord-scope-id="inline-chord-74">G7(13)</b>
Não se encontram mais
</div><div class="kvMV">      <b data-chord-name="Em7" data-chord-index="75" data-chord-scope-id="inline-chord-75">Em7</b>               <b data-chord-name="Eb°" data-chord-index="76" data-chord-scope-id="inline-chord-76">Eb°</b>
E os solos perderam emoção
</div><div class="kvMV">       <b data-chord-name="Dm7(9)" data-chord-index="77" data-chord-scope-id="inline-chord-77">Dm7(9)</b>   <b data-chord-name="G7(13)" data-chord-index="78" data-chord-scope-id="inline-chord-78">G7(13)</b>
Se acabou o gás
</div><div class="kvMV">        <b data-chord-name="C6(9)" data-chord-index="79" data-chord-scope-id="inline-chord-79">C6(9)</b>
Pra cantar o mais simples refrão

</div><div class="kvMV">            <b data-chord-name="Bm7(5-)" data-chord-index="80" data-chord-scope-id="inline-chord-80">Bm7(5-)</b>
Se a gente nota
</div><div class="kvMV"><b data-chord-name="E7" data-chord-index="81" data-chord-scope-id="inline-chord-81">E7</b>             <b data-chord-name="Am7" data-chord-index="82" data-chord-scope-id="inline-chord-82">Am7</b>  <b data-chord-name="Am/G" data-chord-index="83" data-chord-scope-id="inline-chord-83">Am/G</b>
   Que uma só nota
</div><div class="kvMV">          <b data-chord-name="Dm7(9)" data-chord-index="84" data-chord-scope-id="inline-chord-84">Dm7(9)</b>
Já nos esgota
</div><div class="kvMV">      <b data-chord-name="G7(13)" data-chord-index="85" data-chord-scope-id="inline-chord-85">G7(13)</b>        <b data-chord-name="Gm7" data-chord-index="86" data-chord-scope-id="inline-chord-86">Gm7</b>  <b data-chord-name="C7(9)" data-chord-index="87" data-chord-scope-id="inline-chord-87">C7(9)</b>
E o show perde a razão

[Refrão]

</div><div class="kvMV">              <b data-chord-name="F#m7(5-)" data-chord-index="88" data-chord-scope-id="inline-chord-88">F#m7(5-)</b>  <b data-chord-name="Fm6" data-chord-index="89" data-chord-scope-id="inline-chord-89">Fm6</b>
Nós iremos achar o tom
</div><div class="kvMV">                  <b data-chord-name="Em7" data-chord-index="90" data-chord-scope-id="inline-chord-90">Em7</b>      <b data-chord-name="Eb°" data-chord-index="91" data-chord-scope-id="inline-chord-91">Eb°</b>
Um acorde com um lindo som
</div><div class="kvMV">                 <b data-chord-name="Dm7(9)" data-chord-index="92" data-chord-scope-id="inline-chord-92">Dm7(9)</b>
E fazer com que fique bom
</div><div class="kvMV"><b data-chord-name="G7(13)" data-chord-index="93" data-chord-scope-id="inline-chord-93">G7(13)</b>     <b data-chord-name="Gm7" data-chord-index="94" data-chord-scope-id="inline-chord-94">Gm7</b>             <b data-chord-name="C7(9)" data-chord-index="95" data-chord-scope-id="inline-chord-95">C7(9)</b>
Outra vez,     o nosso cantar

</div><div class="kvMV">               <b data-chord-name="F#m7(5-)" data-chord-index="96" data-chord-scope-id="inline-chord-96">F#m7(5-)</b>  <b data-chord-name="Fm6" data-chord-index="97" data-chord-scope-id="inline-chord-97">Fm6</b>
E a gente vai ser feliz
</div><div class="kvMV">                <b data-chord-name="Em7" data-chord-index="98" data-chord-scope-id="inline-chord-98">Em7</b>      <b data-chord-name="Eb°" data-chord-index="99" data-chord-scope-id="inline-chord-99">Eb°</b>
Olha nós outra vez no ar
</div><div class="kvMV">                   <b data-chord-name="Dm7(9)" data-chord-index="100" data-chord-scope-id="inline-chord-100">Dm7(9)</b>  <b data-chord-name="G7(13)" data-chord-index="101" data-chord-scope-id="inline-chord-101">G7(13)</b>
O show tem que conti______nuar

</div><div class="kvMV">( <b data-chord-name="C7M" data-chord-index="102" data-chord-scope-id="inline-chord-102">C7M</b>  <b data-chord-name="C7" data-chord-index="103" data-chord-scope-id="inline-chord-103">C7</b> )

</div><div class="kvMV">             <b data-chord-name="F#m7(5-)" data-chord-index="104" data-chord-scope-id="inline-chord-104">F#m7(5-)</b>  <b data-chord-name="Fm6" data-chord-index="105" data-chord-scope-id="inline-chord-105">Fm6</b>
Nós iremos até Paris
</div><div class="kvMV">             <b data-chord-name="Em7" data-chord-index="106" data-chord-scope-id="inline-chord-106">Em7</b>   <b data-chord-name="Eb°" data-chord-index="107" data-chord-scope-id="inline-chord-107">Eb°</b>
Arrasar no Olimpia
</div><div class="kvMV">                   <b data-chord-name="Dm7(9)" data-chord-index="108" data-chord-scope-id="inline-chord-108">Dm7(9)</b>  <b data-chord-name="G7(13)" data-chord-index="109" data-chord-scope-id="inline-chord-109">G7(13)</b>
O show tem que conti______nuar

</div><div class="kvMV">( <b data-chord-name="Gm7" data-chord-index="110" data-chord-scope-id="inline-chord-110">Gm7</b>  <b data-chord-name="C7(9)" data-chord-index="111" data-chord-scope-id="inline-chord-111">C7(9)</b> )

</div><div class="kvMV">               <b data-chord-name="F#m7(5-)" data-chord-index="112" data-chord-scope-id="inline-chord-112">F#m7(5-)</b>
Olha o povo pedindo bis
</div><div class="kvMV"><b data-chord-name="Fm6" data-chord-index="113" data-chord-scope-id="inline-chord-113">Fm6</b>                  <b data-chord-name="Em7" data-chord-index="114" data-chord-scope-id="inline-chord-114">Em7</b>        <b data-chord-name="Eb°" data-chord-index="115" data-chord-scope-id="inline-chord-115">Eb°</b>
    Os ingressos vão se esgotar
</div><div class="kvMV">                   <b data-chord-name="Dm7(9)" data-chord-index="116" data-chord-scope-id="inline-chord-116">Dm7(9)</b>  <b data-chord-name="G7(13)" data-chord-index="117" data-chord-scope-id="inline-chord-117">G7(13)</b>
O show tem que conti______nuar

</div><div class="kvMV">( <b data-chord-name="C7M" data-chord-index="118" data-chord-scope-id="inline-chord-118">C7M</b>  <b data-chord-name="C7" data-chord-index="119" data-chord-scope-id="inline-chord-119">C7</b> )

</div><div class="kvMV">                <b data-chord-name="F#m7(5-)" data-chord-index="120" data-chord-scope-id="inline-chord-120">F#m7(5-)</b>
Todo mundo que hoje diz
</div><div class="kvMV"><b data-chord-name="Fm6" data-chord-index="121" data-chord-scope-id="inline-chord-121">Fm6</b>                  <b data-chord-name="Em7" data-chord-index="122" data-chord-scope-id="inline-chord-122">Em7</b>  <b data-chord-name="Eb°" data-chord-index="123" data-chord-scope-id="inline-chord-123">Eb°</b>
    Acabou vai se admirar
</div><div class="kvMV">                   <b data-chord-name="Dm7(9)" data-chord-index="124" data-chord-scope-id="inline-chord-124">Dm7(9)</b>  <b data-chord-name="G7(13)" data-chord-index="125" data-chord-scope-id="inline-chord-125">G7(13)</b>
Nosso amor vai conti______nuar

</div><div class="kvMV">( <b data-chord-name="Gm7" data-chord-index="126" data-chord-scope-id="inline-chord-126">Gm7</b>  <b data-chord-name="C7(9)" data-chord-index="127" data-chord-scope-id="inline-chord-127">C7(9)</b> )

</div><div class="kvMV">            <b data-chord-name="F#m7(5-)" data-chord-index="128" data-chord-scope-id="inline-chord-128">F#m7(5-)</b>
Lalaia lalaia laia
</div><div class="kvMV"><b data-chord-name="Fm6" data-chord-index="129" data-chord-scope-id="inline-chord-129">Fm6</b>             <b data-chord-name="Em7" data-chord-index="130" data-chord-scope-id="inline-chord-130">Em7</b>
    Lalaia lalaia laia
</div><div class="kvMV"><b data-chord-name="Eb°" data-chord-index="131" data-chord-scope-id="inline-chord-131">Eb°</b>            <b data-chord-name="Dm7(9)" data-chord-index="132" data-chord-scope-id="inline-chord-132">Dm7(9)</b>
   Lalaia Lalaia
</div><div class="kvMV"> <b data-chord-name="G7(13)" data-chord-index="133" data-chord-scope-id="inline-chord-133">G7(13)</b>   <b data-chord-name="Gm7" data-chord-index="134" data-chord-scope-id="inline-chord-134">Gm7</b>   <b data-chord-name="C7(9)" data-chord-index="135" data-chord-scope-id="inline-chord-135">C7(9)</b>
La_______ia

</div><div class="kvMV">            <b data-chord-name="F#m7(5-)" data-chord-index="136" data-chord-scope-id="inline-chord-136">F#m7(5-)</b>
Lalaia lalaia laia
</div><div class="kvMV"><b data-chord-name="Fm6" data-chord-index="137" data-chord-scope-id="inline-chord-137">Fm6</b>             <b data-chord-name="Em7" data-chord-index="138" data-chord-scope-id="inline-chord-138">Em7</b>    <b data-chord-name="Eb°" data-chord-index="139" data-chord-scope-id="inline-chord-139">Eb°</b>
    Lalaia lalaia laia
</div><div class="kvMV">                   <b data-chord-name="Dm7(9)" data-chord-index="140" data-chord-scope-id="inline-chord-140">Dm7(9)</b> <b data-chord-name="G7(13)" data-chord-index="141" data-chord-scope-id="inline-chord-141">G7(13)</b> <b data-chord-name="C6(9)" data-chord-index="142" data-chord-scope-id="inline-chord-142">C6(9)</b>
Nosso amor vai conti_____nuar
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function OShowTemQueContinuarPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/arlindo-cruz/o-show-tem-que-continuar/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="arlindo-cruz" songSlug="o-show-tem-que-continuar" />
      <FloatingMenu />
    </>
  );
}
