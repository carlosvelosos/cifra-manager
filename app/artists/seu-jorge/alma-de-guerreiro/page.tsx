import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/seu-jorge/alma-de-guerreiro/

const cifra = `Seu Jorge - Alma De Guerreiro

[Intro] <b>Gm</b>  <b>Cm</b>  <b>Dm</b>

 <b>Gm</b>                     <b>Cm</b>
Jorge vem de lá da Capadócia
                  <b>Dm</b>
Montado em seu cavalo
              <b>Gm</b>
Na mão a sua lança

 <b>Gm</b>                     <b>Cm</b>
Defendendo o povo do perigo
                   <b>Dm</b>
Das mazelas do inimigo
                    <b>Gm</b>
Vem trazendo a esperança

 <b>Gm</b>                     <b>Cm</b>
Jorge, nosso povo brasileiro
                 <b>Dm</b>
Tem alma de guerreiro
                <b>Gm</b>
Não cansa de lutar

<b>Gm</b>                         <b>Cm</b>
Enfrentando um dragão por dia
              <b>Dm</b>
Na sua companhia
               <b>Gm</b>
A gente chega lá

                                    <b>Cm</b>         <b>Dm</b>
Olhando para o céu eu sou capaz de ver (Salve Jorge)
     <b>Gm</b>
Na lua
                                   <b>Cm</b>          <b>Dm</b>
Tropeçando, levantando sempre com você (Salve Jorge)
     <b>Gm</b>
Na rua
                                    <b>Cm</b>         <b>Dm</b>
Olhando para o céu eu sou capaz de ver (Salve Jorge)
     <b>Gm</b>
Na lua
                                   <b>Cm</b>          <b>Dm</b>
Tropeçando, levantando sempre com você (Salve Jorge)
     <b>Gm</b>
Na rua

[Interlúdio] <b>Gm</b>  <b>Cm</b>  <b>Dm</b>

 <b>Gm</b>                     <b>Cm</b>
Jorge vem de lá da Capadócia
                  <b>Dm</b>
Montado em seu cavalo
              <b>Gm</b>
Na mão a sua lança

 <b>Gm</b>                     <b>Cm</b>
Defendendo o povo do perigo
                   <b>Dm</b>
Das mazelas do inimigo
                    <b>Gm</b>
Vem trazendo a esperança

 <b>Gm</b>                     <b>Cm</b>
Jorge, nosso povo brasileiro
                 <b>Dm</b>
Tem alma de guerreiro
                <b>Gm</b>
Não cansa de lutar

<b>Gm</b>                         <b>Cm</b>
Enfrentando um dragão por dia
              <b>Dm</b>
Na sua companhia
               <b>Gm</b>
A gente chega lá

                                    <b>Cm</b>         <b>Dm</b>
Olhando para o céu eu sou capaz de ver (Salve Jorge)
     <b>Gm</b>
Na lua
                                   <b>Cm</b>          <b>Dm</b>
Tropeçando, levantando sempre com você (Salve Jorge)
     <b>Gm</b>
Na rua
                                    <b>Cm</b>         <b>Dm</b>
Olhando para o céu eu sou capaz de ver (Salve Jorge)
     <b>Gm</b>
Na lua
                                   <b>Cm</b>          <b>Dm</b>
Tropeçando, levantando sempre com você (Salve Jorge)
     <b>Gm</b>
Na rua`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function AlmaDeGuerreiroPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/seu-jorge/alma-de-guerreiro/"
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
