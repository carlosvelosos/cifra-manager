import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/ultima-saudade/

const cifra = `Henrique E Juliano - Ultima Saudade

<div class="kvMV">[Intro] <b data-chord-name="B" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="B">B</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Intro]
E|----------------------------------------------------| 
B|----------------------------------------------------| 
G|-4/6--6-6--6h8--8-8--8~-----------------------------| 
D|-------------------------3/4--4-4--4h6--6-6--6p4----| 
A|----------------------------------------------------| 
E|----------------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV">                             <b data-chord-name="B9" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="B9">B9</b>
Eu admiro cê mandar essa mensagem
</div><div class="kvMV">                                       <b data-chord-name="F#" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="F#">F#</b>
Tem que ter cara pra falar o que cê falou
</div><div class="kvMV">             <b data-chord-name="F#4" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="F#4">F#4</b>                       <b data-chord-name="F#7M(9)" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="F#7M(9)">F#7M(9)</b>
Tem que ter peito pra achar que tem direito

De começar uma conversa me chamando
</div><div class="kvMV">     <b data-chord-name="B9" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="B9">B9</b>
De amor

[Segunda Parte]

</div><div class="kvMV">                                   <b data-chord-name="B9" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="B9">B9</b>
Cê tá achando que minha vida é um filme?
</div><div class="kvMV">                                    <b data-chord-name="F#" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="F#">F#</b>
Que pausa e depois volta de onde parou?
</div><div class="kvMV">           <b data-chord-name="F#4" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="F#4">F#4</b>                 <b data-chord-name="F#7M(9)" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="F#7M(9)">F#7M(9)</b>
O relógio roda igual pra todo mundo
</div><div class="kvMV">                                <b data-chord-name="B9" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="B9">B9</b>
E, numa dessas rodadas, você rodou
</div><div class="kvMV">              <b data-chord-name="Bm" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="Bm">Bm</b>
E cê nem reparou

[Refrão]

</div><div class="kvMV">                                     <b data-chord-name="B9" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="B9">B9</b>
Que se eu ligar pra minha última saudade

</div><div class="kvMV">Seu telefone não toca
</div><div class="kvMV">                          <b data-chord-name="F#" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="F#">F#</b>
Já tem uns três, quatro amores na frente

Com prioridade de volta
</div><div class="kvMV">                        <b data-chord-name="B9" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="B9">B9</b>
Se eu falar de ex pela rua

Sua orelha nem coça
</div><div class="kvMV">                      <b data-chord-name="F#" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="F#">F#</b>
Tem amor na vida que marca, tem amor

Que passa

E cê passou faz horas
</div><div class="kvMV">                       <b data-chord-name="G#m7" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="G#m7">G#m7</b>
Desculpa minha sinceridade
</div><div class="kvMV">                         <b data-chord-name="B9" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="B9">B9</b>
Mas, respondendo sua mensagem
</div><div class="kvMV">                       <b data-chord-name="F#" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="F#">F#</b>
Não, hoje a gente não volta

</div><div class="kvMV">( <b data-chord-name="B9" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="B9">B9</b>  <b data-chord-name="D#m7" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="D#m7">D#m7</b>  <b data-chord-name="C#" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="C#">C#</b> )

[Segunda Parte]

</div><div class="kvMV">                                   <b data-chord-name="B9" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="B9">B9</b>
Cê tá achando que minha vida é um filme?
</div><div class="kvMV">                                    <b data-chord-name="F#" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="F#">F#</b>
Que pausa e depois volta de onde parou?
</div><div class="kvMV">           <b data-chord-name="F#4" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="F#4">F#4</b>                 <b data-chord-name="F#" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="F#">F#</b>
O relógio roda igual pra todo mundo
</div><div class="kvMV">                                <b data-chord-name="B9" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="B9">B9</b>
E, numa dessas rodadas, você rodou
</div><div class="kvMV">              <b data-chord-name="Bm" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Bm">Bm</b>
E cê nem reparou

[Refrão]

</div><div class="kvMV">                                     <b data-chord-name="B9" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="B9">B9</b>
Que se eu ligar pra minha última saudade

Seu telefone não toca
</div><div class="kvMV">                          <b data-chord-name="F#" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="F#">F#</b>
Já tem uns três, quatro amores na frente

Com prioridade de volta
</div><div class="kvMV">                        <b data-chord-name="B9" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="B9">B9</b>
Se eu falar de ex pela rua

Sua orelha nem coça
</div><div class="kvMV">                      <b data-chord-name="F#" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="F#">F#</b>
Tem amor na vida que marca, tem amor

Que passa

E cê passou faz horas
</div><div class="kvMV">                       <b data-chord-name="G#m7" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="G#m7">G#m7</b>
Desculpa minha sinceridade
</div><div class="kvMV">                         <b data-chord-name="B9" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="B9">B9</b>
Mas, respondendo sua mensagem
</div><div class="kvMV">                       <b data-chord-name="F#" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="F#">F#</b>
Não, hoje a gente não volta
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function UltimaSaudadePage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/ultima-saudade/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="ultima-saudade" />
      <FloatingMenu />
    </>
  );
}
