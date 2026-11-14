import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-aragao/identidade/

const cifra = `Jorge Aragao - Identidade

<div class="kvMV">[Intro] <b data-chord-name="Dm" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="A7" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="A7">A7</b>  <b data-chord-name="Dm" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="A7" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="A7">A7</b>

</div><div class="kvMV"><b data-chord-name="Dm" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="Dm">Dm</b>          <b data-chord-name="Am" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="Am">Am</b>            <b data-chord-name="Dm" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="Dm">Dm</b>
Elevador é quase um templo
</div><div class="kvMV">              <b data-chord-name="Bb" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="Bb">Bb</b>
Exemplo pra minar teu sono
</div><div class="kvMV"><b data-chord-name="F" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="F">F</b>                <b data-chord-name="E7" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="E7">E7</b>
Sai desse compromisso
</div><div class="kvMV">               <b data-chord-name="Eb" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="Eb">Eb</b>
Não vai no de serviço
</div><div class="kvMV">                <b data-chord-name="Dm" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="Dm">Dm</b>   <b data-chord-name="A7" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="A7">A7</b>    <b data-chord-name="Dm" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="Dm">Dm</b>
Se o social tem dono não vai
</div><div class="kvMV">                    <b data-chord-name="Am" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="Am">Am</b>          <b data-chord-name="Dm" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="Dm">Dm</b>
Quem cede a vez não quer vitória
</div><div class="kvMV">              <b data-chord-name="Bb" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="Bb">Bb</b>
Somos herança da memória
</div><div class="kvMV"><b data-chord-name="F" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="F">F</b>               <b data-chord-name="E7" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="E7">E7</b>
Temos a cor da noite
</div><div class="kvMV">                <b data-chord-name="Eb" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="Eb">Eb</b>
Filhos de todo açoite
</div><div class="kvMV">             <b data-chord-name="Dm" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="Dm">Dm</b>       <b data-chord-name="A7" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="A7">A7</b>   <b data-chord-name="Dm" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="Dm">Dm</b>
Fato real da nossa história

</div><div class="kvMV">( <b data-chord-name="Dm" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="C">C</b>  <b data-chord-name="Dm" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="C">C</b>  <b data-chord-name="Dm" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="C">C</b> )
</div><div class="kvMV">( <b data-chord-name="Dm" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="C">C</b>  <b data-chord-name="Dm" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="C">C</b>  <b data-chord-name="Dm" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="Dm">Dm</b> )

</div><div class="kvMV"><b data-chord-name="Dm" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="Dm">Dm</b>                       <b data-chord-name="Bb" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="Bb">Bb</b>
Se preto de alma branca pra você
</div><div class="kvMV"><b data-chord-name="F" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="F">F</b>                 <b data-chord-name="G" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="G">G</b>  <b data-chord-name="Bb" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="Bb">Bb</b>  <b data-chord-name="Dm" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="Dm">Dm</b>
É o exemplo da dignidade
</div><div class="kvMV">                      <b data-chord-name="Bb" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="Bb">Bb</b>
Não nos ajuda só nos faz sofrer
</div><div class="kvMV"><b data-chord-name="F" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="F">F</b>                    <b data-chord-name="G" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="G">G</b>  <b data-chord-name="Bb" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="Bb">Bb</b>  <b data-chord-name="Dm" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="Dm">Dm</b>
Nem resgata nossa identidade

</div><div class="kvMV">[Final] <b data-chord-name="Dm" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="C">C</b>  <b data-chord-name="Dm" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="Dm">Dm</b>
</div><div class="kvMV">        <b data-chord-name="C" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="C">C</b>  <b data-chord-name="Dm" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="C">C</b>
</div><div class="kvMV">        <b data-chord-name="Dm" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="C">C</b>  <b data-chord-name="Dm" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="Dm">Dm</b>  <b data-chord-name="C" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="C">C</b>  <b data-chord-name="Dm" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="Dm">Dm</b>
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function IdentidadePage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/jorge-aragao/identidade/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="jorge-aragao" songSlug="identidade" />
      <FloatingMenu />
    </>
  );
}
