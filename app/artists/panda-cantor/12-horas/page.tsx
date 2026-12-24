import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/panda-cantor/12-horas/

const cifra = `Panda Cantor - 12 Horas

<div class="kvMV"><b data-chord-name="Dm" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="Dm">Dm</b>     <b data-chord-name="F" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="F">F</b>      <b data-chord-name="G" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="G">G</b>
  Oh, oh, na na, naranarana
</div><div class="kvMV"><b data-chord-name="Dm" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="Dm">Dm</b>     <b data-chord-name="F" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="F">F</b>      <b data-chord-name="G" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="G">G</b>
  Oh, oh, na na

</div><div class="kvMV"><b data-chord-name="Dm" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="Dm">Dm</b>                              <b data-chord-name="Bb9" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="Bb9">Bb9</b>
 Já fazia um tempo que não aparecia
</div><div class="kvMV">                                <b data-chord-name="F" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="F">F</b>
Já fazia um tempo que não procurava
</div><div class="kvMV">                                <b data-chord-name="G" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="G">G</b>
Já fazia um tempo que você não tinha
</div><div class="kvMV">                      <b data-chord-name="Dm" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="Dm">Dm</b>
Motivos pra ser infiel
</div><div class="kvMV">                          <b data-chord-name="Bb9" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="Bb9">Bb9</b>
Ontem tava eu vendo TV em casa
</div><div class="kvMV">                                   <b data-chord-name="F" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="F">F</b>
Chega uma mensagem que eu não esperava
</div><div class="kvMV">                              <b data-chord-name="G" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="G">G</b>
Com uma proposta quase irrecusável
</div><div class="kvMV">                    <b data-chord-name="Gm" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="Gm">Gm</b>
Passar a noite no motel
</div><div class="kvMV">                                      <b data-chord-name="Dm" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="Dm">Dm</b>
Eu me arrumei e te encontrei naquele posto
</div><div class="kvMV">                  <b data-chord-name="C/E" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="C/E">C/E</b>              <b data-chord-name="F" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="F">F</b>
Você no canto, cabelo cobrindo o rosto
</div><div class="kvMV">                                   <b data-chord-name="G" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="G">G</b>
Me deu um beijo e eu senti o mesmo gosto
</div><div class="kvMV">                         <b data-chord-name="Gm" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="Gm">Gm</b>
De quem tocou os pés no céu
</div><div class="kvMV">                                 <b data-chord-name="Dm" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="Dm">Dm</b>
Daí pra frente, eu gravei cada segundo
</div><div class="kvMV">                             <b data-chord-name="C/E" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="C/E">C/E</b>           <b data-chord-name="F" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="F">F</b>
Nós dois no quarto, um rádio bem baixo no fundo
</div><div class="kvMV">                             <b data-chord-name="C" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="C">C</b>
Fazendo serenata pra gente se amar

[Refrão]

</div><div class="kvMV">          <b data-chord-name="Dm" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="Dm">Dm</b>
Naquela cama
</div><div class="kvMV">                             <b data-chord-name="F" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="F">F</b>
Deitei com o coração desprevenido
</div><div class="kvMV">                              <b data-chord-name="C" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="C">C</b>
Jurei que te amava ao pé do ouvido
</div><div class="kvMV">                             <b data-chord-name="G" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="G">G</b>
Sabendo que você só estava ali pra me usar
</div><div class="kvMV">             <b data-chord-name="Dm" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="Dm">Dm</b>
Que não me ama
</div><div class="kvMV">                          <b data-chord-name="F" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="F">F</b>
Depois das doze horas, você some
</div><div class="kvMV">                                 <b data-chord-name="C" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="C">C</b>
E salva o meu contato com outro nome
</div><div class="kvMV">                            <b data-chord-name="G" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="G">G</b>
Acima de suspeitas pra ninguém desconfiar

</div><div class="kvMV">         <b data-chord-name="Dm" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="Dm">Dm</b>
Naquela cama
</div><div class="kvMV">                             <b data-chord-name="F" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="F">F</b>
Deitei com o coração desprevenido
</div><div class="kvMV">                             <b data-chord-name="C" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="C">C</b>
Jurei que te amava ao pé do ouvido
</div><div class="kvMV">                             <b data-chord-name="G" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="G">G</b>
Sabendo que você só estava ali pra me usar
</div><div class="kvMV">             <b data-chord-name="Dm" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="Dm">Dm</b>
Que não me ama
</div><div class="kvMV">                          <b data-chord-name="F" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="F">F</b>
Depois das doze horas, você some
</div><div class="kvMV">                                 <b data-chord-name="C" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="C">C</b>
E salva o meu contato com outro nome
</div><div class="kvMV">                            <b data-chord-name="G" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="G">G</b>
Acima de suspeitas pra ninguém desconfiar

</div><div class="kvMV"><b data-chord-name="Dm" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="Dm">Dm</b>     <b data-chord-name="F" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="F">F</b>      <b data-chord-name="G" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="G">G</b>
  Oh, oh, na na, naranarana
</div><div class="kvMV"><b data-chord-name="Dm" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="Dm">Dm</b>     <b data-chord-name="F" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="F">F</b>      <b data-chord-name="G" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="G">G</b>
  Oh, oh, na na

</div><div class="kvMV"> <b data-chord-name="Am" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="Am">Am</b>
</div><div class="kvMV"> <b data-chord-name="F" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="F">F</b>
</div><div class="kvMV"> <b data-chord-name="C" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="C">C</b>
</div><div class="kvMV"><b data-chord-name="Em" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="Em">Em</b>
           A música inteira
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function Song12HorasPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/panda-cantor/12-horas/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="panda-cantor" songSlug="12-horas" />
      <FloatingMenu />
    </>
  );
}
