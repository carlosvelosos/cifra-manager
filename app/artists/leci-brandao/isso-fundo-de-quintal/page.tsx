import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/leci-brandao/isso-fundo-de-quintal/

const cifra = `Leci Brandao - Isso Fundo De Quintal

<div class="kvMV"><b data-chord-name="D" data-chord-index="0" data-chord-scope-id="inline-chord-0">D</b>  <b data-chord-name="D7" data-chord-index="1" data-chord-scope-id="inline-chord-1">D7</b>       <b data-chord-name="G" data-chord-index="2" data-chord-scope-id="inline-chord-2">G</b>         <b data-chord-name="Gm" data-chord-index="3" data-chord-scope-id="inline-chord-3">Gm</b>               <b data-chord-name="D" data-chord-index="4" data-chord-scope-id="inline-chord-4">D</b>
    O que é isso meu amor, venha me dizer
</div><div class="kvMV">       <b data-chord-name="B7" data-chord-index="5" data-chord-scope-id="inline-chord-5">B7</b>            <b data-chord-name="E7" data-chord-index="6" data-chord-scope-id="inline-chord-6">E7</b>       <b data-chord-name="A7" data-chord-index="7" data-chord-scope-id="inline-chord-7">A7</b>         <b data-chord-name="D" data-chord-index="8" data-chord-scope-id="inline-chord-8">D</b>   <b data-chord-name="D7" data-chord-index="9" data-chord-scope-id="inline-chord-9">D7</b>
Isso é fundo..de quintal, é pagode pra valer
</div><div class="kvMV">        <b data-chord-name="G" data-chord-index="10" data-chord-scope-id="inline-chord-10">G</b>         <b data-chord-name="Gm" data-chord-index="11" data-chord-scope-id="inline-chord-11">Gm</b>              <b data-chord-name="D" data-chord-index="12" data-chord-scope-id="inline-chord-12">D</b>
O que é isso meu amor, venha me dizer
</div><div class="kvMV">       <b data-chord-name="B7" data-chord-index="13" data-chord-scope-id="inline-chord-13">B7</b>            <b data-chord-name="Em7" data-chord-index="14" data-chord-scope-id="inline-chord-14">Em7</b>      <b data-chord-name="A7" data-chord-index="15" data-chord-scope-id="inline-chord-15">A7</b>         <b data-chord-name="D" data-chord-index="16" data-chord-scope-id="inline-chord-16">D</b>    <b data-chord-name="A7" data-chord-index="17" data-chord-scope-id="inline-chord-17">A7</b>
Isso é fundo..de quintal, é pagode pra valer

</div><div class="kvMV">             <b data-chord-name="D" data-chord-index="18" data-chord-scope-id="inline-chord-18">D</b>                  <b data-chord-name="A7" data-chord-index="19" data-chord-scope-id="inline-chord-19">A7</b>           <b data-chord-name="D" data-chord-index="20" data-chord-scope-id="inline-chord-20">D</b>   <b data-chord-name="A7" data-chord-index="21" data-chord-scope-id="inline-chord-21">A7</b>
E lá vem o Sereno trazendo um recado do Ubirany
</div><div class="kvMV">                  <b data-chord-name="D" data-chord-index="22" data-chord-scope-id="inline-chord-22">D</b>              <b data-chord-name="B7" data-chord-index="23" data-chord-scope-id="inline-chord-23">B7</b>                  <b data-chord-name="Em" data-chord-index="24" data-chord-scope-id="inline-chord-24">Em</b>
Vem contando pra gente Bira Presidente, vai chegar aqui
</div><div class="kvMV">                <b data-chord-name="C#m7(5-)" data-chord-index="25" data-chord-scope-id="inline-chord-25">C#m7(5-)</b>         <b data-chord-name="F#7" data-chord-index="26" data-chord-scope-id="inline-chord-26">F#7</b>             <b data-chord-name="Bm" data-chord-index="27" data-chord-scope-id="inline-chord-27">Bm</b>
Com uma cara de anjo tocando seu banjo Arlidinho Cruz
</div><div class="kvMV">             <b data-chord-name="E7" data-chord-index="28" data-chord-scope-id="inline-chord-28">E7</b>                 <b data-chord-name="Em7" data-chord-index="29" data-chord-scope-id="inline-chord-29">Em7</b>               <b data-chord-name="A7" data-chord-index="30" data-chord-scope-id="inline-chord-30">A7</b>
E Dona Ivone Lara essa jóia tão rara tão cheia de luz
</div><div class="kvMV">              <b data-chord-name="D" data-chord-index="31" data-chord-scope-id="inline-chord-31">D</b>                   <b data-chord-name="A7" data-chord-index="32" data-chord-scope-id="inline-chord-32">A7</b>              <b data-chord-name="D" data-chord-index="33" data-chord-scope-id="inline-chord-33">D</b>
E lá vem o Sombrinha fazendo harmonia com seu cavaquinho
</div><div class="kvMV">                 <b data-chord-name="Am" data-chord-index="34" data-chord-scope-id="inline-chord-34">Am</b>                  <b data-chord-name="D7" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7</b>            <b data-chord-name="G" data-chord-index="36" data-chord-scope-id="inline-chord-36">G</b>       <b data-chord-name="D7" data-chord-index="37" data-chord-scope-id="inline-chord-37">D7</b>
Vai versar um partido com um cara chamado Zeca Pagodinho

</div><div class="kvMV">            <b data-chord-name="G" data-chord-index="38" data-chord-scope-id="inline-chord-38">G</b>         <b data-chord-name="Gm" data-chord-index="39" data-chord-scope-id="inline-chord-39">Gm</b>               <b data-chord-name="D" data-chord-index="40" data-chord-scope-id="inline-chord-40">D</b>
    O que é isso meu amor, venha me dizer
</div><div class="kvMV">       <b data-chord-name="B7" data-chord-index="41" data-chord-scope-id="inline-chord-41">B7</b>            <b data-chord-name="E7" data-chord-index="42" data-chord-scope-id="inline-chord-42">E7</b>       <b data-chord-name="A7" data-chord-index="43" data-chord-scope-id="inline-chord-43">A7</b>         <b data-chord-name="D" data-chord-index="44" data-chord-scope-id="inline-chord-44">D</b>   <b data-chord-name="D7" data-chord-index="45" data-chord-scope-id="inline-chord-45">D7</b>
Isso é fundo..de quintal, é pagode pra valer
</div><div class="kvMV">        <b data-chord-name="G" data-chord-index="46" data-chord-scope-id="inline-chord-46">G</b>         <b data-chord-name="Gm" data-chord-index="47" data-chord-scope-id="inline-chord-47">Gm</b>              <b data-chord-name="D" data-chord-index="48" data-chord-scope-id="inline-chord-48">D</b>
O que é isso meu amor, venha me dizer
</div><div class="kvMV">       <b data-chord-name="B7" data-chord-index="49" data-chord-scope-id="inline-chord-49">B7</b>            <b data-chord-name="Em7" data-chord-index="50" data-chord-scope-id="inline-chord-50">Em7</b>      <b data-chord-name="A7" data-chord-index="51" data-chord-scope-id="inline-chord-51">A7</b>         <b data-chord-name="D" data-chord-index="52" data-chord-scope-id="inline-chord-52">D</b>    <b data-chord-name="A7" data-chord-index="53" data-chord-scope-id="inline-chord-53">A7</b>
Isso é fundo..de quintal, é pagode pra valer

</div><div class="kvMV">               <b data-chord-name="D" data-chord-index="54" data-chord-scope-id="inline-chord-54">D</b>                  <b data-chord-name="A7" data-chord-index="55" data-chord-scope-id="inline-chord-55">A7</b>                <b data-chord-name="D" data-chord-index="56" data-chord-scope-id="inline-chord-56">D</b>    <b data-chord-name="A7" data-chord-index="57" data-chord-scope-id="inline-chord-57">A7</b>
No Cacique de Ramos vai chegar o Cléber com seu violão
</div><div class="kvMV">             <b data-chord-name="D" data-chord-index="58" data-chord-scope-id="inline-chord-58">D</b>                 <b data-chord-name="B7" data-chord-index="59" data-chord-scope-id="inline-chord-59">B7</b>               <b data-chord-name="Em7" data-chord-index="60" data-chord-scope-id="inline-chord-60">Em7</b>
Tia Doca, bonita cantando gostoso e batendo na mão
</div><div class="kvMV">             <b data-chord-name="C#m7(5-)" data-chord-index="61" data-chord-scope-id="inline-chord-61">C#m7(5-)</b>        <b data-chord-name="F#7" data-chord-index="62" data-chord-scope-id="inline-chord-62">F#7</b>                <b data-chord-name="Bm" data-chord-index="63" data-chord-scope-id="inline-chord-63">Bm</b>
Olha a rapaziada fazendo o rateio comprando a bebida
</div><div class="kvMV">               <b data-chord-name="E7" data-chord-index="64" data-chord-scope-id="inline-chord-64">E7</b>                <b data-chord-name="Em7" data-chord-index="65" data-chord-scope-id="inline-chord-65">Em7</b>            <b data-chord-name="A7" data-chord-index="66" data-chord-scope-id="inline-chord-66">A7</b>
Deixa pra Vicentina essa negra divina fazer a comida
</div><div class="kvMV">             <b data-chord-name="D" data-chord-index="67" data-chord-scope-id="inline-chord-67">D</b>                      <b data-chord-name="A7" data-chord-index="68" data-chord-scope-id="inline-chord-68">A7</b>               <b data-chord-name="D" data-chord-index="69" data-chord-scope-id="inline-chord-69">D</b>
É tantã, é repique, é pandeiro, é cavaco pra ficar legal
</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="70" data-chord-scope-id="inline-chord-70">Am</b>                   <b data-chord-name="D7" data-chord-index="71" data-chord-scope-id="inline-chord-71">D7</b>               <b data-chord-name="G" data-chord-index="72" data-chord-scope-id="inline-chord-72">G</b>      <b data-chord-name="D7" data-chord-index="73" data-chord-scope-id="inline-chord-73">D7</b>
Todo mundo tocando, sambando e cantando no maior astral

</div><div class="kvMV">            <b data-chord-name="G" data-chord-index="74" data-chord-scope-id="inline-chord-74">G</b>         <b data-chord-name="Gm" data-chord-index="75" data-chord-scope-id="inline-chord-75">Gm</b>               <b data-chord-name="D" data-chord-index="76" data-chord-scope-id="inline-chord-76">D</b>
    O que é isso meu amor, venha me dizer
</div><div class="kvMV">       <b data-chord-name="B7" data-chord-index="77" data-chord-scope-id="inline-chord-77">B7</b>            <b data-chord-name="E7" data-chord-index="78" data-chord-scope-id="inline-chord-78">E7</b>       <b data-chord-name="A7" data-chord-index="79" data-chord-scope-id="inline-chord-79">A7</b>         <b data-chord-name="D" data-chord-index="80" data-chord-scope-id="inline-chord-80">D</b>   <b data-chord-name="D7" data-chord-index="81" data-chord-scope-id="inline-chord-81">D7</b>
Isso é fundo..de quintal, é pagode pra valer
</div><div class="kvMV">        <b data-chord-name="G" data-chord-index="82" data-chord-scope-id="inline-chord-82">G</b>         <b data-chord-name="Gm" data-chord-index="83" data-chord-scope-id="inline-chord-83">Gm</b>              <b data-chord-name="D" data-chord-index="84" data-chord-scope-id="inline-chord-84">D</b>
O que é isso meu amor, venha me dizer
</div><div class="kvMV">       <b data-chord-name="B7" data-chord-index="85" data-chord-scope-id="inline-chord-85">B7</b>            <b data-chord-name="Em7" data-chord-index="86" data-chord-scope-id="inline-chord-86">Em7</b>      <b data-chord-name="A7" data-chord-index="87" data-chord-scope-id="inline-chord-87">A7</b>         <b data-chord-name="D" data-chord-index="88" data-chord-scope-id="inline-chord-88">D</b>    <b data-chord-name="A7" data-chord-index="89" data-chord-scope-id="inline-chord-89">A7</b>
Isso é fundo..de quintal, é pagode pra valer
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function IssoFundoDeQuintalPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/leci-brandao/isso-fundo-de-quintal/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="leci-brandao"
        songSlug="isso-fundo-de-quintal"
      />
      <FloatingMenu />
    </>
  );
}
