import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/arlindo-cruz/nos-bracos-da-batucada/

const cifra = `Arlindo Cruz - Nos Bracos Da Batucada

<div class="kvMV">[Intro] <b data-chord-name="C6(9)" data-chord-index="0" data-chord-scope-id="inline-chord-0">C6(9)</b>  <b data-chord-name="D/C" data-chord-index="1" data-chord-scope-id="inline-chord-1">D/C</b>

(Solo cavaco)
</div><div class="kvMV"><div class="tabs"><span class="tab">E|--2--5-5-5---2----2--7-7-7---4-0----| 
B|------------------------------------| 
G|---------------0-----------------2--| 
D|------------------------------------| 
</span></div>
</div><div class="kvMV"><b data-chord-name="Bm7(5-)" data-chord-index="2" data-chord-scope-id="inline-chord-2">Bm7(5-)</b> <b data-chord-name="E7(5+)" data-chord-index="3" data-chord-scope-id="inline-chord-3">E7(5+)</b>         <b data-chord-name="Am7(11)" data-chord-index="4" data-chord-scope-id="inline-chord-4">Am7(11)</b>
Noites a fio sem te vê
</div><div class="kvMV">             <b data-chord-name="Em7" data-chord-index="5" data-chord-scope-id="inline-chord-5">Em7</b>  <b data-chord-name="A7" data-chord-index="6" data-chord-scope-id="inline-chord-6">A7</b>
Meu desafio foi viver
</div><div class="kvMV">     <b data-chord-name="Dm7(9)" data-chord-index="7" data-chord-scope-id="inline-chord-7">Dm7(9)</b>   <b data-chord-name="Dm/C" data-chord-index="8" data-chord-scope-id="inline-chord-8">Dm/C</b>
Saudade
</div><div class="kvMV"><b data-chord-name="Bm7(5-)" data-chord-index="9" data-chord-scope-id="inline-chord-9">Bm7(5-)</b> <b data-chord-name="E7(13-)" data-chord-index="10" data-chord-scope-id="inline-chord-10">E7(13-)</b>           <b data-chord-name="Am7" data-chord-index="11" data-chord-scope-id="inline-chord-11">Am7</b> <b data-chord-name="Am7(11)" data-chord-index="12" data-chord-scope-id="inline-chord-12">Am7(11)</b>
Agora chega de sofrer
</div><div class="kvMV">                <b data-chord-name="Em7(5-)" data-chord-index="13" data-chord-scope-id="inline-chord-13">Em7(5-)</b>  <b data-chord-name="A7" data-chord-index="14" data-chord-scope-id="inline-chord-14">A7</b>
Eu nada fiz pra merecer
</div><div class="kvMV">        <b data-chord-name="Dm7(9)" data-chord-index="15" data-chord-scope-id="inline-chord-15">Dm7(9)</b>        <b data-chord-name="Em7" data-chord-index="16" data-chord-scope-id="inline-chord-16">Em7</b>
Maldade

</div><div class="kvMV"><b data-chord-name="F7M" data-chord-index="17" data-chord-scope-id="inline-chord-17">F7M</b>                 <b data-chord-name="C9/E" data-chord-index="18" data-chord-scope-id="inline-chord-18">C9/E</b>    <b data-chord-name="Dm7" data-chord-index="19" data-chord-scope-id="inline-chord-19">Dm7</b>
    Foi quando um amigo lembrou
</div><div class="kvMV">                   <b data-chord-name="Gm7" data-chord-index="20" data-chord-scope-id="inline-chord-20">Gm7</b>  <b data-chord-name="C7(9)" data-chord-index="21" data-chord-scope-id="inline-chord-21">C7(9)</b>      <b data-chord-name="F7M" data-chord-index="22" data-chord-scope-id="inline-chord-22">F7M</b>
Que o samba não pode parar, não
</div><div class="kvMV">               <b data-chord-name="E7(13-)" data-chord-index="23" data-chord-scope-id="inline-chord-23">E7(13-)</b>               <b data-chord-name="Am7(9)" data-chord-index="24" data-chord-scope-id="inline-chord-24">Am7(9)</b>
Não é como um caso de amor que acaba
</div><div class="kvMV"><b data-chord-name="F7M" data-chord-index="25" data-chord-scope-id="inline-chord-25">F7M</b>                   <b data-chord-name="Em7" data-chord-index="26" data-chord-scope-id="inline-chord-26">Em7</b>    <b data-chord-name="Dm7" data-chord-index="27" data-chord-scope-id="inline-chord-27">Dm7</b>
    Se eu perco no jogo do amor
</div><div class="kvMV">           <b data-chord-name="Gm7" data-chord-index="28" data-chord-scope-id="inline-chord-28">Gm7</b>      <b data-chord-name="C7" data-chord-index="29" data-chord-scope-id="inline-chord-29">C7</b>     <b data-chord-name="F7M" data-chord-index="30" data-chord-scope-id="inline-chord-30">F7M</b>
O samba é meu protetor sim
</div><div class="kvMV">                <b data-chord-name="Em7" data-chord-index="31" data-chord-scope-id="inline-chord-31">Em7</b>           <b data-chord-name="Am7(9)" data-chord-index="32" data-chord-scope-id="inline-chord-32">Am7(9)</b>  <b data-chord-name="Dm7" data-chord-index="33" data-chord-scope-id="inline-chord-33">Dm7</b>  <b data-chord-name="G7" data-chord-index="34" data-chord-scope-id="inline-chord-34">G7</b>
Me tira do trauma da dor, da mágoa

[Refrão]

</div><div class="kvMV"><b data-chord-name="C6(9)" data-chord-index="35" data-chord-scope-id="inline-chord-35">C6(9)</b>
Cansei de esperar por você
</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="36" data-chord-scope-id="inline-chord-36">Am7</b>
Achei o prazer de sonhar
</div><div class="kvMV"><b data-chord-name="Dm7" data-chord-index="37" data-chord-scope-id="inline-chord-37">Dm7</b>                    <b data-chord-name="Dm/C" data-chord-index="38" data-chord-scope-id="inline-chord-38">Dm/C</b>
Não tenho mais tempo a perder
</div><div class="kvMV"><b data-chord-name="F/G" data-chord-index="39" data-chord-scope-id="inline-chord-39">F/G</b>                   <b data-chord-name="G7" data-chord-index="40" data-chord-scope-id="inline-chord-40">G7</b>
Não tenho mais medo de nada
</div><div class="kvMV"><b data-chord-name="Gm7" data-chord-index="41" data-chord-scope-id="inline-chord-41">Gm7</b>                 <b data-chord-name="C7" data-chord-index="42" data-chord-scope-id="inline-chord-42">C7</b>
Que bom ver o dia nascer
</div><div class="kvMV"><b data-chord-name="F#m7(5-)" data-chord-index="43" data-chord-scope-id="inline-chord-43">F#m7(5-)</b>                  <b data-chord-name="Fm6" data-chord-index="44" data-chord-scope-id="inline-chord-44">Fm6</b>
Que bom ver o sol despertar
</div><div class="kvMV"><b data-chord-name="C/E" data-chord-index="45" data-chord-scope-id="inline-chord-45">C/E</b>  <b data-chord-name="Ebº" data-chord-index="46" data-chord-scope-id="inline-chord-46">Ebº</b>          <b data-chord-name="Dm7" data-chord-index="47" data-chord-scope-id="inline-chord-47">Dm7</b>  <b data-chord-name="G7" data-chord-index="48" data-chord-scope-id="inline-chord-48">G7</b>  <b data-chord-name="C6(9)" data-chord-index="49" data-chord-scope-id="inline-chord-49">C6(9)</b>  <b data-chord-name="Dm7" data-chord-index="50" data-chord-scope-id="inline-chord-50">Dm7</b> <b data-chord-name="G7" data-chord-index="51" data-chord-scope-id="inline-chord-51">G7</b>
Nos braços da batucada
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function NosBracosDaBatucadaPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/arlindo-cruz/nos-bracos-da-batucada/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="arlindo-cruz"
        songSlug="nos-bracos-da-batucada"
      />
      <FloatingMenu />
    </>
  );
}
