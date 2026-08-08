import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/art-popular/gandaia-64559/

const cifra = `Art Popular - Gandaia 64559

[Intro] <b>Em</b>  <b>B7</b>

   <b>Em</b>                <b>D7</b>                      <b>C7</b>
Noite lua cheia sacudindo a poeira solta o bicho desse samba
       <b>B7</b>               <b>Em</b>
Vou cantando até o dia amanhecer sem ter vc vou
   <b>D7</b>                 <b>C7</b>                      <b>B7</b>
Sambando pra viver louco, doido, cego pra te ver, eu quero
           <b>Em</b>              <b>C7</b> <b>B7</b>   <b>Em</b>        <b>C7</b> <b>B7</b>
Ver você no samba na quarta-feira, sambatuque e zoeira só
<b>C</b> <b>C7</b> <b>B7</b>
Laiá
<b>Em</b>              <b>C7</b> <b>B7</b>   <b>Em</b>        <b>C7</b> <b>B7</b>
Você no samba na quarta-feira, sambatuque e zoeira só
<b>C</b> <b>B7</b> <b>Em</b>
Laiá
      <b>B7</b>                        <b>Em</b>
Na gandaia uma cerva gelada desmaia
                         <b>B7</b>
Me liguei no bordado da saia                BIS
                                 <b>Em</b>
Nem consigo tomara que caia na gandaia
       <b>B7</b>                   <b>Em</b>                   <b>B7</b>
La la ia la la la ia la la ia la la ia la la la ia la la ia
        <b>Em</b>
La la ia la la ia la la ia la la ia la`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function Gandaia64559Page() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/art-popular/gandaia-64559/"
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
