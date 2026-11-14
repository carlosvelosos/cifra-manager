import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/arranhao/

const cifra = `Henrique E Juliano - Arranhao

<div class="kvMV">[Intro] <b data-chord-name="D#m" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="D#m">D#m</b>

[Primeira Parte]

</div><div class="kvMV">   <b data-chord-name="D#m" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="D#m">D#m</b>
Parece que cê sente cheiro de bebida de longe
</div><div class="kvMV"><b data-chord-name="B" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="B">B</b>
  Sabe que eu tô fraco
</div><div class="kvMV">                  <b data-chord-name="C#" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="C#">C#</b>
Aí que entra seu nome na tela do celular
</div><div class="kvMV">          <b data-chord-name="A#7" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="A#7">A#7</b>
Me perguntando: aonde você tá?

[Pré-Refrão]

</div><div class="kvMV">                          <b data-chord-name="B" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="B">B</b>
Sabe onde minha saudade aperta
</div><div class="kvMV">                                           <b data-chord-name="C#" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="C#">C#</b>
Quando seu dedo aperta na palavra que me acerta

E deixa minha raiva cega
</div><div class="kvMV">                <b data-chord-name="D#m" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="D#m">D#m</b>          <b data-chord-name="C#/E#" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="C#/E#">C#/E#</b>  <b data-chord-name="F#" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="F#">F#</b>
Cê sabe que eu sou incapaz e a     falta que faz

[Refrão]

</div><div class="kvMV">                 <b data-chord-name="B9" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="B9">B9</b>
Aí que mora o perigo

Aí que eu caio lindo
</div><div class="kvMV">                         <b data-chord-name="C#9" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="C#9">C#9</b>
Aí que eu sei das consequências

Mesmo assim vou indo
</div><div class="kvMV">              <b data-chord-name="A#m" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="A#m">A#m</b>
É que vale a pena

</div><div class="kvMV">Vale a cama, vale o risco
</div><div class="kvMV">                 <b data-chord-name="D#m" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="D#m">D#m</b>
O que é um arranhão pra quem já tá fudido?

</div><div class="kvMV">                 <b data-chord-name="B9" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="B9">B9</b>
Aí que mora o perigo

Aí que eu caio lindo
</div><div class="kvMV">                         <b data-chord-name="C#9" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="C#9">C#9</b>
Aí que eu sei das consequências

Mesmo assim vou indo
</div><div class="kvMV">              <b data-chord-name="A#m" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="A#m">A#m</b>
É que vale a pena

Vale a cama, vale o risco
</div><div class="kvMV">                 <b data-chord-name="D#m" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="D#m">D#m</b>
O que é um arranhão pra quem já tá fudido?

</div><div class="kvMV">     <b data-chord-name="B9" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="B9">B9</b>  <b data-chord-name="C#9" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="C#9">C#9</b>  <b data-chord-name="A#m" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="A#m">A#m</b>  <b data-chord-name="D#m" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="D#m">D#m</b>
Ohh, ohh ohh

[Pré-Refrão]

</div><div class="kvMV">                          <b data-chord-name="B9" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="B9">B9</b>
Sabe onde minha saudade aperta
</div><div class="kvMV">                                           <b data-chord-name="C#9" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="C#9">C#9</b>
Quando seu dedo aperta na palavra que me acerta

E deixa minha raiva cega
</div><div class="kvMV">                <b data-chord-name="D#m" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="D#m">D#m</b>          <b data-chord-name="C#/E#" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="C#/E#">C#/E#</b>  <b data-chord-name="F#" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="F#">F#</b>
Cê sabe que eu sou incapaz e a     falta que faz

[Refrão Final]

</div><div class="kvMV">                 <b data-chord-name="B9" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="B9">B9</b>
Aí que mora o perigo

Aí que eu caio lindo
</div><div class="kvMV">                         <b data-chord-name="C#9" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="C#9">C#9</b>
Aí que eu sei das consequências

Mesmo assim vou indo
</div><div class="kvMV">              <b data-chord-name="A#m" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="A#m">A#m</b>
É que vale a pena

Vale a cama, vale o risco
</div><div class="kvMV">                 <b data-chord-name="D#m" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="D#m">D#m</b>
O que é um arranhão pra quem já tá fudido?

</div><div class="kvMV">                 <b data-chord-name="B9" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="B9">B9</b>
Aí que mora o perigo

Aí que eu caio lindo
</div><div class="kvMV">                         <b data-chord-name="C#9" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="C#9">C#9</b>
Aí que eu sei das consequências

Mesmo assim vou indo
</div><div class="kvMV">              <b data-chord-name="A#m" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="A#m">A#m</b>
É que vale a pena

Vale a cama, vale o risco
</div><div class="kvMV">                 <b data-chord-name="D#m" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="D#m">D#m</b>
O que é um arranhão pra quem já tá fudido?

</div><div class="kvMV">     <b data-chord-name="B9" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="B9">B9</b>  <b data-chord-name="C#9" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="C#9">C#9</b>
Ohh, ohh ohh
</div><div class="kvMV">              <b data-chord-name="A#m" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="A#m">A#m</b>
É que vale a pena

Vale a cama, vale o risco
</div><div class="kvMV">                 <b data-chord-name="D#m" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="D#m">D#m</b>
O que é um arranhão pra quem já tá fudido?
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function ArranhaoPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/arranhao/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="arranhao" />
      <FloatingMenu />
    </>
  );
}
