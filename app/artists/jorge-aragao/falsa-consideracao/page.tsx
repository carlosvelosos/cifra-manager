import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/jorge-aragao/falsa-consideracao/

const cifra = `Jorge Aragao - Falsa Consideracao

<div class="kvMV">[Intro] <b data-chord-name="D" data-chord-index="0" data-chord-scope-id="inline-chord-0">D</b>

</div><div class="kvMV"><b data-chord-name="D" data-chord-index="1" data-chord-scope-id="inline-chord-1">D</b>
Agora eu sei
</div><div class="kvMV">                    <b data-chord-name="F#m" data-chord-index="2" data-chord-scope-id="inline-chord-2">F#m</b>
Que o amor que você prometeu
</div><div class="kvMV">                       <b data-chord-name="Am" data-chord-index="3" data-chord-scope-id="inline-chord-3">Am</b>
Não foi igual ao que você me deu
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="4" data-chord-scope-id="inline-chord-4">B7</b>                    <b data-chord-name="Em" data-chord-index="5" data-chord-scope-id="inline-chord-5">Em</b>       <b data-chord-name="D7" data-chord-index="6" data-chord-scope-id="inline-chord-6">D7</b>
Era mentira o que você jurou
</div><div class="kvMV">     <b data-chord-name="G7M" data-chord-index="7" data-chord-scope-id="inline-chord-7">G7M</b>          <b data-chord-name="A/G" data-chord-index="8" data-chord-scope-id="inline-chord-8">A/G</b>                      <b data-chord-name="F#m7" data-chord-index="9" data-chord-scope-id="inline-chord-9">F#m7</b>
Mas não faz mal eu aprendi que não se deve crer
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="10" data-chord-scope-id="inline-chord-10">B7</b>                      <b data-chord-name="Em" data-chord-index="11" data-chord-scope-id="inline-chord-11">Em</b>
Em tudo aquilo que alguém nos diz
</div><div class="kvMV">                   <b data-chord-name="C" data-chord-index="12" data-chord-scope-id="inline-chord-12">C</b>         <b data-chord-name="A7(13-)" data-chord-index="13" data-chord-scope-id="inline-chord-13">A7(13-)</b>
Num momento de prazer ou de amor

</div><div class="kvMV">    <b data-chord-name="D" data-chord-index="14" data-chord-scope-id="inline-chord-14">D</b>                                 <b data-chord-name="F#m" data-chord-index="15" data-chord-scope-id="inline-chord-15">F#m</b>
Mas tudo bem eu sei que um dia vai e outro vem
</div><div class="kvMV">                          <b data-chord-name="Am" data-chord-index="16" data-chord-scope-id="inline-chord-16">Am</b>
Você ainda há de encontrar alguém
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="17" data-chord-scope-id="inline-chord-17">B7</b>                       <b data-chord-name="Em" data-chord-index="18" data-chord-scope-id="inline-chord-18">Em</b>        <b data-chord-name="D7" data-chord-index="19" data-chord-scope-id="inline-chord-19">D7</b>
Pra lhe fazer o que você me fez
</div><div class="kvMV"><b data-chord-name="G7M" data-chord-index="20" data-chord-scope-id="inline-chord-20">G7M</b>  <b data-chord-name="A/G" data-chord-index="21" data-chord-scope-id="inline-chord-21">A/G</b>                          <b data-chord-name="F#m7" data-chord-index="22" data-chord-scope-id="inline-chord-22">F#m7</b>
E aí  na hora do sufoco sei você vai me procurar
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="23" data-chord-scope-id="inline-chord-23">B7</b>                                    <b data-chord-name="Em" data-chord-index="24" data-chord-scope-id="inline-chord-24">Em</b>
Com a mesma conversa que um dia me fez apaixonar
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="25" data-chord-scope-id="inline-chord-25">A7</b>                               <b data-chord-name="Am7" data-chord-index="26" data-chord-scope-id="inline-chord-26">Am7</b>   <b data-chord-name="D7" data-chord-index="27" data-chord-scope-id="inline-chord-27">D7</b>
Por alguém de uma falsa consideração
</div><div class="kvMV">   <b data-chord-name="G7M" data-chord-index="28" data-chord-scope-id="inline-chord-28">G7M</b>  <b data-chord-name="A/G" data-chord-index="29" data-chord-scope-id="inline-chord-29">A/G</b>                                 <b data-chord-name="F#m7" data-chord-index="30" data-chord-scope-id="inline-chord-30">F#m7</b>
E aí   você vai perceber que eu estou numa boa
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="31" data-chord-scope-id="inline-chord-31">B7</b>                                    <b data-chord-name="Em" data-chord-index="32" data-chord-scope-id="inline-chord-32">Em</b>
Que durante algum tempo fiquei sem ninguém
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="33" data-chord-scope-id="inline-chord-33">A7</b>                                     <b data-chord-name="D" data-chord-index="34" data-chord-scope-id="inline-chord-34">D</b>        <b data-chord-name="A7" data-chord-index="35" data-chord-scope-id="inline-chord-35">A7</b>
Mas há males na vida que vem para o bem (e agora)

</div><div class="kvMV"> <b data-chord-name="G7M" data-chord-index="36" data-chord-scope-id="inline-chord-36">G7M</b>    <b data-chord-name="A/G" data-chord-index="37" data-chord-scope-id="inline-chord-37">A/G</b>                         <b data-chord-name="F#m7" data-chord-index="38" data-chord-scope-id="inline-chord-38">F#m7</b>
Laiá      lalaiá lalaiá lalaiá lalaiá   laiá laiá
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="39" data-chord-scope-id="inline-chord-39">B7</b>                         <b data-chord-name="Em" data-chord-index="40" data-chord-scope-id="inline-chord-40">Em</b>
Lalaiá lalaiá lalaiá lalaiá   laiá laiá
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="41" data-chord-scope-id="inline-chord-41">A7</b>                        <b data-chord-name="Am7" data-chord-index="42" data-chord-scope-id="inline-chord-42">Am7</b>  <b data-chord-name="D7" data-chord-index="43" data-chord-scope-id="inline-chord-43">D7</b>
Lalaiá lalaiá lalaiá lalaiá
</div><div class="kvMV">  <b data-chord-name="G7M" data-chord-index="44" data-chord-scope-id="inline-chord-44">G7M</b>   <b data-chord-name="A/G" data-chord-index="45" data-chord-scope-id="inline-chord-45">A/G</b>
E aí     você vai perceber
</div><div class="kvMV">                 <b data-chord-name="F#m7" data-chord-index="46" data-chord-scope-id="inline-chord-46">F#m7</b>
Que eu estou numa boa
</div><div class="kvMV"><b data-chord-name="B7" data-chord-index="47" data-chord-scope-id="inline-chord-47">B7</b>                                        <b data-chord-name="Em" data-chord-index="48" data-chord-scope-id="inline-chord-48">Em</b>
Que durante algum tempo fiquei sem ninguém
</div><div class="kvMV"><b data-chord-name="A7" data-chord-index="49" data-chord-scope-id="inline-chord-49">A7</b>                                     <b data-chord-name="A#7M" data-chord-index="50" data-chord-scope-id="inline-chord-50">A#7M</b>   <b data-chord-name="D" data-chord-index="51" data-chord-scope-id="inline-chord-51">D</b>
Mas há males na vida que vem para o beeeeeem
</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function FalsaConsideracaoPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/jorge-aragao/falsa-consideracao/"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="jorge-aragao"
        songSlug="falsa-consideracao"
      />
      <FloatingMenu />
    </>
  );
}
