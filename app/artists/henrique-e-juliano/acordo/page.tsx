import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/henrique-e-juliano/acordo/

const cifra = `Henrique E Juliano - Acordo

<div class="kvMV">[Intro] <b data-chord-name="E" data-chord-index="0" data-chord-scope-id="inline-chord-0" data-chord-original-text="E">E</b>  <b data-chord-name="B" data-chord-index="1" data-chord-scope-id="inline-chord-1" data-chord-original-text="B">B</b>  <b data-chord-name="F#m7" data-chord-index="2" data-chord-scope-id="inline-chord-2" data-chord-original-text="F#m7">F#m7</b>  <b data-chord-name="A/E" data-chord-index="3" data-chord-scope-id="inline-chord-3" data-chord-original-text="A/E">A/E</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">Tab - Solo Intro
                <b data-chord-name="B" data-chord-index="4" data-chord-scope-id="inline-chord-4" data-chord-original-text="B">B</b>                        <b data-chord-name="F#m7" data-chord-index="5" data-chord-scope-id="inline-chord-5" data-chord-original-text="F#m7">F#m7</b>  <b data-chord-name="A/E" data-chord-index="6" data-chord-scope-id="inline-chord-6" data-chord-original-text="A/E">A/E</b>
E|------------------------------------------| 
B|--4/5-5-5-5---5/7--7p5-4----2/4--4/5------| 
G|------------6------------6-----------6----| 
D|------------------------------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
[Primeira Parte]

</div><div class="kvMV"><b data-chord-name="E" data-chord-index="7" data-chord-scope-id="inline-chord-7" data-chord-original-text="E">E</b>                  <b data-chord-name="B" data-chord-index="8" data-chord-scope-id="inline-chord-8" data-chord-original-text="B">B</b>                 <b data-chord-name="F#m7" data-chord-index="9" data-chord-scope-id="inline-chord-9" data-chord-original-text="F#m7">F#m7</b>
  Se desse pra voltar a uma briga atrás
</div><div class="kvMV">                  <b data-chord-name="A/E" data-chord-index="10" data-chord-scope-id="inline-chord-10" data-chord-original-text="A/E">A/E</b>
Eu não faria nada     diferente
</div><div class="kvMV"><b data-chord-name="E" data-chord-index="11" data-chord-scope-id="inline-chord-11" data-chord-original-text="E">E</b>                    <b data-chord-name="B" data-chord-index="12" data-chord-scope-id="inline-chord-12" data-chord-original-text="B">B</b>                   <b data-chord-name="F#m7" data-chord-index="13" data-chord-scope-id="inline-chord-13" data-chord-original-text="F#m7">F#m7</b>
  A culpa que cê tem   é bem proporcional
</div><div class="kvMV">                 <b data-chord-name="E/G#" data-chord-index="14" data-chord-scope-id="inline-chord-14" data-chord-original-text="E/G#">E/G#</b>  <b data-chord-name="A" data-chord-index="15" data-chord-scope-id="inline-chord-15" data-chord-original-text="A">A</b>
Ao tanto que cê mente

[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="C#m7" data-chord-index="16" data-chord-scope-id="inline-chord-16" data-chord-original-text="C#m7">C#m7</b>                           <b data-chord-name="B" data-chord-index="17" data-chord-scope-id="inline-chord-17" data-chord-original-text="B">B</b>
    Dessa vez tô com sangue no olho
</div><div class="kvMV">                        <b data-chord-name="F#m7" data-chord-index="18" data-chord-scope-id="inline-chord-18" data-chord-original-text="F#m7">F#m7</b>
Não vai ter recaída de novo
</div><div class="kvMV">                           <b data-chord-name="A/E" data-chord-index="19" data-chord-scope-id="inline-chord-19" data-chord-original-text="A/E">A/E</b>
Quem vai chorar, quem vai sofrer
</div><div class="kvMV">                           <b data-chord-name="C#m7" data-chord-index="20" data-chord-scope-id="inline-chord-20" data-chord-original-text="C#m7">C#m7</b>
Quem vai rastar vai ser você
</div><div class="kvMV">              <b data-chord-name="B" data-chord-index="21" data-chord-scope-id="inline-chord-21" data-chord-original-text="B">B</b>
Outra vez eu tô falando
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="22" data-chord-scope-id="inline-chord-22" data-chord-original-text="F#m7">F#m7</b>                  <b data-chord-name="A" data-chord-index="23" data-chord-scope-id="inline-chord-23" data-chord-original-text="A">A</b>
    Mas dessa vez eu vou fazer

[Refrão]

</div><div class="kvMV"><b data-chord-name="E" data-chord-index="24" data-chord-scope-id="inline-chord-24" data-chord-original-text="E">E</b>                <b data-chord-name="B" data-chord-index="25" data-chord-scope-id="inline-chord-25" data-chord-original-text="B">B</b>                    <b data-chord-name="F#m7" data-chord-index="26" data-chord-scope-id="inline-chord-26" data-chord-original-text="F#m7">F#m7</b>
  Eu juro nunca mais olho na sua cara
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="27" data-chord-scope-id="inline-chord-27" data-chord-original-text="A/E">A/E</b>
O problema é que eu beijo de olho fechado
</div><div class="kvMV">    <b data-chord-name="E" data-chord-index="28" data-chord-scope-id="inline-chord-28" data-chord-original-text="E">E</b>
Oh raiva
</div><div class="kvMV">                 <b data-chord-name="B" data-chord-index="29" data-chord-scope-id="inline-chord-29" data-chord-original-text="B">B</b>                   <b data-chord-name="F#m7" data-chord-index="30" data-chord-scope-id="inline-chord-30" data-chord-original-text="F#m7">F#m7</b>
Prometo que sua cama e eu não faz negócio
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="31" data-chord-scope-id="inline-chord-31" data-chord-original-text="A/E">A/E</b>
Mas seu corpo e o meu sempre entra em acordo
</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="32" data-chord-scope-id="inline-chord-32" data-chord-original-text="E">E</b>
Oh ódio

</div><div class="kvMV">               <b data-chord-name="B" data-chord-index="33" data-chord-scope-id="inline-chord-33" data-chord-original-text="B">B</b>                <b data-chord-name="F#m7" data-chord-index="34" data-chord-scope-id="inline-chord-34" data-chord-original-text="F#m7">F#m7</b>
Eu juro nunca mais olho na sua cara
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="35" data-chord-scope-id="inline-chord-35" data-chord-original-text="A/E">A/E</b>
O problema é que eu beijo de olho fechado
</div><div class="kvMV">    <b data-chord-name="E" data-chord-index="36" data-chord-scope-id="inline-chord-36" data-chord-original-text="E">E</b>
Oh raiva
</div><div class="kvMV">                 <b data-chord-name="B" data-chord-index="37" data-chord-scope-id="inline-chord-37" data-chord-original-text="B">B</b>                   <b data-chord-name="F#m7" data-chord-index="38" data-chord-scope-id="inline-chord-38" data-chord-original-text="F#m7">F#m7</b>
Prometo que sua cama e eu não faz negócio
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="39" data-chord-scope-id="inline-chord-39" data-chord-original-text="A/E">A/E</b>
Mas seu corpo e o meu sempre entra em acordo
</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="40" data-chord-scope-id="inline-chord-40" data-chord-original-text="E">E</b>
Oh ódio

</div><div class="kvMV">[Solo] <b data-chord-name="B" data-chord-index="41" data-chord-scope-id="inline-chord-41" data-chord-original-text="B">B</b>  <b data-chord-name="F#m7" data-chord-index="42" data-chord-scope-id="inline-chord-42" data-chord-original-text="F#m7">F#m7</b>  <b data-chord-name="A" data-chord-index="43" data-chord-scope-id="inline-chord-43" data-chord-original-text="A">A</b>  <b data-chord-name="C#m7" data-chord-index="44" data-chord-scope-id="inline-chord-44" data-chord-original-text="C#m7">C#m7</b>

[Parte 1 De 3]
</div><div class="kvMV"><div class="tabs"><span class="tab">                <b data-chord-name="B" data-chord-index="45" data-chord-scope-id="inline-chord-45" data-chord-original-text="B">B</b>                        <b data-chord-name="F#m7" data-chord-index="46" data-chord-scope-id="inline-chord-46" data-chord-original-text="F#m7">F#m7</b>  
E|------------------------------------------| 
B|--4/5-5-5-5---5/7--7p5-4----2/4--4/5------| 
G|------------6------------6-----------6----| 
D|------------------------------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 2 De 3
                           <b data-chord-name="A" data-chord-index="47" data-chord-scope-id="inline-chord-47" data-chord-original-text="A">A</b>
E|------------------------------------------| 
B|------------------------------------------| 
G|--/9--9--9--9-/8-8-8/6-6-6/4-4-4/1-1-1----| 
D|--/11-11-11-11/9-9-9/7-7-7/6-6-6/2-2-2----| 
A|------------------------------------------| 
E|------------------------------------------| 
</span>
<span class="tab">Parte 3 De 3
         <b data-chord-name="C#m7" data-chord-index="48" data-chord-scope-id="inline-chord-48" data-chord-original-text="C#m7">C#m7</b>
E|------------------------------------------| 
B|------------------------------------------| 
G|--3/4--4/1--------------------------------| 
D|------------------------------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
[Pré-Refrão]

</div><div class="kvMV"><b data-chord-name="C#m7" data-chord-index="49" data-chord-scope-id="inline-chord-49" data-chord-original-text="C#m7">C#m7</b>                           <b data-chord-name="B" data-chord-index="50" data-chord-scope-id="inline-chord-50" data-chord-original-text="B">B</b>
    Dessa vez tô com sangue no olho
</div><div class="kvMV">                        <b data-chord-name="F#m7" data-chord-index="51" data-chord-scope-id="inline-chord-51" data-chord-original-text="F#m7">F#m7</b>
Não vai ter recaída de novo
</div><div class="kvMV">                           <b data-chord-name="A/E" data-chord-index="52" data-chord-scope-id="inline-chord-52" data-chord-original-text="A/E">A/E</b>
Quem vai chorar, quem vai sofrer
</div><div class="kvMV">                           <b data-chord-name="C#m7" data-chord-index="53" data-chord-scope-id="inline-chord-53" data-chord-original-text="C#m7">C#m7</b>
Quem vai rastar vai ser você
</div><div class="kvMV">              <b data-chord-name="B" data-chord-index="54" data-chord-scope-id="inline-chord-54" data-chord-original-text="B">B</b>
Outra vez eu tô falando
</div><div class="kvMV"><b data-chord-name="F#m7" data-chord-index="55" data-chord-scope-id="inline-chord-55" data-chord-original-text="F#m7">F#m7</b>                  <b data-chord-name="A" data-chord-index="56" data-chord-scope-id="inline-chord-56" data-chord-original-text="A">A</b>
    Mas dessa vez eu vou fazer

[Refrão]

</div><div class="kvMV"><b data-chord-name="E" data-chord-index="57" data-chord-scope-id="inline-chord-57" data-chord-original-text="E">E</b>                <b data-chord-name="B" data-chord-index="58" data-chord-scope-id="inline-chord-58" data-chord-original-text="B">B</b>                    <b data-chord-name="F#m7" data-chord-index="59" data-chord-scope-id="inline-chord-59" data-chord-original-text="F#m7">F#m7</b>
  Eu juro nunca mais olho na sua cara
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="60" data-chord-scope-id="inline-chord-60" data-chord-original-text="A/E">A/E</b>
O problema é que eu beijo de olho fechado
</div><div class="kvMV">    <b data-chord-name="E" data-chord-index="61" data-chord-scope-id="inline-chord-61" data-chord-original-text="E">E</b>
Oh raiva
</div><div class="kvMV">                 <b data-chord-name="B" data-chord-index="62" data-chord-scope-id="inline-chord-62" data-chord-original-text="B">B</b>                   <b data-chord-name="F#m7" data-chord-index="63" data-chord-scope-id="inline-chord-63" data-chord-original-text="F#m7">F#m7</b>
Prometo que sua cama e eu não faz negócio
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="64" data-chord-scope-id="inline-chord-64" data-chord-original-text="A/E">A/E</b>
Mas seu corpo e o meu sempre entra em acordo
</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="65" data-chord-scope-id="inline-chord-65" data-chord-original-text="E">E</b>
Oh ódio

</div><div class="kvMV">               <b data-chord-name="B" data-chord-index="66" data-chord-scope-id="inline-chord-66" data-chord-original-text="B">B</b>                <b data-chord-name="F#m7" data-chord-index="67" data-chord-scope-id="inline-chord-67" data-chord-original-text="F#m7">F#m7</b>
Eu juro nunca mais olho na sua cara
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="68" data-chord-scope-id="inline-chord-68" data-chord-original-text="A/E">A/E</b>
O problema é que eu beijo de olho fechado
</div><div class="kvMV">    <b data-chord-name="E" data-chord-index="69" data-chord-scope-id="inline-chord-69" data-chord-original-text="E">E</b>
Oh raiva
</div><div class="kvMV">                 <b data-chord-name="B" data-chord-index="70" data-chord-scope-id="inline-chord-70" data-chord-original-text="B">B</b>                   <b data-chord-name="F#m7" data-chord-index="71" data-chord-scope-id="inline-chord-71" data-chord-original-text="F#m7">F#m7</b>
Prometo que sua cama e eu não faz negócio
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="72" data-chord-scope-id="inline-chord-72" data-chord-original-text="A/E">A/E</b>
Mas seu corpo e o meu sempre entra em acordo
</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="73" data-chord-scope-id="inline-chord-73" data-chord-original-text="E">E</b>
Oh ódio

</div><div class="kvMV">[Solo Final]  <b data-chord-name="B" data-chord-index="74" data-chord-scope-id="inline-chord-74" data-chord-original-text="B">B</b>  <b data-chord-name="F#m7" data-chord-index="75" data-chord-scope-id="inline-chord-75" data-chord-original-text="F#m7">F#m7</b>

</div><div class="kvMV"><div class="tabs"><span class="tab">[Tab - Solo Final]
                <b data-chord-name="B" data-chord-index="76" data-chord-scope-id="inline-chord-76" data-chord-original-text="B">B</b>                        <b data-chord-name="F#m7" data-chord-index="77" data-chord-scope-id="inline-chord-77" data-chord-original-text="F#m7">F#m7</b>  
E|------------------------------------------| 
B|--4/5-5-5-5---5/7--7p5-4----2/4--4/5------| 
G|------------6------------6-----------6----| 
D|------------------------------------------| 
A|------------------------------------------| 
E|------------------------------------------| 
</span></div>
</div><div class="kvMV">                             <b data-chord-name="A/E" data-chord-index="78" data-chord-scope-id="inline-chord-78" data-chord-original-text="A/E">A/E</b>
Mas seu corpo e o meu sempre entra em acordo
</div><div class="kvMV">   <b data-chord-name="E" data-chord-index="79" data-chord-scope-id="inline-chord-79" data-chord-original-text="E">E</b>
Oh ódio

</div>`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function AcordoPage() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "https://www.cifraclub.com.br/henrique-e-juliano/acordo/");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="henrique-e-juliano" songSlug="acordo" />
      <FloatingMenu />
    </>
  );
}
