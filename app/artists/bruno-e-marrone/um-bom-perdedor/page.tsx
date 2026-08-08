import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/bruno-e-marrone/um-bom-perdedor/

const cifra = `Bruno E Marrone - Um Bom Perdedor

[Intro] <b>C</b>  <b>Fm6(9)</b>  <b>C</b>  <b>Fm6(9)</b>

<span class="tablatura">[Tab - Intro]

   <b>C</b>          <b>Fm6(9)</b>  <b>C</b>          <b>Fm6(9)</b>
<span class="cnt">E|------------3--1---------------3--1-----------------|
B|-------1----3----3--------1----3----3---------------|
G|-----0------1-----------0------1--------------------|
D|---2--------3---------2--------3--------------------|
A|-3------------------3-------------------------------|
E|----------------------------------------------------|</span></span>

[Primeira Parte]

<b>Am</b>               <b>Dm</b>             <b>G</b>
   Sei que você pensa em me deixar
  <b>C</b>               <b>F</b>    <b>D7/F#</b>         <b>G</b>
E eu não vou impedir, siga a sua estrela
         <b>Am</b>               <b>Dm</b>     
Em todo caso eu digo que ficarei 
   <b>G</b>                <b>C</b>
Aqui neste mesmo lugar
         <b>F</b>                  <b>Dm</b>  
Se quem vai pode um dia voltar 
         <b>E</b>      <b>E4</b>  <b>E</b>
Então esperarei

             <b>Am</b>               <b>Dm</b>
E quando alguém conquistar o seu amor
 <b>G</b>                   <b>E</b>
Não serei mais quem hoje eu sou

<b>Am</b>               <b>Dm</b>  
Acho que sei perder 
<b>G</b>                <b>C</b>   <b>Fm6(9)</b>  <b>C</b>  <b>Fm6(9)</b>
Acho que sei perder

[Segunda Parte]

<b>Am</b>              <b>Dm</b>         <b>G</b>  
   Já não é preciso disfarçar 
       <b>C</b>                 <b>F</b>
Essas lágrimas estão de mais
      <b>D7/F#</b>     <b>G</b>
Se é hora de ir então vai

        <b>Am</b>                  <b>Dm</b>          
Sim é claro eu esperava te convencer 
       <b>G</b>                    <b>C</b>   
Mas é bom deixar a água correr
         <b>F</b>         
O que importa agora
      <b>Dm</b>                <b>E</b>         <b>E4</b>  <b>E</b>
As palavras que eu não pude dizer
        <b>Am</b>                 <b>Dm</b>
E se o vento hoje sopra a seu favor
<b>G</b>             <b>E</b>        
Eu não guardarei rancor

[Refrão]

<b>F</b>  <b>G</b>                <b>C</b>  <b>G/B</b>
   Acho que sei perder 
         <b>Am</b>     <b>Am/G</b>   <b>Dm</b>  <b>Dm/C</b>
E não será a primeira vez
 <b>Bb</b>       <b>Am</b>     <b>Gm</b>   <b>C7</b>      <b>F</b>
Hoje é você amanhã será quem for, for

 <b>G</b>                 <b>C</b>  <b>G/B</b>
Serei um bom perdedor
       <b>Am</b>        <b>Am/G</b>  <b>Dm</b>  <b>Dm/C</b> 
E meu mundo não vai mudar
  <b>Bb</b>        <b>Am</b>   <b>Gm</b>   <b>C7</b>    <b>F</b>  
Até que alguém ocupe seu lugar

( <b>G</b>  <b>C</b>  <b>G/B</b>  <b>Am</b>  <b>Am/G</b> )
( <b>Dm</b>  <b>Dm/C</b>  <b>Bb</b>  <b>Am</b> )
( <b>Gm</b>  <b>C7</b>  <b>F</b>  <b>C</b> )

[Segunda Parte]

        <b>Am</b>                  <b>Dm</b>          
Sim é claro eu esperava te convencer 
       <b>G</b>                    <b>C</b>   
Mas é bom deixar a água correr
         <b>F</b>         
O que importa agora
      <b>Dm</b>                <b>E</b>         <b>E4</b>  <b>E</b>
As palavras que eu não pude dizer
        <b>Am</b>                 <b>Dm</b>
E se o vento hoje sopra a seu favor
<b>G</b>             <b>E</b>        
Eu não guardarei rancor

[Refrão]

<b>F</b>  <b>G</b>                <b>C</b>  <b>G/B</b>
   Acho que sei perder 
         <b>Am</b>     <b>Am/G</b>   <b>Dm</b>  <b>Dm/C</b>
E não será a primeira vez
 <b>Bb</b>       <b>Am</b>     <b>Gm</b>   <b>C7</b>      <b>F</b>
Hoje é você amanhã será quem for, for

 <b>G</b>                 <b>C</b>  <b>G/B</b>
Serei um bom perdedor
       <b>Am</b>        <b>Am/G</b>  <b>Dm</b>  <b>Dm/C</b> 
E meu mundo não vai mudar
  <b>Bb</b>        <b>Am</b>   <b>Gm</b>   <b>C7</b>    <b>F</b>  
Até que alguém ocupe seu lugar

( <b>G</b>  <b>C</b>  <b>G/B</b>  <b>Am</b>  <b>Am/G</b>  <b>F</b> )

   <b>G</b>               <b>C</b>  <b>G/B</b>
Serei um bom perdedor
       <b>Am</b>        <b>Am/G</b>  <b>Dm</b>  <b>Dm/C</b>
E meu mundo não vai mudar
<b>Bb</b>          <b>Am</b>   <b>Gm</b>   <b>C7</b>    <b>F</b>  <b>G</b>  <b>C</b>  <b>G/B</b> 
Até que alguém ocupe seu lugar

[Primeira Parte]

 <b>Am</b>           <b>Dm</b>             <b>G</b>
Sei que você pensa em me deixar
  <b>C</b>               <b>F</b>    <b>D/F#</b>          <b>G</b>
E eu não vou impedir, siga a sua estrela`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function UmBomPerdedorPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/bruno-e-marrone/um-bom-perdedor/"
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
