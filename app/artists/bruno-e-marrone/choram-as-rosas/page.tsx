import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/bruno-e-marrone/choram-as-rosas/

const cifra = `Bruno E Marrone - Choram As Rosas

[Intro] <b>G</b>  <b>D</b>  <b>Em</b>  
        <b>C9</b>  <b>G</b>  <b>D</b>  <b>Em</b>

<span class="tablatura">[Tab - Intro]

   <b>G</b>      <b>D</b>      <b>Em</b>     <b>C9</b>
<span class="cnt">E|-3------2------0------3-------------------|
B|-3------3------0------3-------------------|
G|-0------2------0------0-------------------|
D|-0------0------2------2-------------------|
A|-2--0-2--------2--0-2-3-3-3-3-3-2-0h2p0---|
E|-3---------3-2-0--------------------------|</span></span>

<span class="tablatura">   <b>G</b>      <b>D</b>      <b>Em</b>
<span class="cnt">E|-3------2------0------2-3-0---------------|
B|-3------3------0------3-3-3---------------|
G|-0------2------0------0-0-0---------------|
D|-0------0------2------0-0-0---------------|
A|-2--0-2--------2--0-2-3-3-3---------------|
E|-3---------3-2-0--------------------------|</span></span>

[Primeira Parte]

<span class="tablatura">[Dedilhado - Primeira Parte]

Parte 1 de 2
   <b>G</b>                <b>D/F#</b>
<span class="cnt">E|------------------------------------------|
B|---------3----------------3---------------|
G|-----0-------0--------2-------2-----------|
D|---0---0---0---0----0---0---0---0---------|
A|------------------------------------------|
E|-3----------------2-----------------------|</span></span>

<span class="tablatura">Parte 2 de 2
   <b>C9</b>               <b>G</b>
<span class="cnt">E|------------------------------------------|
B|---------3----------------3---------------|
G|-----0-------0--------0-------0-----------|
D|---2---2---2---2----0---0---0---0---------|
A|-3----------------------------------------|
E|------------------3-----------------------|</span></span>

<b>G</b>            <b>D/F#</b>
  Choram as rosas
        <b>C9</b>                          
Seu perfume agora 
                  <b>G</b>
Se transforma em lágrimas
                    <b>D/F#</b>  <b>C9</b>
Eu me sinto tão perdi____do
           <b>G</b>
Choram as rosas

            <b>D/F#</b>
Chora minha alma
         <b>C9</b>                   <b>G</b>
Como um pássaro de asas machucadas
                       <b>D/F#</b>  <b>C9</b>
Nos meus sonhos te procu____ro
            <b>G</b>
Chora minha alma

[Pré-Refrão]

<b>C9</b>                 <b>Em</b>       <b>D</b>
   Lágrimas que invade meu coração
<b>C9</b>             <b>G</b>        <b>D</b>
   Lágrimas palavras da alma
 <b>C9</b>         <b>Em</b>       <b>D</b>         <b>C9</b>
Lágrimas a pura linguagem do amor

[Refrão]

<b>G</b>            <b>D</b>
  Choram as rosas
<b>Em</b>              <b>C9</b>
   Porque não quero estar aqui
<b>G</b>             <b>D</b>
  Sem seu perfume
<b>C9</b>               <b>Am</b>      <b>D</b>     <b>G</b>
   Porque já sei    que te perdi
                <b>Bm</b>   <b>C9</b>
E entre outras coi__sas
              <b>G</b>  <b>D/F#</b>  <b>C9</b>
Eu choro por ti

[Segunda Parte]

<b>G</b>             <b>D/F#</b>
  Falta seu cheiro
        <b>C9</b>                        <b>G</b>
Que eu sentia quando você me abraçava

Sem teu corpo
         <b>D/F#</b>
Sem teu beijo
<b>C9</b>              <b>G</b>
   Tudo é sem graça

[Pré-Refrão]

<b>C9</b>                 <b>Em</b>       <b>D</b>
   Lágrimas que invade meu coração
<b>C9</b>             <b>G</b>        <b>D</b>
   Lágrimas palavras da alma
 <b>C9</b>         <b>Em</b>       <b>D</b>         <b>C9</b>
Lágrimas a pura linguagem do amor

[Refrão Final]

<b>G</b>            <b>D</b>
  Choram as rosas
<b>Em</b>              <b>C9</b>
   Porque não quero estar aqui
<b>G</b>             <b>D</b>
  Sem seu perfume
<b>C9</b>               <b>Am</b>      <b>D</b>     <b>G</b>
   Porque já sei    que te perdi
                <b>Bm</b>   <b>C9</b>
E entre outras coi__sas
              <b>G</b>  <b>D</b>  <b>Em</b>  <b>C9</b>
Eu choro por ti

<b>G</b>            <b>D</b>
  Choram as rosas
<b>Em</b>              <b>C9</b>
   Porque não quero estar aqui
<b>G</b>             <b>D</b>
  Sem seu perfume
<b>C9</b>               <b>Am</b>      <b>D</b>     <b>G</b>
   Porque já sei    que te perdi
                <b>Bm</b>   <b>C9</b>
E entre outras coi__sas
              <b>G</b>
Eu choro por ti

( <b>D</b>  <b>Em</b>  <b>C9</b> ) 
( <b>G</b>  <b>D</b>  <b>Em</b> )`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function ChoramAsRosasPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/bruno-e-marrone/choram-as-rosas/"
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
