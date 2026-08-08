import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/leo-santana/zona-de-perigo/

const cifra = `Leo Santana - Zona De Perigo

<div class="kvMV">[Intro] <b data-chord-name="Gm" data-chord-index="0" data-chord-scope-id="inline-chord-0">Gm</b>  <b data-chord-name="Bb" data-chord-index="1" data-chord-scope-id="inline-chord-1">Bb</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Intro]
   <b data-chord-name="Gm" data-chord-index="2" data-chord-scope-id="inline-chord-2">Gm</b>
E|------------------------------------------| 
B|-------6--------------------6-------------| 
G|------------------------------------------| 
D|--8-7------------7-8-7-8-7----------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">    <b data-chord-name="Bb" data-chord-index="3" data-chord-scope-id="inline-chord-3">Bb</b>                          <b data-chord-name="Gm" data-chord-index="4" data-chord-scope-id="inline-chord-4">Gm</b>
E|------------------------------------------| 
B|-------6h8p6------------------------------| 
G|------------------3h5-3-2-----------------| 
D|--8-7---------------------5-3h5-----------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV">         <b data-chord-name="Gm" data-chord-index="5" data-chord-scope-id="inline-chord-5">Gm</b>
Sensacional o jeito que ela faz comigo
</div><div class="kvMV">              <b data-chord-name="Bb" data-chord-index="6" data-chord-scope-id="inline-chord-6">Bb</b>
É fora do normal, estou na zona de perigo
</div><div class="kvMV">     <b data-chord-name="F" data-chord-index="7" data-chord-scope-id="inline-chord-7">F</b>
Foi beijando minha boca

Com a mão na minha nuca
</div><div class="kvMV">   <b data-chord-name="C" data-chord-index="8" data-chord-scope-id="inline-chord-8">C</b>                       (Frase 1)
Essa bebê provoca, a bunda dela pulsa
</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Frase 1]
                    <b data-chord-name="Gm" data-chord-index="9" data-chord-scope-id="inline-chord-9">Gm</b>
E|------------------------------------------| 
B|------------------------------------------| 
G|--3h5--3--2-------------------------------| 
D|-------------5--3h5-----------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
[Refrão]

</div><div class="kvMV">          <b data-chord-name="Gm" data-chord-index="10" data-chord-scope-id="inline-chord-10">Gm</b>
Vem deslizando (vai)

Que eu tô gostando (vem)
</div><div class="kvMV">        <b data-chord-name="Bb" data-chord-index="11" data-chord-scope-id="inline-chord-11">Bb</b>
Ela me pede (mais)

Não para, não (meu bem)
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="12" data-chord-scope-id="inline-chord-12">F</b>
E vem sentando gostosinho pro pai
</div><div class="kvMV">   <b data-chord-name="C" data-chord-index="13" data-chord-scope-id="inline-chord-13">C</b>               (Frase 1)
E vem jogando de ladinho, neném

</div><div class="kvMV">          <b data-chord-name="Gm" data-chord-index="14" data-chord-scope-id="inline-chord-14">Gm</b>
Vem deslizando (vai)

Que eu tô gostando (vem)
</div><div class="kvMV">        <b data-chord-name="Bb" data-chord-index="15" data-chord-scope-id="inline-chord-15">Bb</b>
Ela me pede (mais)

</div><div class="kvMV">Não para, não (meu bem)
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="16" data-chord-scope-id="inline-chord-16">F</b>
E vem sentando gostosinho pro pai
</div><div class="kvMV">   <b data-chord-name="C" data-chord-index="17" data-chord-scope-id="inline-chord-17">C</b>
E vem jogando de ladinho, neném

</div><div class="kvMV">          <b data-chord-name="Gm" data-chord-index="18" data-chord-scope-id="inline-chord-18">Gm</b>
Vem deslizando (vai)

Que eu tô gostando (vem)
</div><div class="kvMV">        <b data-chord-name="Bb" data-chord-index="19" data-chord-scope-id="inline-chord-19">Bb</b>
Ela me pede (mais)

Não para, não (meu bem)
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="20" data-chord-scope-id="inline-chord-20">F</b>
E vem sentando gostosinho pro pai
</div><div class="kvMV">   <b data-chord-name="C" data-chord-index="21" data-chord-scope-id="inline-chord-21">C</b>               (Frase 1)
E vem jogando de ladinho, neném

</div><div class="kvMV">[Solo] <b data-chord-name="Gm" data-chord-index="22" data-chord-scope-id="inline-chord-22">Gm</b>  <b data-chord-name="Bb" data-chord-index="23" data-chord-scope-id="inline-chord-23">Bb</b>  <b data-chord-name="F" data-chord-index="24" data-chord-scope-id="inline-chord-24">F</b>  <b data-chord-name="C" data-chord-index="25" data-chord-scope-id="inline-chord-25">C</b> (Frase 1)

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Solo]
        <b data-chord-name="Gm" data-chord-index="26" data-chord-scope-id="inline-chord-26">Gm</b>
E|------------------------------------------| 
B|-----------6------------------6-----------| 
G|------------------------------------------| 
D|--8-7-8-7----------7-8-7-8-7--------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">    <b data-chord-name="Bb" data-chord-index="27" data-chord-scope-id="inline-chord-27">Bb</b>
E|------------------------------------------| 
B|-------6---------------6------------------| 
G|------------------------------------------| 
D|--8-7----------8-7-8-7--------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">   <b data-chord-name="F" data-chord-index="28" data-chord-scope-id="inline-chord-28">F</b>
E|------------------------------------------| 
B|------------------------------------------| 
G|--------2h3p2------------2h3p2------------| 
D|-----5--------5-3--------------5-3--------| 
A|--3----------------3--3------------3------| 
E|------------------------------------------| 
</span>
<span class="tab">    <b data-chord-name="C" data-chord-index="29" data-chord-scope-id="inline-chord-29">C</b>
E|------------------------------------------| 
B|------------------------------------------| 
G|-------2h3p2------------------------------| 
D|----5--------5-3--------------------------| 
A|--3--------------3-3-3--------------------| 
E|------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV">         <b data-chord-name="Gm" data-chord-index="30" data-chord-scope-id="inline-chord-30">Gm</b>
Sensacional o jeito que ela faz comigo
</div><div class="kvMV">              <b data-chord-name="Bb" data-chord-index="31" data-chord-scope-id="inline-chord-31">Bb</b>
É fora do normal, estou na zona de perigo
</div><div class="kvMV">     <b data-chord-name="F" data-chord-index="32" data-chord-scope-id="inline-chord-32">F</b>
Foi beijando minha boca

Com a mão na minha nuca
</div><div class="kvMV">   <b data-chord-name="C" data-chord-index="33" data-chord-scope-id="inline-chord-33">C</b>                       (Frase 1)
Essa bebê provoca, a bunda dela pulsa

[Refrão]

</div><div class="kvMV">          <b data-chord-name="Gm" data-chord-index="34" data-chord-scope-id="inline-chord-34">Gm</b>
Vem deslizando (vai)

Que eu tô gostando (vem)
</div><div class="kvMV">        <b data-chord-name="Bb" data-chord-index="35" data-chord-scope-id="inline-chord-35">Bb</b>
Ela me pede (mais)

Não para, não (meu bem)
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="36" data-chord-scope-id="inline-chord-36">F</b>
E vem sentando gostosinho pro pai
</div><div class="kvMV">   <b data-chord-name="C" data-chord-index="37" data-chord-scope-id="inline-chord-37">C</b>               (Frase 1)
E vem jogando de ladinho, neném

</div><div class="kvMV">          <b data-chord-name="Gm" data-chord-index="38" data-chord-scope-id="inline-chord-38">Gm</b>
Vem deslizando (vai)

Que eu tô gostando (vem)
</div><div class="kvMV">        <b data-chord-name="Bb" data-chord-index="39" data-chord-scope-id="inline-chord-39">Bb</b>
Ela me pede (mais)

Não para, não (meu bem)
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="40" data-chord-scope-id="inline-chord-40">F</b>
E vem sentando gostosinho pro pai
</div><div class="kvMV">   <b data-chord-name="C" data-chord-index="41" data-chord-scope-id="inline-chord-41">C</b>
E vem jogando de ladinho, neném

</div><div class="kvMV">          <b data-chord-name="Gm" data-chord-index="42" data-chord-scope-id="inline-chord-42">Gm</b>
Vem deslizando (vai)

Que eu tô gostando (vem)
</div><div class="kvMV">        <b data-chord-name="Bb" data-chord-index="43" data-chord-scope-id="inline-chord-43">Bb</b>
Ela me pede (mais)

Não para, não (meu bem)
</div><div class="kvMV">   <b data-chord-name="F" data-chord-index="44" data-chord-scope-id="inline-chord-44">F</b>
E vem sentando gostosinho pro pai
</div><div class="kvMV">   <b data-chord-name="C" data-chord-index="45" data-chord-scope-id="inline-chord-45">C</b>               (Frase 1) <b data-chord-name="Gm" data-chord-index="46" data-chord-scope-id="inline-chord-46">Gm</b>
E vem jogando de ladinho, neném
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function ZonaDePerigoPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/leo-santana/zona-de-perigo/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="leo-santana"
        songSlug="zona-de-perigo"
      />
      <FloatingMenu />
    </>
  );
}
