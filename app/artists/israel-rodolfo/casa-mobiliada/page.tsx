import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/israel-rodolfo/casa-mobiliada

const cifra = `Israel Rodolfo - Casa Mobiliada

<div class="kvMV">​[Intro] <b data-chord-name="G" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="G">G</b>  <b data-chord-name="D" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="D">D</b>  <b data-chord-name="Am" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="Am">Am</b>  <b data-chord-name="C" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="C">C</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">      <b data-chord-name="G" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="G">G</b>                <b data-chord-name="D" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="D">D</b>
E|-----------------------------------| 
B|-----------------------------------| 
G|--2/4-2-2-0-0--------0h2-----------| 
D|--------------2h4-2-0--------------| 
A|-----------------------------------| 
E|-----------------------------------| 
</span>
<span class="tab">      <b data-chord-name="Am" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="Am">Am</b>                     <b data-chord-name="C" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="C">C</b>
E|-----------------------------------| 
B|--0-0h1p0-0-0----------------------| 
G|--2-2---------2-0h2-0----0--0------| 
D|----------------------0h2--0-0h2---| 
A|-----------------------------------| 
E|-----------------------------------| 
</span></div>
​[Primeira Parte]

</div><div class="kvMV">​  <b data-chord-name="G" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="G">G</b>                <b data-chord-name="D" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="D">D</b>
​Tropecei na sua beleza
</div><div class="kvMV">​    <b data-chord-name="Am" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="Am">Am</b>                 <b data-chord-name="C" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="C">C</b>
​Na piadinha tive a certeza
</div><div class="kvMV">​   <b data-chord-name="G" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="G">G</b>                   <b data-chord-name="D" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="D">D</b>
​E fui naquela sede ao pote
</div><div class="kvMV">​   <b data-chord-name="Am" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="Am">Am</b>                    <b data-chord-name="C" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="C">C</b>
​Eu investi pesado e dei sorte

​[Pré-Refrão]

</div><div class="kvMV">​        <b data-chord-name="G" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="G">G</b>
​Agora, para tudo pra me ouvir
​Tenho duas notícias
</div><div class="kvMV">​                 <b data-chord-name="Bm" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="Bm">Bm</b>
​Uma boa, outra ruim
​Qual você quer primeiro?
​A que a gente se casa no susto
</div><div class="kvMV">​                <b data-chord-name="C" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="C">C</b>
​E partiu no cruzeiro

​Ou sumir por um tempo
</div><div class="kvMV">​   <b data-chord-name="Am" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="Am">Am</b>
​E pegar uma praia
</div><div class="kvMV">​                    <b data-chord-name="D" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="D">D</b>
​De boa no mês de janeiro

​[Refrão]

</div><div class="kvMV">​              <b data-chord-name="C" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="C">C</b>
​Ou casa mobiliada
​A gente financia
</div><div class="kvMV">​                       <b data-chord-name="G" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="G">G</b>
​E paga em duzentas parcelas
</div><div class="kvMV">​                         <b data-chord-name="Em" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="Em">Em</b>
​Junta dinheiro, troca o carro
​Evita de jantar fora
</div><div class="kvMV">​                   <b data-chord-name="D" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="D">D</b>
​E cofrinho garante as férias
</div><div class="kvMV">​               <b data-chord-name="C" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="C">C</b>
​E daqui alguns anos
</div><div class="kvMV">​                                 <b data-chord-name="G" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="G">G</b>
​Se quiser ter filhos a gente conversa
</div><div class="kvMV">​              <b data-chord-name="Em" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Em">Em</b>
​Imagina na escola
​O menino chutando bola
</div><div class="kvMV">​                    <b data-chord-name="D" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="D">D</b>
​Ela brincando de boneca

</div><div class="kvMV"><div class="tabs"><span class="tab">                <b data-chord-name="C" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="C">C</b>                            <b data-chord-name="G" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="G">G</b>
E|---------------------------------------------| 
B|-3-3-3-3/8-8-7-7-5-5-3-3--8--7-7-5-5-3-------| 
G|---------------------------------------4-4/7-| 
D|-4-4-4-4/9-9-7-7-5-5-4-4--9--7-7-5-5-4-------| 
A|---------------------------------------------| 
E|---------------------------------------------| 
</span>
<span class="tab">               <b data-chord-name="Em" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="Em">Em</b>
E|---------------------------------------------| 
B|-0-0-0-0-0-5-3-3-----------------------------| 
G|-0-0-0-0-0-5-4-4-----------------------------| 
D|---------------------------------------------| 
A|---------------------------------------------| 
E|---------------------------------------------| 
</span>
<span class="tab">                 <b data-chord-name="D" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="D">D</b>
E|----------------------2h3p2------------------| 
B|-0-0-0-0-0-0-0-------------3-----------------| 
G|-0-0-0-0-0-0-0-2/4/2--------4-2----0---------| 
D|--------------------------------0h2----------| 
A|---------------------------------------------| 
E|--------------------------------------3------| 
</span></div>
​[Pré-Refrão]

</div><div class="kvMV">​        <b data-chord-name="G" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="G">G</b>
​Agora, para tudo pra me ouvir
​Tenho duas notícias
</div><div class="kvMV">​                 <b data-chord-name="Bm" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="Bm">Bm</b>
​Uma boa, outra ruim
​Qual você quer primeiro?
​A que a gente se casa no susto
</div><div class="kvMV">​                <b data-chord-name="C" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="C">C</b>
​E partiu no cruzeiro

​Ou sumir por um tempo
</div><div class="kvMV">​   <b data-chord-name="Am" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="Am">Am</b>
​E pegar uma praia
</div><div class="kvMV">​                    <b data-chord-name="D" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="D">D</b>
​De boa no mês de janeiro

​[Refrão]

</div><div class="kvMV">​              <b data-chord-name="C" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="C">C</b>
​Ou casa mobiliada
​A gente financia
</div><div class="kvMV">​                       <b data-chord-name="G" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="G">G</b>
​E paga em duzentas parcelas
</div><div class="kvMV">​                         <b data-chord-name="Em" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="Em">Em</b>
​Junta dinheiro, troca o carro
​Evita de jantar fora
</div><div class="kvMV">​                       <b data-chord-name="D" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="D">D</b>
​E cofrinho garante as férias
</div><div class="kvMV">​               <b data-chord-name="C" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="C">C</b>
​E daqui alguns anos
</div><div class="kvMV">​                                 <b data-chord-name="G" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="G">G</b>
​Se quiser ter filhos a gente conversa
</div><div class="kvMV">​              <b data-chord-name="Em" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="Em">Em</b>
​Imagina na escola
​O menino chutando bola
</div><div class="kvMV">​                    <b data-chord-name="D" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="D">D</b>
​Ela brincando de boneca

​[Final]

</div><div class="kvMV"><div class="tabs"><span class="tab">              <b data-chord-name="C" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="C">C</b>                   <b data-chord-name="Cm" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="Cm">Cm</b>      <b data-chord-name="G" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="G">G</b>
E|-----------------------------------------------| 
B|--3-3-3-3/8-8-7-7-5-5-3-0-0------1-0-----------| 
G|------------------------------------2-0--------| 
D|--4-4-4-4/9-9-7-7-5-5-4-0-0---0h2--------------| 
A|-----------------------------------------------| 
E|--------------------------------------3--------| 
</span>
</div></div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function CasaMobiliadaPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/israel-rodolfo/casa-mobiliada");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="israel-rodolfo" songSlug="casa-mobiliada" />
      <FloatingMenu />
    </>
  );
}
