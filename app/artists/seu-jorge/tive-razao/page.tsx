import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/seu-jorge/tive-razao/

const cifra = `Seu Jorge - Tive Razao

Intro 4x:  <b>Em7(9)</b> <b>Dm7(9)</b> <b>G4(7/9)</b> <b>C7M</b> <b>B7(11)</b>

<b>Em7(9)</b>       <b>Dm7(9)</b> <b>G4(7/9)</b>
  Tive razão   posso falar
<b>C7M</b>                <b>B7(11)</b>
   Não foi legal, não pegou bem
<b>Em7(9)</b>              <b>Dm7(9)</b> <b>G4(7/9)</b>
   Que vontade de chorar  dói
<b>C7M</b>           <b>B7(11)</b>
  Em pensar que ela não vem, só dói
<b>Em7(9)</b>                 <b>Dm7(9)</b>        <b>G4(7/9)</b>
  Mas pra mim tá tranquilo, eu vou zoar
                 <b>C7M</b>                       <b>B7(11)</b>
O clima é de partida, vou dar sequência a minha vida
        <b>Em7(9)</b>
E de bobeira é que eu não estou,
     <b>Dm7(9)</b>      <b>G4(7/9)</b>  <b>C7M</b>
E você sabe como é, eu vou
 <b>B7(11)</b>                            <b>Em7(9)</b>
Mas poderei voltar quando você quiser.
 <b>Dm7(9)</b> <b>G4(7/9)</b> <b>C7M</b> <b>B7(11)</b>
ô ô ô ô ô ô ô ô, lá lá lá...

<b>Em7(9)</b>       <b>Dm7(9)</b> <b>G4(7/9)</b>
  Tive razão   posso falar
<b>C7M</b>                <b>B7(11)</b>
   Não foi legal, não pegou bem
<b>Em7(9)</b>              <b>Dm7(9)</b> <b>G4(7/9)</b>
   Que vontade de chorar  dói
<b>C7M</b>           <b>B7(11)</b>
  Em pensar que ela não vem, só dói
<b>Em7(9)</b>                 <b>Dm7(9)</b>        <b>G4(7/9)</b>
  Mas pra mim tá tranquilo, eu vou zoar
                 <b>C7M</b>                       <b>B7(11)</b>
O clima é de partida, vou dar sequência a minha vida
        <b>Em7(9)</b>
E de bobeira é que eu não estou,
     <b>Dm7(9)</b>      <b>G4(7/9)</b>  <b>C7M</b>
E você sabe como é, eu vou
 <b>B7(11)</b>                            <b>Em7(9)</b>
Mas poderei voltar quando você quiser.
 <b>Dm7(9)</b> <b>G4(7/9)</b> <b>C7M</b> <b>B7(11)</b>
ô ô ô ô ô ô ô ô, lá lá lá...`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function TiveRazaoPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/seu-jorge/tive-razao/"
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
