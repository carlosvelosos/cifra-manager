import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/bruno-e-marrone/inevitavel/

const cifra = `Bruno E Marrone - Inevitavel

[Intro] <b>C</b>  <b>G</b>  <b>F</b>
        <b>C</b>  <b>G</b>  <b>Bb9</b>  <b>F</b>  <b>G</b>

<span class="tablatura"><span class="cnt">E|----------------------------------------------------|
B|-6-6-6-6-----5-5~-----5-5-5-5--3-3~-----------------|
G|-5-5-5-5-----5-5~-----5-5-5-5--4-4~-----------------|
D|-5-5-5-5-----5-5~-----5-5-5-5--5-5~-----------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

<span class="tablatura"><span class="cnt">E|----------------------------3-----------------------|
B|----3-3h5---1-1~------------3-----------------------|
G|----4-4-4---2-2~---------4--------------------------|
D|----5-5-5---3-3~----3/5-----------------------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

[Primeira Parte]

      <b>C</b>
É animal

É tão voraz
          <b>F</b>  <b>F4</b>  <b>F</b>
Essa paixão
        <b>C</b>
É vendaval

Me tira a paz
          <b>F</b>  <b>F4</b>  <b>F</b>
Faz confusão
             <b>G</b>
Chega a dar medo
           <b>F</b>               <b>C</b>   <b>Bb9</b>  <b>F</b>  <b>G</b>
Sabe o segredo do meu coração

[Segunda Parte]

            <b>C</b>
É sempre assim

Sem avisar
            <b>F</b>
Me surpreende
            <b>C</b>
Demais pra mim
  <b>G/B</b>        <b>Am</b>
Quando, sei lá
  <b>Am/G</b>      <b>F</b>    <b>F4</b>  <b>F</b>
Chega e me rende
      <b>G</b>            <b>F</b>    <b>G</b>        <b>C</b>
Me devora, depois some, a alma chora

[Refrão]

<b>C</b>                       <b>Em</b>
É inevitável te amar assim
                                   <b>F</b>
Quantas vezes digo não, mas lá no fim
 <b>G</b>            <b>C</b>
Sempre me entrego

                           <b>Em</b>
É inevitável o poder da paixão
                                   <b>F</b>   <b>G</b>
Se tento esquecer lá dentro o coração
      <b>C</b>           <b>G</b>          <b>C</b>
Fica surdo, fica mudo, fica cego

[Solo] <b>Ab</b>  <b>F</b>  <b>C</b>  <b>Ab</b>  <b>F</b>  <b>C</b>  <b>F</b>  <b>G</b>

<span class="tablatura"><span class="cnt">E|----------------------------------------------------|
B|---------------------------------6-5---6-5---6-5----|
G|------------------------10~------5-5---5-5---5-5----|
D|-10p8--------------8/10-10~-------------------------|
A|------11-8----8h11----------------------------------|
E|-----------11---------------------------------------|</span></span>

<span class="tablatura"><span class="cnt">E|----------------------------------------------------|
B|-8-8-8-8-8-8----------------------------------------|
G|-5-5-5-5-5-5----------------------------------------|
D|----------------------------------------------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

<span class="tablatura"><span class="cnt">E|-------------------------------7-7-10p7-------------|
B|-------------------------------8--------8/10/8~-----|
G|------------------------10~----7--------------------|
D|-10p8--------------8/10-10~-------------------------|
A|------11-8----8h11----------------------------------|
E|-----------11---------------------------------------|</span></span>

[Segunda Parte]

            <b>C</b>
É sempre assim

Sem avisar
            <b>F</b> <b>F4</b> <b>F</b>
Me surpreende
            <b>C</b>
Demais pra mim
  <b>G/B</b>        <b>Am</b>
Quando, sei lá
  <b>Am/G</b>      <b>F</b>    <b>F4</b>  <b>F</b>
Chega e me rende
      <b>G</b>            <b>F</b>    <b>G</b>        <b>C</b>
Me devora, depois some, a alma chora

[Refrão]

<b>C</b>                       <b>Em</b>
É inevitável te amar assim
                                   <b>F</b>
Quantas vezes digo não, mas lá no fim
 <b>G</b>            <b>C</b>
Sempre me entrego

                           <b>Em</b>
É inevitável o poder da paixão
                                   <b>F</b>   <b>G</b>
Se tento esquecer lá dentro o coração
      <b>C</b>           <b>G</b>          <b>C</b>
Fica surdo, fica mudo, fica cego

<b>C</b>                       <b>Em</b>
É inevitável te amar assim
                                   <b>F</b>
Quantas vezes digo não, mas lá no fim
 <b>G</b>            <b>C</b>
Sempre me entrego

                           <b>Em</b>
É inevitável o poder da paixão
                                   <b>F</b>      <b>Fm</b>
Se tento esquecer lá dentro o coração, ah
      <b>C</b>           <b>G</b>          <b>F</b>   <b>Fm</b> <b>C</b>
Fica surdo, fica mudo, fica cego`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function InevitavelPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/bruno-e-marrone/inevitavel/"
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
