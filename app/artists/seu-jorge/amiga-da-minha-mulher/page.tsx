import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/seu-jorge/amiga-da-minha-mulher/

const cifra = `Seu Jorge - Amiga Da Minha Mulher

[Intro] <b>Dm7</b>  <b>E7/G#</b>  <b>Am</b>
        <b>Dm7</b>  <b>E7/G#</b>  <b>Am</b>
        <b>Dm7</b>  <b>E7/G#</b>  <b>Am</b>
        <b>Dm7</b>  <b>E7/G#</b>  <b>Am</b>

<span class="tablatura">[Tab - Intro]

<span class="cnt">E|-17--17--17---13--13--13---16--16--16---17--17--17--|
B|-17--17--17---13--13--13---17--17--17---17--17--17--|
G|-17--17--17---14--14--14---19--19--19---17--17--17--|
D|----------------------------------------------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

[Primeira Parte]

                         <b>Dm7(9)</b>
Ela é amiga da minha mulher
     <b>E7</b>      <b>Am7(9)</b>
Pois é, pois é
                           <b>Dm7</b>
Mas vive dando em cima de mim
   <b>G7(13)</b>  <b>C7M</b>
Enfim,  enfim
                                 <b>Bm7(5-)</b>
Ainda por cima é uma tremenda gata
     <b>E7</b>                <b>Am7(9)</b>
Pra piorar minha situação
                                   <b>Bm7(5-)</b>
Se fosse mulher feia tava tudo certo
          <b>E7</b>                    <b>Am7(9)</b>
Mulher bonita mexe com meu coração
                                   <b>Bm7(5-)</b>
Se fosse mulher feia tava tudo certo
          <b>E7</b>                    <b>Am7(9)</b>
Mulher bonita mexe com meu coração

[Refrão]

     <b>Dm7(9)</b>     <b>E7</b>                
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não
     <b>Dm7(9)</b>     <b>E7</b>           
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não

[Segunda Parte]

                            <b>Dm7(9)</b>
Minha mulher me perguntou até
     <b>E7</b>      <b>Am7(9)</b>
Qual é, qual é
                            <b>Dm7(9)</b>
Eu respondi que não tô nem aí
    <b>G7(13)</b>  <b>C7M</b>
Menti,  menti
                                 <b>Bm7(5-)</b>
De vez em quando eu fico admirando
   <b>E7</b>                       <b>Am7(9)</b>
É muita areia pro meu caminhão
                                   <b>Bm7(5-)</b>
Se fosse mulher feia tava tudo certo
          <b>E7</b>                    <b>Am7(9)</b>
Mulher bonita mexe com meu coração
                                   <b>Bm7(5-)</b>
Se fosse mulher feia tava tudo certo
          <b>E7</b>                    <b>Am7(9)</b>
Mulher bonita mexe com meu coração

[Refrão]

     <b>Dm7(9)</b>     <b>E7</b>                
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não
     <b>Dm7(9)</b>     <b>E7</b>           
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não

[Terceira Parte]

                        <b>Dm7(9)</b>
O meu cunhado já me avisou
       <b>G7(13)</b>                       <b>C7M</b>
Que se eu der mole ele vai me entregar
   <b>F7M</b>                 <b>Bm7(5-)</b>
A minha sogra me orientou
          <b>E7</b>                      <b>Am7(9)</b>  <b>A7/C#</b>
Que isso não tá certo é melhor parar
   <b>Dm7(9)</b>       <b>G7(13)</b>
Falei ela não quis ouvir
   <b>C7M</b>        <b>F7M</b>
Pedi ela não respeitou
    <b>Bm7(5-)</b>   <b>E7</b>                     <b>Am7(9)</b>  <b>A7/C#</b>
Eu juro a carne é fraca mas nunca rolou
   <b>Dm7</b>          <b>G7(13)</b>
Falei ela não quis ouvir
   <b>C7M</b>        <b>F7M</b>
Pedi ela não respeitou
    <b>Bm7(5-)</b>   <b>E7</b>                     <b>Am7(9)</b>
Eu juro a carne é fraca mas nunca rolou

[Primeira Parte]

                         <b>Dm7(9)</b>
Ela é amiga da minha mulher
     <b>E7</b>      <b>Am7(9)</b>
Pois é, pois é
                           <b>Dm7</b>
Mas vive dando em cima de mim
   <b>G7(13)</b>  <b>C7M</b>
Enfim,  enfim
                                 <b>Bm7(5-)</b>
Ainda por cima é uma tremenda gata
     <b>E7</b>                <b>Am7(9)</b>
Pra piorar minha situação
                                   <b>Bm7(5-)</b>
Se fosse mulher feia tava tudo certo
          <b>E7</b>                    <b>Am7(9)</b>
Mulher bonita mexe com meu coração
                                   <b>Bm7(5-)</b>
Se fosse mulher feia tava tudo certo
          <b>E7</b>                    <b>Am7(9)</b>
Mulher bonita mexe com meu coração

[Refrão]

     <b>Dm7(9)</b>     <b>E7</b>                
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não
     <b>Dm7(9)</b>     <b>E7</b>           
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não

[Segunda Parte]

                            <b>Dm7(9)</b>
Minha mulher me perguntou até
     <b>E7</b>      <b>Am7(9)</b>
Qual é, qual é
                            <b>Dm7(9)</b>
Eu respondi que não tô nem aí
    <b>G7(13)</b>  <b>C7M</b>
Menti,  menti
                                 <b>Bm7(5-)</b>
De vez em quando eu fico admirando
   <b>E7</b>                       <b>Am7(9)</b>
É muita areia pro meu caminhão
                                   <b>Bm7(5-)</b>
Se fosse mulher feia tava tudo certo
          <b>E7</b>                    <b>Am7(9)</b>
Mulher bonita mexe com meu coração
                                   <b>Bm7(5-)</b>
Se fosse mulher feia tava tudo certo
          <b>E7</b>                    <b>Am7(9)</b>
Mulher bonita mexe com meu coração

[Refrão]

     <b>Dm7(9)</b>     <b>E7</b>                
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não
     <b>Dm7(9)</b>     <b>E7</b>           
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não

[Terceira Parte]

                        <b>Dm7(9)</b>
O meu cunhado já me avisou
       <b>G7(13)</b>                       <b>C7M</b>
Que se eu der mole ele vai me entregar
   <b>F7M</b>                 <b>Bm7(5-)</b>
A minha sogra me orientou
          <b>E7</b>                      <b>Am7(9)</b>  <b>A7/C#</b>
Que isso não tá certo é melhor parar
   <b>Dm7(9)</b>       <b>G7(13)</b>
Falei ela não quis ouvir
   <b>C7M</b>        <b>F7M</b>
Pedi ela não respeitou
    <b>Bm7(5-)</b>   <b>E7</b>                     <b>Am7(9)</b>  <b>A7/C#</b>
Eu juro a carne é fraca mas nunca rolou
   <b>Dm7</b>          <b>G7(13)</b>
Falei ela não quis ouvir
   <b>C7M</b>        <b>F7M</b>
Pedi ela não respeitou
    <b>Bm7(5-)</b>   <b>E7</b>                     <b>Am7(9)</b>
Eu juro a carne é fraca mas nunca rolou

[Refrão]

     <b>Dm7(9)</b>     <b>E7</b>                
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não
     <b>Dm7(9)</b>     <b>E7</b>           
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não

     <b>Dm7(9)</b>     <b>E7</b>                
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não
     <b>Dm7(9)</b>     <b>E7</b>           
Não pego, eu pego, não pego
              <b>Am7(9)</b>
Eu pego, não pego, não`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function AmigaDaMinhaMulherPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/seu-jorge/amiga-da-minha-mulher/"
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
