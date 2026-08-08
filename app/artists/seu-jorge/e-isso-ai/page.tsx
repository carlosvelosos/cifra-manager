import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/seu-jorge/e-isso-ai/

const cifra = `Seu Jorge - E Isso Ai

[Intro] <b>G9</b>

        <b>G9</b>
É isso aí
             <b>D/F#</b>  <b>C9</b>
Como a gente achou    que ia ser
            <b>D</b>         <b>D4</b>  <b>D</b>  
A vida tão simples é boa
<b>C9</b>        <b>G9</b>
   Quase sempre
É isso aí
                 <b>D/F#</b>  <b>C9</b>
Os passos vão pelas  ruas
                    <b>D</b>  <b>D4</b>  <b>D</b>
Ninguém reparou na lua
                    <b>Em7</b>
A vida sempre continua

[Refrão]

              <b>C9</b>
Eu não sei parar de te olhar
              <b>Em7</b>
Eu não sei parar de te olhar
           <b>C9</b>
Não vou parar de te olhar
    <b>G/B</b>    <b>Am7</b>
Eu não me canso de olhar
           <b>C9</b>  <b>D</b>
Não sei parar 
         <b>C9</b>  <b>G9</b>
De te olhar

[Segunda Parte]

        <b>G9</b>
É isso aí
                 <b>D/F#</b>  <b>C9</b>
Há quem acredita em milagres
                     <b>D</b>  <b>D4</b>  <b>D</b>
Há quem cometa maldades 
<b>C9</b>             
   Há quem não saiba dizer 
      <b>G9</b>
A verdade

É isso aí
             <b>D/F#</b>  <b>C9</b>
Um vendedor de   flores
             <b>D</b>
Ensina seus filhos
                  <b>Em7</b>
A escolher seus amores

[Refrão]

              <b>C9</b>
Eu não sei parar de te olhar
              <b>Em7</b>
Eu não sei parar de te olhar
           <b>C9</b>
Não vou parar de te olhar
    <b>G/B</b>    <b>Am7</b>
Eu não me canso de olhar
           <b>C9</b>  <b>D</b>
Não vou parar 
         <b>C9</b>  <b>G9</b>  <b>D/F#</b>
De te olhar

( <b>Em7</b>  <b>C9</b>  <b>G/B</b>  <b>Am7</b> )
( <b>G/B</b>  <b>C9</b>  <b>D</b>  <b>G</b> )

[Segunda Parte]

        <b>G9</b>
É isso aí
                 <b>D/F#</b>  <b>C9</b>
Há quem acredita em milagres
                     <b>D</b>  <b>D4</b>  <b>D</b>
Há quem cometa maldades 
<b>C9</b>             
   Há quem não saiba dizer 
      <b>G9</b>
A verdade

É isso aí
             <b>D/F#</b>  <b>C9</b>
Um vendedor de   flores
             <b>D</b>  <b>D4</b>  <b>D</b>
Ensina seus filhos
                  <b>Em7</b>
A escolher seus amores

[Refrão]

              <b>C9</b>
Eu não sei parar de te olhar
              <b>Em7</b>
Eu não sei parar de te olhar
           <b>C9</b>
Não vou parar de te olhar
    <b>G/B</b>    <b>Am7</b>
Eu não me canso de olhar
 <b>G/B</b>       <b>C9</b>  <b>D</b>
Não vou parar 
         <b>C9</b>  <b>G9</b>
De te olhar`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function EIssoAiPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/seu-jorge/e-isso-ai/"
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
