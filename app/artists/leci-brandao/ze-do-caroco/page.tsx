import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/leci-brandao/ze-do-caroco/

const cifra = `Leci Brandao - Ze Do Caroco

<div class="kvMV"><b data-chord-name="Am7" data-chord-index="0" data-chord-scope-id="inline-chord-0">Am7</b>    <b data-chord-name="Dm7" data-chord-index="1" data-chord-scope-id="inline-chord-1">Dm7</b>                <b data-chord-name="Am7" data-chord-index="2" data-chord-scope-id="inline-chord-2">Am7</b>
Lelelelê Lelelelelelelelelê
</div><div class="kvMV">       <b data-chord-name="Dm7" data-chord-index="3" data-chord-scope-id="inline-chord-3">Dm7</b>                <b data-chord-name="Am7" data-chord-index="4" data-chord-scope-id="inline-chord-4">Am7</b>
Lelelelê Lelelelelelelelelê

</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="5" data-chord-scope-id="inline-chord-5">Am7</b>                    <b data-chord-name="Dm7" data-chord-index="6" data-chord-scope-id="inline-chord-6">Dm7</b>
No serviço de auto-falante
</div><div class="kvMV">                       <b data-chord-name="Am7" data-chord-index="7" data-chord-scope-id="inline-chord-7">Am7</b>
No morro do pau da bandeira
</div><div class="kvMV">                        <b data-chord-name="F7" data-chord-index="8" data-chord-scope-id="inline-chord-8">F7</b>
Quem avisa é o Zé do Caroço
</div><div class="kvMV">                      <b data-chord-name="Dm7" data-chord-index="9" data-chord-scope-id="inline-chord-9">Dm7</b>
Amanhã vai fazer alvoroço
</div><div class="kvMV">                      <b data-chord-name="E7" data-chord-index="10" data-chord-scope-id="inline-chord-10">E7</b>
Alertando a favela inteira

</div><div class="kvMV">                             <b data-chord-name="F7" data-chord-index="11" data-chord-scope-id="inline-chord-11">F7</b>
Ai como eu queria que fosse mangueira
</div><div class="kvMV">                           <b data-chord-name="Am7" data-chord-index="12" data-chord-scope-id="inline-chord-12">Am7</b>
Que existisse outro Zé do Caroço
</div><div class="kvMV">                               <b data-chord-name="Dm7" data-chord-index="13" data-chord-scope-id="inline-chord-13">Dm7</b>
Pra falar de uma vez pra esse moço
</div><div class="kvMV">                       <b data-chord-name="F7" data-chord-index="14" data-chord-scope-id="inline-chord-14">F7</b>
Carnaval não é esse colosso
</div><div class="kvMV">                         <b data-chord-name="E7" data-chord-index="15" data-chord-scope-id="inline-chord-15">E7</b>
Nossa escola é raiz é madeira

</div><div class="kvMV">                          <b data-chord-name="F7" data-chord-index="16" data-chord-scope-id="inline-chord-16">F7</b>
Mas é morro do pau da bandeira
</div><div class="kvMV">                       <b data-chord-name="Am7" data-chord-index="17" data-chord-scope-id="inline-chord-17">Am7</b>
De uma vila Isabel verdadeira
</div><div class="kvMV">                     <b data-chord-name="Dm7" data-chord-index="18" data-chord-scope-id="inline-chord-18">Dm7</b>
Que o Zé do Caroço trabalha
</div><div class="kvMV">                    <b data-chord-name="F7" data-chord-index="19" data-chord-scope-id="inline-chord-19">F7</b>
Que o Zé do Caroço batalha
</div><div class="kvMV">                        <b data-chord-name="E7" data-chord-index="20" data-chord-scope-id="inline-chord-20">E7</b>
E que malha o preço da feira

</div><div class="kvMV">                                <b data-chord-name="F7" data-chord-index="21" data-chord-scope-id="inline-chord-21">F7</b>    <b data-chord-name="Em7" data-chord-index="22" data-chord-scope-id="inline-chord-22">Em7</b>  <b data-chord-name="Dm7" data-chord-index="23" data-chord-scope-id="inline-chord-23">Dm7</b>
E na hora que a televisão brasileira
</div><div class="kvMV">                                <b data-chord-name="Am7" data-chord-index="24" data-chord-scope-id="inline-chord-24">Am7</b>
Destrói toda a gente com a sua novela
</div><div class="kvMV">                           <b data-chord-name="Dm7" data-chord-index="25" data-chord-scope-id="inline-chord-25">Dm7</b>
É que o Zé bota a boca no mundo
</div><div class="kvMV">                      <b data-chord-name="F7" data-chord-index="26" data-chord-scope-id="inline-chord-26">F7</b>
Ele faz um discurso profundo
</div><div class="kvMV">                         <b data-chord-name="E7" data-chord-index="27" data-chord-scope-id="inline-chord-27">E7</b>
Ele quer ver o bem da favela

</div><div class="kvMV">                       <b data-chord-name="F7" data-chord-index="28" data-chord-scope-id="inline-chord-28">F7</b>     <b data-chord-name="Em7" data-chord-index="29" data-chord-scope-id="inline-chord-29">Em7</b>  <b data-chord-name="Dm7" data-chord-index="30" data-chord-scope-id="inline-chord-30">Dm7</b>
Está nascendo um novo líder
</div><div class="kvMV">                    <b data-chord-name="Am7" data-chord-index="31" data-chord-scope-id="inline-chord-31">Am7</b>
No Morro do Pau da Bandeira
</div><div class="kvMV">                       <b data-chord-name="F7" data-chord-index="32" data-chord-scope-id="inline-chord-32">F7</b>    <b data-chord-name="Em7" data-chord-index="33" data-chord-scope-id="inline-chord-33">Em7</b>  <b data-chord-name="Dm7" data-chord-index="34" data-chord-scope-id="inline-chord-34">Dm7</b>
Está nascendo um novo líder
</div><div class="kvMV">                    <b data-chord-name="Am7" data-chord-index="35" data-chord-scope-id="inline-chord-35">Am7</b>
No morro do Pau da Bandeira
</div><div class="kvMV">                       <b data-chord-name="F7" data-chord-index="36" data-chord-scope-id="inline-chord-36">F7</b>
No morro do pau da bandeira
</div><div class="kvMV">                       <b data-chord-name="Am7" data-chord-index="37" data-chord-scope-id="inline-chord-37">Am7</b>
No morro do pau da bandeira

</div><div class="kvMV"><b data-chord-name="Am7" data-chord-index="38" data-chord-scope-id="inline-chord-38">Am7</b>    <b data-chord-name="Dm7" data-chord-index="39" data-chord-scope-id="inline-chord-39">Dm7</b>                <b data-chord-name="Am7" data-chord-index="40" data-chord-scope-id="inline-chord-40">Am7</b>
Lelelelê Lelelelelelelelelê
</div><div class="kvMV">       <b data-chord-name="Dm7" data-chord-index="41" data-chord-scope-id="inline-chord-41">Dm7</b>                <b data-chord-name="Am7" data-chord-index="42" data-chord-scope-id="inline-chord-42">Am7</b>
Lelelelê Lelelelelelelelelê
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function ZeDoCarocoPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/leci-brandao/ze-do-caroco/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="leci-brandao"
        songSlug="ze-do-caroco"
      />
      <FloatingMenu />
    </>
  );
}
