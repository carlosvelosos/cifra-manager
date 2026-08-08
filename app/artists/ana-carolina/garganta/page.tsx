import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/ana-carolina/garganta/

const cifra = `Ana Carolina - Garganta

[Intro] <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 
        <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 
        <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 
        <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 
        <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 

[Primera Parte]

<b>Gm</b>                         <b>Eb7</b> 
   Minha garganta estranha     
  <b>D7</b>           <b>Gm</b>
Quando não te vejo   
             <b>Eb7</b>       <b>D7</b>
Me vem um desejo doido    de gritar

<b>Gm</b>                   <b>Eb7</b>  
   Minha garganta arranha 
        <b>D7</b>
A tinta    e os azulejos
<b>Gm</b>                      <b>Eb7</b>   
   Do teu quarto, da cozinha
    <b>D7</b>
Da sala de estar 

<b>Gm</b>                   <b>Eb7</b>  
   Minha garganta arranha 
        <b>D7</b>
A tinta    e os azulejos
<b>Gm</b>                      <b>Eb7</b>   
   Do teu quarto, da cozinha
    <b>D7</b>
Da sala de estar 

[Segunda Parte]

<b>Gm</b>             <b>Cm7(9)</b>     <b>F7</b>      <b>Bb7M</b>
   Venho madrugada perturbar teu sono
                 <b>D7(9-)</b>
Como um cão sem dono me ponho a ladrar
<b>Gm</b>      <b>Gm/F#</b>         <b>Gm/F</b>   
   Atravesso o travesseiro
      <b>Em7(5-)</b>    <b>Eb7M</b>
Te reviro pelo avesso
                  <b>D7</b>
Tua cabeça enlouqueço, faço ela rodar
<b>Gm</b>                    <b>Eb7</b>   
   Atravesso o travesseiro
      <b>D7</b>         <b>Gm</b>
Te reviro pelo avesso 
                  <b>Eb7</b>         <b>D7</b>
Tua cabeça enlouqueço, faço ela rodar

[Terceira Parte]

<b>Gm</b>                  <b>Cm7(9)</b>   
   Sei que não sou santa
          <b>F7</b>          <b>Bb7M</b>
As vezes vou na cara dura
                     <b>D7(9-)</b>
As vezes ajo com candura 

Pra te conquistar

<b>Gm</b>      <b>Gm/F#</b>    <b>Gm/F</b> 
   Mas não sou beata
      <b>Em7(5-)</b>    <b>Eb7M</b> 
Me criei na  rua
                     <b>D7</b>
E não mudo minha postura 

Só pra te agradar

<b>Gm</b>               <b>Eb7</b>  
   Mas não sou beata
      <b>D7</b>
Me criei na rua
<b>Gm</b>                   <b>Eb7</b> 
E não mudo minha postura 
     <b>D7</b>
Só pra te agradar

[Quarta Parte]

<b>Gm</b>                    <b>Cm7(9)</b> 
   Vim parar nessa cidade 
        <b>F7</b>            <b>Bb7M</b>
Por força das circunstâncias
                   <b>D7(9-)</b>
Sou assim desde criança
                   <b>Gm</b>
Me criei meio sem lar

[Ponte]

<b>Gm/F#</b>       <b>Gm/F</b>      <b>Em7(5-)</b>  <b>Eb7M</b>
      Aprendi a me virar    sozinha
                     <b>D7</b>
E se eu tô te dando linha

É pra depois te, ah

<b>Gm</b>       <b>Eb7</b>       <b>D7</b>    <b>Gm</b>
   Aprendi a me virar sozinha
                     <b>Eb7</b>  
E se eu tô te dando linha 
       <b>D7</b>
É pra depois te abandonar

<b>Gm</b>       <b>Eb7</b>       <b>D7</b>    <b>Gm</b>
   Aprendi a me virar sozinha
                     <b>Eb7</b>  
E se eu tô te dando linha 
       <b>D7</b>
É pra depois te abandonar

<b>Gm</b>       <b>Eb7</b>       <b>D7</b>    <b>Gm</b>
   Aprendi a me virar sozinha
                     <b>Eb7</b>  
E se eu tô te dando linha 
       <b>D7</b>
É pra depois te abandonar

[Interlúdio] <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 
             <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  
             <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 
             <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 
             <b>Gm</b>  <b>F7</b>  <b>Gm</b>  <b>F7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b>
             <b>Gm</b>  <b>F7</b>  <b>Gm</b>  <b>F7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 
             <b>Gm</b>  <b>F7</b>  <b>Gm</b>  <b>F7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b>  
             <b>Gm</b>  <b>F7</b>  <b>Gm</b>  <b>F7</b>  <b>Gm</b>  <b>Eb7</b>  <b>D7</b> 

[Final]

<b>Gm</b>       <b>Eb7</b>       <b>D7</b>    <b>Gm</b>
   Aprendi a me virar sozinha
                     <b>Eb7</b>  
E se eu tô te dando linha 
       <b>D7</b>
É pra depois te abandonar

<b>Gm</b>       <b>Eb7</b>       <b>D7</b>    <b>Gm</b>
   Aprendi a me virar sozinha
                     <b>Eb7</b>  
E se eu tô te dando linha 
       <b>D7</b>              <b>Eb</b>  <b>Gm</b> 
É pra depois te abandonar`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function GargantaPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/ana-carolina/garganta/"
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
