import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/briga-feia/

const cifra = `Henrique E Juliano - Briga Feia

<div class="kvMV"><b data-chord-name="G#m" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="G#m">G#m</b>
   Era só você ter
</div><div class="kvMV">           <b data-chord-name="B" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="B">B</b>
Pedido desculpas
</div><div class="kvMV"><b data-chord-name="F#" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="F#">F#</b>
  E você já saiu pra rua
</div><div class="kvMV">      <b data-chord-name="C#" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="C#">C#</b>
E beijou uma ou duas bocas
</div><div class="kvMV"><b data-chord-name="G#m" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="G#m">G#m</b>
   Que pode tá fazendo o mesmo
</div><div class="kvMV">     <b data-chord-name="B" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="B">B</b>
Com raiva de alguém do mesmo jeito
</div><div class="kvMV">  <b data-chord-name="F#" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="F#">F#</b>
Que tá procurando se acalmar
</div><div class="kvMV">       <b data-chord-name="C#" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="C#">C#</b>
Em um beijo alheio

[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="C#m" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="C#m">C#m</b>
   Hoje eu acordei com
</div><div class="kvMV">               <b data-chord-name="E" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="E">E</b>
A cabeça no lugar, ah
</div><div class="kvMV"><b data-chord-name="B" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="B">B</b>
   Mas é que eu descobri
</div><div class="kvMV">               <b data-chord-name="F#" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="F#">F#</b>
Que você tava lá

Me obrigando a
</div><div class="kvMV">      <b data-chord-name="C#m" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="C#m">C#m</b>       <b data-chord-name="E" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="E">E</b>
Terminar, ah ah

[Refrão]

</div><div class="kvMV"><b data-chord-name="B" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="B">B</b>
   A briga foi feia

Teve dedo na cara
</div><div class="kvMV"><b data-chord-name="F#" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="F#">F#</b>
  Teve voz alterada

Teve tudo que tem
</div><div class="kvMV">              <b data-chord-name="C#m" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="C#m">C#m</b>
Em uma discussão
</div><div class="kvMV">        <b data-chord-name="E" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="E">E</b>
Mas eu não, eu não
</div><div class="kvMV">                  <b data-chord-name="B" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="B">B</b>
Tava terminando, não
</div><div class="kvMV">                        <b data-chord-name="F#" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="F#">F#</b>
Você confundiu seu coração

</div><div class="kvMV"><b data-chord-name="B" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="B">B</b>
   A briga foi feia

Teve dedo na cara
</div><div class="kvMV"><b data-chord-name="F#" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="F#">F#</b>
  Teve voz alterada

Teve tudo que tem
</div><div class="kvMV">              <b data-chord-name="C#m" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="C#m">C#m</b>
Em uma discussão
</div><div class="kvMV">        <b data-chord-name="E" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="E">E</b>
Mas eu não, eu não
</div><div class="kvMV">                  <b data-chord-name="B" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="B">B</b>
Tava terminando, não
</div><div class="kvMV">                        <b data-chord-name="F#" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="F#">F#</b>
Você confundiu seu coração

Eu não tava terminando
</div><div class="kvMV"><b data-chord-name="C#m" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="C#m">C#m</b>
Não

</div><div class="kvMV">(<b data-chord-name="E" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="E">E</b>  <b data-chord-name="B" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="B">B</b>  <b data-chord-name="F#" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="F#">F#</b> )

[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="Cm" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="Cm">Cm</b>
   Hoje eu acordei com
</div><div class="kvMV">               <b data-chord-name="E" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="E">E</b>
A cabeça no lugar, ah
</div><div class="kvMV"><b data-chord-name="B" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="B">B</b>
   Mas é que eu descobri
</div><div class="kvMV">               <b data-chord-name="F#" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="F#">F#</b>
Que você tava lá

Me obrigando a
</div><div class="kvMV">      <b data-chord-name="C#m" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="C#m">C#m</b>       <b data-chord-name="E" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="E">E</b>
Terminar, ah ah

[Refrão]

</div><div class="kvMV"><b data-chord-name="B" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="B">B</b>
   A briga foi feia

Teve dedo na cara
</div><div class="kvMV"><b data-chord-name="F#" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="F#">F#</b>
  Teve voz alterada

Teve tudo que tem
</div><div class="kvMV">              <b data-chord-name="C#m" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="C#m">C#m</b>
Em uma discussão
</div><div class="kvMV">        <b data-chord-name="E" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="E">E</b>
Mas eu não, eu não
</div><div class="kvMV">                  <b data-chord-name="B" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="B">B</b>
Tava terminando, não
</div><div class="kvMV">                        <b data-chord-name="F#" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="F#">F#</b>
Você confundiu seu coração

</div><div class="kvMV"><b data-chord-name="B" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="B">B</b>
   A briga foi feia

Teve dedo na cara
</div><div class="kvMV"><b data-chord-name="F#" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="F#">F#</b>
  Teve voz alterada

Teve tudo que tem
</div><div class="kvMV">              <b data-chord-name="C#m" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="C#m">C#m</b>
Em uma discussão
</div><div class="kvMV">        <b data-chord-name="E" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="E">E</b>
Mas eu não, eu não
</div><div class="kvMV">                  <b data-chord-name="B" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="B">B</b>
Tava terminando, não
</div><div class="kvMV">                        <b data-chord-name="F#" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="F#">F#</b>
Você confundiu seu coração

Eu não tava terminando
</div><div class="kvMV"><b data-chord-name="C#m" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="C#m">C#m</b>   <b data-chord-name="E" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="E">E</b>
Não
</div><div class="kvMV">             <b data-chord-name="B" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="B">B</b>
A briga foi feia
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function BrigaFeiaPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/briga-feia/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="briga-feia" />
      <FloatingMenu />
    </>
  );
}
