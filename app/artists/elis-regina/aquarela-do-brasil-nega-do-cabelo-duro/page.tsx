import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/elis-regina/aquarela-do-brasil-nega-do-cabelo-duro/#

const cifra = `Elis Regina - Aquarela Do Brasil Nega Do Cabelo Duro

 <b>F#m7(9+)</b>  <b>B7(13)</b>  <b>B7(5+)</b>      <b>F#m7(9+)</b>
Ah! Ouve essas fontes murmurantes
 <b>B7(13)</b>  <b>B7(5+)</b>      <b>F#m7(9+)</b>
Onde eu mato minha sede
<b>B7(13)</b>  <b>B7(5+)</b>  <b>Bm6</b>  <b>F°(13-)</b>  <b>Em6</b>  <b>Eb°(13-)</b>
E onde a lua vem brincar
 <b>Em7</b>  <b>Gm6</b>     <b>F#m7</b>       <b>B7(5+)</b>
Ah! Esse Brasil lindo e trigueiro
                  <b>E7(13)</b>  <b>E7(5+)</b>
É o meu Brasil, brasileiro
 <b>A7(9-)</b>             <b>D6</b>
Terra de samba e pandeiro

   <b>Em7</b>  <b>A7(9-)</b>  <b>D6</b>     <b>Em7</b>
Brasil, pra mim, Brasil
        <b>A7(9-)</b>  <b>D6</b>
Brasil, pra mim

  <b>D6</b>
Nega do cabelo duro
          <b>E7(9)</b>
Qual é o pente que te penteia
           <b>A7(9-)</b>
Qual é o pente que te penteia
           <b>D6</b>
Qual é o pente que te penteia, ô nega

  <b>D6</b>              <b>E7(9)</b>
Teu cabelo está a moda
        <b>Gm6</b>         <b>F#m7(5-)</b>
E o teu corpo bamboleia
 <b>B7(5+)</b>          <b>E7(13)</b>
Minha nega, meu amor
         <b>A7(9)</b>           <b>D6</b>
Qual é o pente que te penteia, ô nega

     <b>Em7</b>  <b>A7(9-)</b>  <b>D6</b>   <b>Em7</b> <b>A7(9-)</b>  <b>D6</b>
Brasil, pra mim, Brasil, pra mim

Brasil`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function AquarelaDoBrasilNegaDoCabeloDuroPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/elis-regina/aquarela-do-brasil-nega-do-cabelo-duro/#"
  );

  return (
    <>
      <CifraDisplay
        title={title || ""}
        cifraData={cifraStructure}
      />
      <FloatingMenu />
    </>
  );
}
