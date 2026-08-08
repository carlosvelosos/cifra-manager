import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/fundo-de-quintal/vai-la-vai-la/

const cifra = `Fundo De Quintal - Vai La Vai La

<div class="kvMV"><div class="tabs"><span class="tab">[Intro]
E|--------5---8----6--------------------------------------------------------------------------
B|------5-------------------------6---5---6---5-----------------------------------------------
G|---5-----------------------------------------------7---5----7----5--------------------------
D|-------------------------------------------------------------------------8----7-------------
A|-----------------------------------------------------------------------------------8--------
E|--------------------------------------------------------------------------------------------
</span>
<span class="tab">E|--------------------------------------------------------------------------------------------
B|--------1-----1-----------------------------------------------------------------------------
G|----------3------3------2-----0-----2----0--------------------------------------------------
D|---------------------------------------------------3-----2----0---2----0--------------------
A|-------------------------------------------------------------------------------3----1----0--
E|--------------------------------------------------------------------------------------------
E|-----------------------------| 
B|-----------------------------| 
G|-----------------------------| 
D|-----------------------------| 
A|-----------------------------| 
E|---3----1--------------------| 
</span>
<span class="tab">E|--------------------------------------------------------------------------------------------
B|--------------------------------------------------------------------------------------------
G|--------------------------------------------------------------------------------------------
D|--------------------------------------------------------------------------------------------
A|-------3--5-5---3--5-5---3--5-5-3-----3--5-5---3--5-5---3--5-5--3---------------------------
E|--------------------------------------------3--------------------------------------1--------
</span></div>
Gm C7 F D7 (7 vezes)

</div><div class="kvMV">     <b data-chord-name="Gm" data-chord-index="0" data-chord-scope-id="inline-chord-0">Gm</b>       <b data-chord-name="C7" data-chord-index="1" data-chord-scope-id="inline-chord-1">C7</b>
Vai lá vai lá
</div><div class="kvMV">            <b data-chord-name="F" data-chord-index="2" data-chord-scope-id="inline-chord-2">F</b>  <b data-chord-name="D7" data-chord-index="3" data-chord-scope-id="inline-chord-3">D7</b>
Vai lá vai lá
</div><div class="kvMV">     <b data-chord-name="Gm" data-chord-index="4" data-chord-scope-id="inline-chord-4">Gm</b>       <b data-chord-name="C7" data-chord-index="5" data-chord-scope-id="inline-chord-5">C7</b>
Vai lá vai lá
</div><div class="kvMV">            <b data-chord-name="F" data-chord-index="6" data-chord-scope-id="inline-chord-6">F</b>  <b data-chord-name="D7" data-chord-index="7" data-chord-scope-id="inline-chord-7">D7</b>
Vai lá vai lá
</div><div class="kvMV">     <b data-chord-name="Gm" data-chord-index="8" data-chord-scope-id="inline-chord-8">Gm</b>
Vai lá
</div><div class="kvMV">             <b data-chord-name="C7" data-chord-index="9" data-chord-scope-id="inline-chord-9">C7</b>       <b data-chord-name="F" data-chord-index="10" data-chord-scope-id="inline-chord-10">F</b>
Vai lá no Cacique sambar
</div><div class="kvMV">               <b data-chord-name="D7" data-chord-index="11" data-chord-scope-id="inline-chord-11">D7</b>       <b data-chord-name="Gm" data-chord-index="12" data-chord-scope-id="inline-chord-12">Gm</b>
Não fique de marra vem cá
</div><div class="kvMV">               <b data-chord-name="C7" data-chord-index="13" data-chord-scope-id="inline-chord-13">C7</b>        <b data-chord-name="F" data-chord-index="14" data-chord-scope-id="inline-chord-14">F</b>
Não deixe essa onda quebrar
</div><div class="kvMV">              <b data-chord-name="D7" data-chord-index="15" data-chord-scope-id="inline-chord-15">D7</b>      <b data-chord-name="Gm" data-chord-index="16" data-chord-scope-id="inline-chord-16">Gm</b>
Meu barco já vai navegar
</div><div class="kvMV">              <b data-chord-name="C7" data-chord-index="17" data-chord-scope-id="inline-chord-17">C7</b>  <b data-chord-name="F" data-chord-index="18" data-chord-scope-id="inline-chord-18">F</b>  <b data-chord-name="D7" data-chord-index="19" data-chord-scope-id="inline-chord-19">D7</b>
Vou dar a partida
</div><div class="kvMV">    <b data-chord-name="Gm" data-chord-index="20" data-chord-scope-id="inline-chord-20">Gm</b>       <b data-chord-name="C7" data-chord-index="21" data-chord-scope-id="inline-chord-21">C7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="F" data-chord-index="22" data-chord-scope-id="inline-chord-22">F</b>       <b data-chord-name="D7" data-chord-index="23" data-chord-scope-id="inline-chord-23">D7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="Gm" data-chord-index="24" data-chord-scope-id="inline-chord-24">Gm</b>       <b data-chord-name="C7" data-chord-index="25" data-chord-scope-id="inline-chord-25">C7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="F" data-chord-index="26" data-chord-scope-id="inline-chord-26">F</b>       <b data-chord-name="D7" data-chord-index="27" data-chord-scope-id="inline-chord-27">D7</b>
Io io, io io
</div><div class="kvMV">     <b data-chord-name="Gm" data-chord-index="28" data-chord-scope-id="inline-chord-28">Gm</b>
Vem cá
</div><div class="kvMV">              <b data-chord-name="C7" data-chord-index="29" data-chord-scope-id="inline-chord-29">C7</b>       <b data-chord-name="F" data-chord-index="30" data-chord-scope-id="inline-chord-30">F</b>
Um pudim sem côco não dá
</div><div class="kvMV">                <b data-chord-name="D7" data-chord-index="31" data-chord-scope-id="inline-chord-31">D7</b>       <b data-chord-name="Gm" data-chord-index="32" data-chord-scope-id="inline-chord-32">Gm</b>
Já estou preparando o jantar
</div><div class="kvMV">              <b data-chord-name="C7" data-chord-index="33" data-chord-scope-id="inline-chord-33">C7</b>     <b data-chord-name="F" data-chord-index="34" data-chord-scope-id="inline-chord-34">F</b>
Tem pra sobremesa manjar
</div><div class="kvMV">              <b data-chord-name="D7" data-chord-index="35" data-chord-scope-id="inline-chord-35">D7</b>     <b data-chord-name="Gm" data-chord-index="36" data-chord-scope-id="inline-chord-36">Gm</b>
Pimenta não pode faltar
</div><div class="kvMV">               <b data-chord-name="C7" data-chord-index="37" data-chord-scope-id="inline-chord-37">C7</b>          <b data-chord-name="F" data-chord-index="38" data-chord-scope-id="inline-chord-38">F</b>    <b data-chord-name="D7" data-chord-index="39" data-chord-scope-id="inline-chord-39">D7</b>
Feijão sem tempero é ruim de aturar
</div><div class="kvMV">    <b data-chord-name="Gm" data-chord-index="40" data-chord-scope-id="inline-chord-40">Gm</b>       <b data-chord-name="C7" data-chord-index="41" data-chord-scope-id="inline-chord-41">C7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="F" data-chord-index="42" data-chord-scope-id="inline-chord-42">F</b>       <b data-chord-name="D7" data-chord-index="43" data-chord-scope-id="inline-chord-43">D7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="Gm" data-chord-index="44" data-chord-scope-id="inline-chord-44">Gm</b>       <b data-chord-name="C7" data-chord-index="45" data-chord-scope-id="inline-chord-45">C7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="F" data-chord-index="46" data-chord-scope-id="inline-chord-46">F</b>       <b data-chord-name="D7" data-chord-index="47" data-chord-scope-id="inline-chord-47">D7</b>
Io io, io io
</div><div class="kvMV">        <b data-chord-name="Gm" data-chord-index="48" data-chord-scope-id="inline-chord-48">Gm</b>
É, pois é
</div><div class="kvMV">           <b data-chord-name="C7" data-chord-index="49" data-chord-scope-id="inline-chord-49">C7</b>          <b data-chord-name="F" data-chord-index="50" data-chord-scope-id="inline-chord-50">F</b>
Estou procurando o José
</div><div class="kvMV">            <b data-chord-name="D7" data-chord-index="51" data-chord-scope-id="inline-chord-51">D7</b>            <b data-chord-name="Gm" data-chord-index="52" data-chord-scope-id="inline-chord-52">Gm</b>
Ficou de me dar um qualquer
</div><div class="kvMV">              <b data-chord-name="C7" data-chord-index="53" data-chord-scope-id="inline-chord-53">C7</b>      <b data-chord-name="F" data-chord-index="54" data-chord-scope-id="inline-chord-54">F</b>
Busquei na Bahia um axé
</div><div class="kvMV">         <b data-chord-name="D7" data-chord-index="55" data-chord-scope-id="inline-chord-55">D7</b>        <b data-chord-name="Gm" data-chord-index="56" data-chord-scope-id="inline-chord-56">Gm</b>
De olho no acarajé
</div><div class="kvMV">             <b data-chord-name="C7" data-chord-index="57" data-chord-scope-id="inline-chord-57">C7</b>      <b data-chord-name="F" data-chord-index="58" data-chord-scope-id="inline-chord-58">F</b>    <b data-chord-name="D7" data-chord-index="59" data-chord-scope-id="inline-chord-59">D7</b>
Ganhei uma preta no candomblé
</div><div class="kvMV">    <b data-chord-name="Gm" data-chord-index="60" data-chord-scope-id="inline-chord-60">Gm</b>       <b data-chord-name="C7" data-chord-index="61" data-chord-scope-id="inline-chord-61">C7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="F" data-chord-index="62" data-chord-scope-id="inline-chord-62">F</b>        <b data-chord-name="D7" data-chord-index="63" data-chord-scope-id="inline-chord-63">D7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="Gm" data-chord-index="64" data-chord-scope-id="inline-chord-64">Gm</b>       <b data-chord-name="C7" data-chord-index="65" data-chord-scope-id="inline-chord-65">C7</b>
Io io, io io
</div><div class="kvMV">    <b data-chord-name="F" data-chord-index="66" data-chord-scope-id="inline-chord-66">F</b>        <b data-chord-name="D7" data-chord-index="67" data-chord-scope-id="inline-chord-67">D7</b>
Io io, io io
Ai, ai, ai ai
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function VaiLaVaiLaPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/fundo-de-quintal/vai-la-vai-la/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="fundo-de-quintal"
        songSlug="vai-la-vai-la"
      />
      <FloatingMenu />
    </>
  );
}
