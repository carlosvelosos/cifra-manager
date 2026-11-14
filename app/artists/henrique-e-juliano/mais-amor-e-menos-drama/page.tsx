import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/mais-amor-e-menos-drama/

const cifra = `Henrique E Juliano - Mais Amor E Menos Drama

<div class="kvMV">[Intro] <b data-chord-name="G5" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="G5">G5</b>  <b data-chord-name="D9" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="D9">D9</b>

[Solo Intro]

Parte 1
</div><div class="kvMV"><div class="tabs"><span class="tab">E|-----------6------------------6---------------------| 
B|-------7-----9-7----------7-----9-7-----------------| 
G|-8-6-8---8-------8--8-6-8---8-------8---------------| 
D|----------------------------------------------------| 
A|----------------------------------------------------| 
E|----------------------------------------------------| 
</span></div>
Parte 2
</div><div class="kvMV"><div class="tabs"><span class="tab">E|---------------------------------6------------------| 
B|-------7----------7----------7-----9-7--------------| 
G|-8-6-8---8--6-8-6---8--8-6-8---8-------8------------| 
D|----------------------------------------------------| 
A|----------------------------------------------------| 
E|----------------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="G5" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="G5">G5</b>
   Faz tão pouco tempo

Que provei teu beijo

Gostei, mas eu não nego

Que eu tô com medo
</div><div class="kvMV"> <b data-chord-name="D9" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="D9">D9</b>
Vai que acontece como da última vez

Me entrego, te amo, cê foge, sobrei

</div><div class="kvMV"> <b data-chord-name="G5" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="G5">G5</b>
Quando eu tento ir devagar

Daí cê vem pra cima

Basta uma mensagem

E olha você virando a esquina
</div><div class="kvMV">    <b data-chord-name="D9" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="D9">D9</b>
Na minha intimidade, você foi entrando

Meus pais já te aprovaram
</div><div class="kvMV">                   <b data-chord-name="A9" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="A9">A9</b>
E a gente tá só ficando

[Pré-refrão]

</div><div class="kvMV">    <b data-chord-name="G" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="G">G</b>
Mas antes de te entregar meu coração
</div><div class="kvMV">     <b data-chord-name="A9" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="A9">A9</b>
Eu preciso saber da sua intenção
</div><div class="kvMV">      <b data-chord-name="Bm" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="Bm">Bm</b>
Se é só fogo de palha

Qualquer boca apaga

</div><div class="kvMV">Se for por aí, a gente para

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="G">G</b>
Antes de te entregar meu coração
</div><div class="kvMV">     <b data-chord-name="A9" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="A9">A9</b>
Eu preciso saber da sua intenção
</div><div class="kvMV">      <b data-chord-name="Bm" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="Bm">Bm</b>
Se é só fogo de palha

Qualquer boca apaga

Se for por aí, a gente para

[Refrão]

</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="G">G</b>
Para na minha cama até dizer que me ama
</div><div class="kvMV"> <b data-chord-name="A9" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="A9">A9</b>
Mais amor e menos drama

</div><div class="kvMV"> <b data-chord-name="Bm" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="Bm">Bm</b>
Para na minha cama até dizer que me ama
</div><div class="kvMV">                        <b data-chord-name="G" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="G">G</b>  <b data-chord-name="A9" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="A9">A9</b>  <b data-chord-name="Bm" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="Bm">Bm</b>
Mais amor e menos drama

[Primeira Parte]

</div><div class="kvMV">   <b data-chord-name="G" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="G">G</b>
E quando eu tento ir devagar

Daí cê vem pra cima

Basta uma mensagem

E olha você virando a esquina
</div><div class="kvMV">    <b data-chord-name="D9" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="D9">D9</b>
Na minha intimidade, você foi entrando

Meus pais já te aprovaram
</div><div class="kvMV">                   <b data-chord-name="A9" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="A9">A9</b>
E a gente tá só ficando

[Pré-refrão]

</div><div class="kvMV">    <b data-chord-name="G" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="G">G</b>
Mas antes de te entregar meu coração
</div><div class="kvMV">     <b data-chord-name="A9" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="A9">A9</b>
Eu preciso saber da sua intenção
</div><div class="kvMV">      <b data-chord-name="Bm" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="Bm">Bm</b>
Se é só fogo de palha

Qualquer boca apaga

Se for por aí, a gente para

</div><div class="kvMV"><b data-chord-name="G" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="G">G</b>
Antes de te entregar meu coração
</div><div class="kvMV">     <b data-chord-name="A9" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="A9">A9</b>
Eu preciso saber da sua intenção
</div><div class="kvMV">      <b data-chord-name="Bm" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Bm">Bm</b>
Se é só fogo de palha

Qualquer boca apaga

Se for por aí, a gente para

[Refrão]

</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="G">G</b>
Para na minha cama até dizer que me ama
</div><div class="kvMV"> <b data-chord-name="A9" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="A9">A9</b>
Mais amor e menos drama
</div><div class="kvMV"> <b data-chord-name="Bm" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="Bm">Bm</b>
Para na minha cama até dizer que me ama
</div><div class="kvMV">                      <b data-chord-name="G" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="G">G</b>  <b data-chord-name="A9" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="A9">A9</b>
Mais amor e menos drama

[Pré-refrão Final]

</div><div class="kvMV">    <b data-chord-name="G" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="G">G</b>
Mas antes de te entregar meu coração
</div><div class="kvMV">     <b data-chord-name="A9" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="A9">A9</b>
Eu preciso saber da sua intenção
</div><div class="kvMV">      <b data-chord-name="Bm" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="Bm">Bm</b>
Se é só fogo de palha

Qualquer boca apaga

Se for por aí, a gente para

[Refrão]

</div><div class="kvMV"> <b data-chord-name="G" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="G">G</b>
Para na minha cama até dizer que me ama
</div><div class="kvMV"> <b data-chord-name="A9" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="A9">A9</b>
Mais amor e menos drama
</div><div class="kvMV"> <b data-chord-name="Bm" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="Bm">Bm</b>
Para na minha cama até dizer que me ama
</div><div class="kvMV">                        <b data-chord-name="G" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="G">G</b>  <b data-chord-name="A9" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="A9">A9</b>
Mais amor e menos drama
</div><div class="kvMV">                    <b data-chord-name="Bm" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="Bm">Bm</b>
Mais amor e menos drama
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function MaisAmorEMenosDramaPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/mais-amor-e-menos-drama/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="mais-amor-e-menos-drama" />
      <FloatingMenu />
    </>
  );
}
