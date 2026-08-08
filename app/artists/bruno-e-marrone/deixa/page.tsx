import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/bruno-e-marrone/deixa/

const cifra = `Bruno E Marrone - Deixa

[Intro] <b>G</b>  <b>D/F#</b>  <b>C9</b>  <b>G</b>

<span class="tablatura">[Tab - Intro]

Parte 1 de 2
<span class="cnt">E|-------------3---2--------------0-------------------|
B|---------3-----------3----------3-------------------|
G|-----0-------------------0------0-------------------|
D|--0--------------------------0--2-------------------|
A|--------------------------------3-------------------|
E|----------------------------------------------------|</span></span>

Parte 2 de 2
    <b>G</b>         <b>D/F#</b>       <b>C9</b>        <b>G</b>
<span class="tablatura"><span class="cnt">E|-/7--7b8r7------7b8r7-------------------------------|
B|------------10---------8---10-8--10/12~-12/10~------|
G|----------------------------------------------------|
D|----------------------------------------------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

[Primeira Parte] 

<b>G</b>                 <b>D/F#</b>
  Deixa, eu pelo menos falar de nós
          <b>C9</b>
Por um minuto ouvir tua voz
             <b>G</b>        ( <b>F</b>  <b>C</b> )
Nem precisa me perdoar

 <b>G</b>               <b>D/F#</b>
Sabe, ja não consigo entender
          <b>C9</b>
Se quem amou pra valer
               <b>G</b>
Diz que agora tanto faz
        <b>D/F#</b>
Que já não me quer mais
           <b>C</b>           
E diz que nunca, nunca

[Refrão] 

 <b>G</b>
Vai me ligar
                            <b>D/F#</b>
Na hora que a saudade a vontade apertar
                               <b>C9</b>
Na busca incessante de outro amor encontrar
                   <b>Cm</b>
Tentando achar a saída

  <b>G</b>
Quero esquecer
                        <b>D/F#</b>
Como se fosse fácil apagar tudo assim
                            <b>C</b>          <b>Cm</b>
Matando nossa história a metade de mim 

Deixa

[Interlúdio] <b>G</b>  <b>D/F#</b>  <b>C9</b>  <b>G</b>

[Tab - Interlúdio]

    <b>G</b>         <b>D/F#</b>       <b>C9</b>        <b>G</b>
<span class="tablatura"><span class="cnt">E|-/7--7b8r7------7b8r7-------------------12----------|
B|------------10---------8---10-8--10/12~----10~------|
G|----------------------------------------------------|
D|----------------------------------------------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

[Primeira Parte] 

<b>G</b>                 <b>D/F#</b>
  Deixa, eu pelo menos falar de nós
          <b>C9</b>
Por um minuto ouvir tua voz
             <b>G</b>        ( <b>F</b>  <b>C</b> )
Nem precisa me perdoar

 <b>G</b>               <b>D/F#</b>
Sabe, ja não consigo entender
          <b>C9</b>
Se quem amou pra valer
               <b>G</b>
Diz que agora tanto faz
        <b>D/F#</b>
Que já não me quer mais
           <b>C</b>           
E diz que nunca, nunca

[Refrão] 

 <b>G</b>
Vai me ligar
                            <b>D/F#</b>
Na hora que a saudade a vontade apertar
                               <b>C9</b>
Na busca incessante de outro amor encontrar
                   <b>Cm</b>
Tentando achar a saída

  <b>G</b>
Quero esquecer
                        <b>D/F#</b>
Como se fosse fácil apagar tudo assim
                            <b>C</b>  
Matando nossa história a metade de mim 

[Solo] <b>A</b>  <b>E/G#</b>  <b>D</b>  <b>Dm</b>  <b>F#</b> 

[Tab - Solo]

Parte 1 de 2
   <b>A</b>                       <b>E/G#</b>               <b>D</b>
<span class="tablatura"><span class="cnt">E|-----------------------------------------12-12b14---|
B|-12b14-12b14-12b15r12p10-12-12~----14-15------------|
G|----------------------------------------------------|
D|----------------------------------------------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

Parte 2 de 2
                                      <b>Dm</b>          <b>F#</b>
<span class="tablatura"><span class="cnt">E|-14r12p10-12b14---12b14-12b14-12b14-15b17-15b17-15~-|
B|----------------------------------------------------|
G|----------------------------------------------------|
D|----------------------------------------------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

[Refrão] 

<span class="tablatura">[Tab - Riff]

<span class="cnt">E|----------------------------------------------------|
B|----------------------------------------------------|
G|----------------------------------------------------|
D|-------------------2--------------------------------|
A|-------------2-4-6----------------------------------|
E|-0--2--3--5-----------------------------------------|</span></span>

 <b>B</b>
Vai me ligar
                            <b>F#/A#</b>
Na hora que a saudade a vontade apertar
                               <b>E</b> 
Na busca incessante de outro amor encontrar
                   [Riff]
Tentando achar a saída

  <b>B</b>
Quero esquecer
                        <b>F#/A#</b>
Como se fosse fácil apagar tudo assim
                            <b>E</b>          <b>Em</b>
Matando nossa história a metade de mim

      <b>B</b>
Ooh! Deixa
         <b>F#/A#</b>
Oh, oh! Deixa
           <b>E</b>    <b>B</b>
Hum, hum, hum! Deixa`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function DeixaPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/bruno-e-marrone/deixa/"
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
