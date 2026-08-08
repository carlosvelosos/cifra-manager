import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/bruno-e-marrone/a-dama-de-vermelho/

const cifra = `Bruno E Marrone - A Dama De Vermelho

[Intro] <b>C</b>  <b>F</b>  <b>Dm</b>
        <b>Gm</b>  <b>C</b>  <b>F</b>

[Primeira Parte]

    <b>F</b>               <b>Am</b>
Garçom olhe pelo espelho
              <b>Bb</b>
A dama de vermelho
                 <b>C</b>
Que vai se levantar
 <b>C7</b>                <b>Bb</b>
Note que até a orquestra
              <b>C</b>
Fica toda em festa
            <b>C7</b>          <b>F</b>
Quando ela sai para dançar

                       <b>Am</b>
Esta dama já me pertenceu
                <b>Bb</b>
E o culpado fui eu
             <b>Am</b>  <b>Gm</b>
Da separação
       <b>C</b>        <b>F</b>
Hoje choro de ciúmes
  <b>Dm</b>             <b>Gm</b>
Ciúme até do perfume
         <b>C</b>          <b>F</b>
Que ela deixa no salão

[Refrão]

         <b>Gm</b>  <b>C</b>
Garçom amigo
                       <b>F</b>   <b>Dm</b>
Apague a luz da minha mesa
                      <b>Gm</b>  <b>C</b>
Eu não quero que ela note
                  <b>F</b>   
Em mim tanta tristeza
       <b>Dm</b>          <b>Gm</b>  <b>C</b>
Traga mais uma garrafa
                <b>F</b>     <b>Dm</b>
Hoje vou embriagar-me
                       <b>Gm</b>  <b>C7</b>
Quero dormir para não ver
                    <b>F</b>   <b>Bb</b>  <b>F</b>
Outro homem te abraçar

( <b>C</b>  <b>F</b>  <b>Dm</b> )
( <b>Gm</b>  <b>C</b>  <b>F</b> )

[Primeira Parte]

    <b>F</b>               <b>Am</b>
Garçom olhe pelo espelho
              <b>Bb</b>
A dama de vermelho
                 <b>C</b>
Que vai se levantar
 <b>C7</b>                <b>Bb</b>
Note que até a orquestra
              <b>C</b>
Fica toda em festa
            <b>C7</b>          <b>F</b>
Quando ela sai para dançar

                       <b>Am</b>
Esta dama já me pertenceu
                <b>Bb</b>
E o culpado fui eu
             <b>Am</b>  <b>Gm</b>
Da separação
       <b>C</b>        <b>F</b>
Hoje choro de ciúmes
  <b>Dm</b>             <b>Gm</b>
Ciúme até do perfume
         <b>C</b>          <b>F</b>
Que ela deixa no salão

[Refrão]

         <b>Gm</b>   <b>C</b>
Garçom amigo
                       <b>F</b>   <b>Dm</b>
Apague a luz da minha mesa
                      <b>Gm</b>  <b>C</b>
Eu não quero que ela note
                  <b>F</b>   <b>Dm</b>
Em mim tanta tristeza
                   <b>Gm</b>  <b>C</b>
Traga mais uma garrafa
                <b>F</b>     <b>Dm</b>
Hoje vou embriagar-me
                       <b>Gm</b>  <b>C7</b>
Quero dormir para não ver
                    <b>F</b>   <b>Bb</b>  <b>F</b>
Outro homem te abraçar`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function ADamaDeVermelhoPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/bruno-e-marrone/a-dama-de-vermelho/"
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
