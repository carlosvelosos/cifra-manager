import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/bruno-e-marrone/programa-de-fim-de-semana/

const cifra = `Bruno E Marrone - Programa De Fim De Semana

[Intro] <b>C</b>  <b>G</b>  <b>Am</b>
        <b>Em</b>  <b>F</b>  <b>G7</b>
        <b>C</b>  <b>B</b>  <b>C</b>  <b>G</b>



<span class="tablatura">   <b>C</b>                  <b>G</b>               <b>Am</b>              <b>Em</b>             <b>F</b>
<span class="cnt">E|--0-----------------------------------------------------------------------------|
B|--1----555--6--6/8----------5--5/6----------------------------------------------|
G|--0-----------------7--777----------5--555--7--7/9--9--7--------------10--9--7--|
D|--2-------------------------------------------------------9/10--9--7--9---7--5--|
A|--3-----------------------------------------------------------------------------|
E|--------------------------------------------------------------------------------|</span></span>

<span class="tablatura">   <b>G</b>     <b>C</b>     <b>G</b>
<span class="cnt">E|----------------------|
B|----------------------|
G|--5--4--5----0--2--4--|
D|--5--5--5-------------|
A|----------------------|
E|----------------------|</span></span>

        <b>C</b>                  <b>F</b>                 <b>C</b>
Não me deixe fora da sua agenda do fim de semana
                                    <b>G</b>
Não esconda, telefona, não fuja de mim
   <b>Am</b>                  <b>Em</b>
Invente uma desculpa pro seus pais
            <b>F</b>                    <b>C</b>
Que vai na casa de uma amiga ou coisa assim
     <b>D7</b>                                   <b>G</b>
Que eu já pensei num programa pra gente sair

             <b>Am</b>                <b>Em</b>
Entre um sorvete e outro, um beijo na mão
 <b>F</b>               <b>C</b>
E eu no seu coração
    <b>Am</b>                    <b>Em</b>
Já tenho as entradas de uma matinê
     <b>F</b>                <b>G</b>   <b>G7</b>
Que eu quero ver com você

                     <b>C</b>            <b>G</b>             <b>Am</b>
E quando a noite chegar, a gente vai a outro lugar
           <b>Em</b>          <b>F</b>
Matar o desejo de se amar
     <b>D7</b>           <b>G</b>              <b>G7</b>
Felicidade outra vez volta a sorrir
                 <b>C</b>           <b>G</b>           <b>Am</b>
Diga que vai dormir na sua amiga, é natural
            <b>Em</b>              <b>F</b>
E que seus pais não leve a mal
            <b>G7</b>           <b>C</b>
Eu quero é ter você pra mim

( <b>C</b>  <b>G</b>  <b>Am</b> )
( <b>Em</b>  <b>F</b>  <b>G7</b> )
( <b>C</b>  <b>B</b>  <b>C</b>  <b>A</b> )

           <b>D</b>                  <b>G</b>                 <b>D</b>
Não me deixe fora da sua agenda do fim de semana
                                    <b>A</b>
Não esconda, telefona, não fuja de mim
   <b>Bm</b>                  <b>F#m</b>
Invente uma desculpa pro seus pais
            <b>G</b>                    <b>D</b>
Que vai na casa de uma amiga ou coisa assim
     <b>E7</b>                                   <b>A</b>
Que eu já pensei num programa pra gente sair

             <b>Bm</b>               <b>F#m</b>
Entre um sorvete e outro, um beijo na mão
 <b>G</b>               <b>D</b>
E eu no seu coração
    <b>Bm</b>                    <b>F#m</b>
Já tenho as entradas de uma matinê
     <b>G</b>                <b>A</b>   <b>A7</b>
Que eu quero ver com você

                     <b>D</b>            <b>A</b>             <b>Bm</b>
E quando a noite chegar, a gente vai a outro lugar
           <b>F#m</b>          <b>G</b>
Matar o desejo de se amar
     <b>E7</b>           <b>A</b>              <b>A7</b>
Felicidade outra vez volta a sorrir
                 <b>D</b>           <b>A</b>           <b>Bm</b>
Diga que vai dormir na sua amiga, é natural
            <b>F#m</b>              <b>G</b>
E que seus pais não leve a mal
            <b>A7</b>           <b>D</b>
Eu quero é ter você pra mim

                     <b>D</b>            <b>A</b>             <b>Bm</b>
E quando a noite chegar, a gente vai a outro lugar
           <b>F#m</b>          <b>G</b>
Matar o desejo de se amar
     <b>E7</b>           <b>A</b>              <b>A7</b>
Felicidade outra vez volta a sorrir
                 <b>D</b>           <b>A</b>           <b>Bm</b>
Diga que vai dormir na sua amiga, é natural
            <b>F#m</b>              <b>G</b>
E que seus pais não leve a mal
            <b>A7</b>           <b>D</b>
Eu quero é ter você pra mim

  <b>D</b>      <b>Bm</b>           <b>G</b>
Aqui, assim, pra mim, uô uô uô
            <b>A7</b>           <b>D</b>
Eu quero é ter você pra mim
  <b>D</b>      <b>Bm</b>           <b>G</b>
Aqui, assim, pra mim, uô uô uô
  <b>A7</b>                     <b>D</b>
Eu quero é ter você pra mim
     <b>Bm</b>               <b>G</b>
Aqui, assim, pra mim, uô uô uô
<b>G</b>           <b>A7</b>           <b>D</b>
Eu quero é ter você pra mim

 <b>A</b>  <b>Bm</b>  <b>F#m</b>
 <b>E</b>  <b>A</b>  <b>A7</b>

<span class="tablatura"><span class="cnt">E|------------------------------------------------------------------------------------|
B|--777--8--8/10----------7--7/8------------------------------------------------------|
G|----------------9--999----------7--777--9--9/11--11--9----------------12--11--9--7--|
D|--------------------------------------------------------11/12--11--9--11--9---7--7--|
A|------------------------------------------------------------------------------------|
E|------------------------------------------------------------------------------------|</span></span>
<span class="tablatura">      <b>D</b>
<span class="cnt">E|--------|
B|--------|
G|--6--7--|
D|--7--7--|
A|--------|</span></span>
E|--------|`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function ProgramaDeFimDeSemanaPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/bruno-e-marrone/programa-de-fim-de-semana/"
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
