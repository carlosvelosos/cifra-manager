import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/arlindo-cruz/ainda-e-tempo-pra-ser-feliz/

const cifra = `Arlindo Cruz - Ainda E Tempo Pra Ser Feliz

<div class="kvMV"><b data-chord-name="C" data-chord-index="0" data-chord-scope-id="inline-chord-0">C</b>                     <b data-chord-name="Cm" data-chord-index="1" data-chord-scope-id="inline-chord-1">Cm</b>          <b data-chord-name="Bm" data-chord-index="2" data-chord-scope-id="inline-chord-2">Bm</b>  <b data-chord-name="Bm7(5-)" data-chord-index="3" data-chord-scope-id="inline-chord-3">Bm7(5-)</b>   <b data-chord-name="E7" data-chord-index="4" data-chord-scope-id="inline-chord-4">E7</b>
  Me cansei de ficar mudo sem tentar        sem    falar
</div><div class="kvMV"><b data-chord-name="C" data-chord-index="5" data-chord-scope-id="inline-chord-5">C</b>                       <b data-chord-name="Cm" data-chord-index="6" data-chord-scope-id="inline-chord-6">Cm</b>          <b data-chord-name="Bm" data-chord-index="7" data-chord-scope-id="inline-chord-7">Bm</b>              <b data-chord-name="E7(9)" data-chord-index="8" data-chord-scope-id="inline-chord-8">E7(9)</b>
  Mas não posso deixar tudo como está, como está você?
</div><div class="kvMV">            <b data-chord-name="C" data-chord-index="9" data-chord-scope-id="inline-chord-9">C</b>                     <b data-chord-name="D/C" data-chord-index="10" data-chord-scope-id="inline-chord-10">D/C</b>
Tô vivendo por viver, tô cansada de chorar
</div><div class="kvMV">                 <b data-chord-name="Bm7(5-)" data-chord-index="11" data-chord-scope-id="inline-chord-11">Bm7(5-)</b>                <b data-chord-name="E7" data-chord-index="12" data-chord-scope-id="inline-chord-12">E7</b>
Não sei mais o que fazer, você tem que me ajudar
</div><div class="kvMV">               <b data-chord-name="Am" data-chord-index="13" data-chord-scope-id="inline-chord-13">Am</b>   <b data-chord-name="Bm" data-chord-index="14" data-chord-scope-id="inline-chord-14">Bm</b>             <b data-chord-name="Am7(5-)" data-chord-index="15" data-chord-scope-id="inline-chord-15">Am7(5-)</b>    <b data-chord-name="D7" data-chord-index="16" data-chord-scope-id="inline-chord-16">D7</b>      <b data-chord-name="G7(9)" data-chord-index="17" data-chord-scope-id="inline-chord-17">G7(9)</b>
Tá difícil esquecer,   impossível não lembrar    você
</div><div class="kvMV">     <b data-chord-name="Dm" data-chord-index="18" data-chord-scope-id="inline-chord-18">Dm</b>        <b data-chord-name="G7" data-chord-index="19" data-chord-scope-id="inline-chord-19">G7</b>
E você como está?

</div><div class="kvMV">              <b data-chord-name="C" data-chord-index="20" data-chord-scope-id="inline-chord-20">C</b>                        <b data-chord-name="D/C" data-chord-index="21" data-chord-scope-id="inline-chord-21">D/C</b>
Com o fim do nosso amor, eu também tô por aí
</div><div class="kvMV">               <b data-chord-name="Bm7(5-)" data-chord-index="22" data-chord-scope-id="inline-chord-22">Bm7(5-)</b>                   <b data-chord-name="E7" data-chord-index="23" data-chord-scope-id="inline-chord-23">E7</b>
Eu não sei pra onde vou, quantas noites sem dormir
</div><div class="kvMV">        <b data-chord-name="Am" data-chord-index="24" data-chord-scope-id="inline-chord-24">Am</b>       <b data-chord-name="Bm" data-chord-index="25" data-chord-scope-id="inline-chord-25">Bm</b>         <b data-chord-name="C" data-chord-index="26" data-chord-scope-id="inline-chord-26">C</b>        <b data-chord-name="D7" data-chord-index="27" data-chord-scope-id="inline-chord-27">D7</b>        <b data-chord-name="G" data-chord-index="28" data-chord-scope-id="inline-chord-28">G</b>  <b data-chord-name="G7" data-chord-index="29" data-chord-scope-id="inline-chord-29">G7</b>
Alivia minha dor,   e faça por favor    sorrir

</div><div class="kvMV">              <b data-chord-name="C" data-chord-index="30" data-chord-scope-id="inline-chord-30">C</b>              <b data-chord-name="D/C" data-chord-index="31" data-chord-scope-id="inline-chord-31">D/C</b>         <b data-chord-name="G" data-chord-index="32" data-chord-scope-id="inline-chord-32">G</b>    <b data-chord-name="G7" data-chord-index="33" data-chord-scope-id="inline-chord-33">G7</b>
Vem pros meus   braços meu amor, meu acalanto
</div><div class="kvMV">            <b data-chord-name="C" data-chord-index="34" data-chord-scope-id="inline-chord-34">C</b>             <b data-chord-name="D/C" data-chord-index="35" data-chord-scope-id="inline-chord-35">D/C</b>           <b data-chord-name="Bm7(5-)" data-chord-index="36" data-chord-scope-id="inline-chord-36">Bm7(5-)</b> <b data-chord-name="G7(9)" data-chord-index="37" data-chord-scope-id="inline-chord-37">G7(9)</b>
Leva esse pranto pra bem longe de nós dois
</div><div class="kvMV">           <b data-chord-name="C" data-chord-index="38" data-chord-scope-id="inline-chord-38">C</b>          <b data-chord-name="D/C" data-chord-index="39" data-chord-scope-id="inline-chord-39">D/C</b>          <b data-chord-name="Bm7(5-)" data-chord-index="40" data-chord-scope-id="inline-chord-40">Bm7(5-)</b>     <b data-chord-name="E7" data-chord-index="41" data-chord-scope-id="inline-chord-41">E7</b>
Não deixe nada pra depois, é a saudade que me diz
</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="42" data-chord-scope-id="inline-chord-42">Am</b>          <b data-chord-name="D7" data-chord-index="43" data-chord-scope-id="inline-chord-43">D7</b>       <b data-chord-name="G" data-chord-index="44" data-chord-scope-id="inline-chord-44">G</b>  <b data-chord-name="G7" data-chord-index="45" data-chord-scope-id="inline-chord-45">G7</b>
Que ainda é tempo pra viver feliz

</div><div class="kvMV">              <b data-chord-name="C" data-chord-index="46" data-chord-scope-id="inline-chord-46">C</b>              <b data-chord-name="D/C" data-chord-index="47" data-chord-scope-id="inline-chord-47">D/C</b>         <b data-chord-name="G" data-chord-index="48" data-chord-scope-id="inline-chord-48">G</b>    <b data-chord-name="G7" data-chord-index="49" data-chord-scope-id="inline-chord-49">G7</b>
Vem pros meus   braços meu amor, meu acalanto
</div><div class="kvMV">            <b data-chord-name="C" data-chord-index="50" data-chord-scope-id="inline-chord-50">C</b>             <b data-chord-name="D/C" data-chord-index="51" data-chord-scope-id="inline-chord-51">D/C</b>           <b data-chord-name="Bm7(5-)" data-chord-index="52" data-chord-scope-id="inline-chord-52">Bm7(5-)</b> <b data-chord-name="G7(9)" data-chord-index="53" data-chord-scope-id="inline-chord-53">G7(9)</b>
Leva esse pranto pra bem longe de nós dois
</div><div class="kvMV">           <b data-chord-name="C" data-chord-index="54" data-chord-scope-id="inline-chord-54">C</b>          <b data-chord-name="D/C" data-chord-index="55" data-chord-scope-id="inline-chord-55">D/C</b>          <b data-chord-name="Bm7(5-)" data-chord-index="56" data-chord-scope-id="inline-chord-56">Bm7(5-)</b>     <b data-chord-name="E7" data-chord-index="57" data-chord-scope-id="inline-chord-57">E7</b>
Não deixe nada pra depois, é a saudade que me diz
</div><div class="kvMV">             <b data-chord-name="Am" data-chord-index="58" data-chord-scope-id="inline-chord-58">Am</b>          <b data-chord-name="D7" data-chord-index="59" data-chord-scope-id="inline-chord-59">D7</b>       <b data-chord-name="G" data-chord-index="60" data-chord-scope-id="inline-chord-60">G</b>  <b data-chord-name="G7" data-chord-index="61" data-chord-scope-id="inline-chord-61">G7</b>
Que ainda é tempo pra viver feliz


</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function AindaETempoPraSerFelizPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/arlindo-cruz/ainda-e-tempo-pra-ser-feliz/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="arlindo-cruz" songSlug="ainda-e-tempo-pra-ser-feliz" />
      <FloatingMenu />
    </>
  );
}
