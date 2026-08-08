import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-aragao/coisa-de-pele/

const cifra = `Jorge Aragao - Coisa De Pele

<div class="kvMV">[Intro] <b data-chord-name="F7M" data-chord-index="0" data-chord-scope-id="inline-chord-0">F7M</b>  <b data-chord-name="Gm7" data-chord-index="1" data-chord-scope-id="inline-chord-1">Gm7</b>  <b data-chord-name="Am7" data-chord-index="2" data-chord-scope-id="inline-chord-2">Am7</b>  <b data-chord-name="D7(9-)" data-chord-index="3" data-chord-scope-id="inline-chord-3">D7(9-)</b>  <b data-chord-name="Gm6" data-chord-index="4" data-chord-scope-id="inline-chord-4">Gm6</b>
</div><div class="kvMV">        <b data-chord-name="A#m6" data-chord-index="5" data-chord-scope-id="inline-chord-5">A#m6</b>  <b data-chord-name="Am7" data-chord-index="6" data-chord-scope-id="inline-chord-6">Am7</b>  <b data-chord-name="D7" data-chord-index="7" data-chord-scope-id="inline-chord-7">D7</b>  <b data-chord-name="Gm7" data-chord-index="8" data-chord-scope-id="inline-chord-8">Gm7</b>  <b data-chord-name="C7" data-chord-index="9" data-chord-scope-id="inline-chord-9">C7</b>

</div><div class="kvMV">  <b data-chord-name="F7M" data-chord-index="10" data-chord-scope-id="inline-chord-10">F7M</b>
Podemos sorrir
</div><div class="kvMV">             <b data-chord-name="Em7(5-)" data-chord-index="11" data-chord-scope-id="inline-chord-11">Em7(5-)</b>  <b data-chord-name="A7(9-)" data-chord-index="12" data-chord-scope-id="inline-chord-12">A7(9-)</b>
Nada mais nos impede
</div><div class="kvMV">   <b data-chord-name="Dm7" data-chord-index="13" data-chord-scope-id="inline-chord-13">Dm7</b>
Não dá pra fugir
</div><div class="kvMV">              <b data-chord-name="Cm7" data-chord-index="14" data-chord-scope-id="inline-chord-14">Cm7</b>   <b data-chord-name="F7" data-chord-index="15" data-chord-scope-id="inline-chord-15">F7</b>
Dessa coisa de pele
</div><div class="kvMV">   <b data-chord-name="Bb" data-chord-index="16" data-chord-scope-id="inline-chord-16">Bb</b>       <b data-chord-name="B°" data-chord-index="17" data-chord-scope-id="inline-chord-17">B°</b>
Sentida por nós
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="18" data-chord-scope-id="inline-chord-18">F</b>          <b data-chord-name="D7" data-chord-index="19" data-chord-scope-id="inline-chord-19">D7</b>
Desatando os nós
</div><div class="kvMV">  <b data-chord-name="G7(13)" data-chord-index="20" data-chord-scope-id="inline-chord-20">G7(13)</b>     <b data-chord-name="G7(13-)" data-chord-index="21" data-chord-scope-id="inline-chord-21">G7(13-)</b>
Sabemos agora
</div><div class="kvMV">     <b data-chord-name="Gm7" data-chord-index="22" data-chord-scope-id="inline-chord-22">Gm7</b>                   <b data-chord-name="C7(13-)" data-chord-index="23" data-chord-scope-id="inline-chord-23">C7(13-)</b>
Nem tudo que é bom vem de fora
</div><div class="kvMV">   <b data-chord-name="F7M" data-chord-index="24" data-chord-scope-id="inline-chord-24">F7M</b>                     <b data-chord-name="Em7(5-)" data-chord-index="25" data-chord-scope-id="inline-chord-25">Em7(5-)</b>   <b data-chord-name="A7(9-)" data-chord-index="26" data-chord-scope-id="inline-chord-26">A7(9-)</b>
E a nossa canção pelas ruas e bares
</div><div class="kvMV">     <b data-chord-name="Dm7" data-chord-index="27" data-chord-scope-id="inline-chord-27">Dm7</b>
Nos traz a razão
</div><div class="kvMV">             <b data-chord-name="Cm7" data-chord-index="28" data-chord-scope-id="inline-chord-28">Cm7</b>   <b data-chord-name="F7" data-chord-index="29" data-chord-scope-id="inline-chord-29">F7</b>
Relembrando Palmares
</div><div class="kvMV">   <b data-chord-name="Bb" data-chord-index="30" data-chord-scope-id="inline-chord-30">Bb</b>        <b data-chord-name="Bº" data-chord-index="31" data-chord-scope-id="inline-chord-31">Bº</b>
Foi bom insistir
</div><div class="kvMV">    <b data-chord-name="F" data-chord-index="32" data-chord-scope-id="inline-chord-32">F</b>        <b data-chord-name="D7" data-chord-index="33" data-chord-scope-id="inline-chord-33">D7</b>
Compôr e ouvir
</div><div class="kvMV">   <b data-chord-name="G7(13)" data-chord-index="34" data-chord-scope-id="inline-chord-34">G7(13)</b>    <b data-chord-name="G7(13-)" data-chord-index="35" data-chord-scope-id="inline-chord-35">G7(13-)</b>    <b data-chord-name="Gm7" data-chord-index="36" data-chord-scope-id="inline-chord-36">Gm7</b>               <b data-chord-name="C7(13-)" data-chord-index="37" data-chord-scope-id="inline-chord-37">C7(13-)</b>
Resiste quem pode na força dos nossos pagodes
</div><div class="kvMV">    <b data-chord-name="Fm" data-chord-index="38" data-chord-scope-id="inline-chord-38">Fm</b>
E o samba se faz
</div><div class="kvMV">             <b data-chord-name="C/E" data-chord-index="39" data-chord-scope-id="inline-chord-39">C/E</b>
Prisioneiro pacato dos nossos tantãs
</div><div class="kvMV">   <b data-chord-name="Ebm6" data-chord-index="40" data-chord-scope-id="inline-chord-40">Ebm6</b>        <b data-chord-name="F7" data-chord-index="41" data-chord-scope-id="inline-chord-41">F7</b>
O banjo liberta
</div><div class="kvMV">            <b data-chord-name="Bbm" data-chord-index="42" data-chord-scope-id="inline-chord-42">Bbm</b>
Da garganta do povo as suas emoções
</div><div class="kvMV">  <b data-chord-name="Eb" data-chord-index="43" data-chord-scope-id="inline-chord-43">Eb</b>
Alimentando muito mais
</div><div class="kvMV">   <b data-chord-name="Ab" data-chord-index="44" data-chord-scope-id="inline-chord-44">Ab</b>
A cabeça de um compositor
</div><div class="kvMV">  <b data-chord-name="G#°" data-chord-index="45" data-chord-scope-id="inline-chord-45">G#°</b>
Eterno reduto de paz
</div><div class="kvMV"> <b data-chord-name="Gm7" data-chord-index="46" data-chord-scope-id="inline-chord-46">Gm7</b>                 <b data-chord-name="C7" data-chord-index="47" data-chord-scope-id="inline-chord-47">C7</b>       <b data-chord-name="F" data-chord-index="48" data-chord-scope-id="inline-chord-48">F</b>
Nascente das várias feições do amor

[Refrão]

</div><div class="kvMV">      <b data-chord-name="C/E" data-chord-index="49" data-chord-scope-id="inline-chord-49">C/E</b>  <b data-chord-name="A7" data-chord-index="50" data-chord-scope-id="inline-chord-50">A7</b>       <b data-chord-name="Dm" data-chord-index="51" data-chord-scope-id="inline-chord-51">Dm</b>     <b data-chord-name="D7" data-chord-index="52" data-chord-scope-id="inline-chord-52">D7</b>
Art popular do nosso chão
</div><div class="kvMV">  <b data-chord-name="Gm" data-chord-index="53" data-chord-scope-id="inline-chord-53">Gm</b>                     <b data-chord-name="C7" data-chord-index="54" data-chord-scope-id="inline-chord-54">C7</b>
É o povo quem produz o show
</div><div class="kvMV">           <b data-chord-name="F" data-chord-index="55" data-chord-scope-id="inline-chord-55">F</b>
E assina a direção
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function CoisaDePelePage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-aragao/coisa-de-pele/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-aragao"
        songSlug="coisa-de-pele"
      />
      <FloatingMenu />
    </>
  );
}
