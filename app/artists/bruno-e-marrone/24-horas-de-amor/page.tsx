import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/bruno-e-marrone/24-horas-de-amor/

const cifra = `Bruno E Marrone - 24 Horas De Amor

[Intro] <b>C</b>  <b>C7M</b>  <b>C</b>  <b>C7M</b>

[Primeira Parte]

<b>C</b>                         <b>G/B</b>
  Quando acordei pela manhã
                   <b>Am7</b>  
Senti um perfume que a muito
             <b>Dm</b>        <b>Dm/C#</b>
Muito tempo não sentia
<b>Dm/C</b>           <b>Bm7(5-)</b>        <b>F</b>
     Olhei depressa ao meu redor
             <b>G</b>     
E apalpei o seu lugar 
                     <b>C</b>  <b>G</b>
Em nossa cama tão vazia

[Pré-Refrão]

                            <b>Em</b>
Eu que cheguei de um sonho bom
                     <b>Am</b>   
Chorei ao ver tudo acabado 
                     <b>Dm</b>
Tanto amor, tanta doçura
                   <b>F</b>
Mas o perfume era real
            
E acreditei estar ali
                    <b>G</b>
Sua presença de ternura

[Refrão]

        <b>C</b>     
E de repente vi
                               <b>G</b>    <b>Bb</b>
Você sair com a toalha no seu corpo
          <b>F</b>
E se agarrar em mim
          <b>Dm</b>     <b>F</b>                  <b>G</b>
Como nos velhos tempos de amor tão louco

           <b>C</b>
Nada mais sei de nos
                           <b>G</b>        <b>Bb</b>
Porque morremos abraçados no desejo
       <b>F</b>
Na doação total
 <b>G</b>                   <b>C</b>            <b>G</b>
Perdidos na loucura destes beijos

[Solo] <b>C</b>  <b>G</b>  <b>Bb</b>
       <b>F</b>  <b>G</b>  <b>C</b>  <b>G</b>

<span class="tablatura">[Tab - Solo]

Parte 1 de 3
    <b>C</b>                                       <b>G</b>
<span class="cnt">E|----------------------------------------------------|
B|---------------------------------------------8------|
G|-------------------5--7/9--9--9--9--7--5--4/--------|
D|----------------5-----------------------------------|
A|--3--3--5--5/7--------------------------------------|
E|----------------------------------------------------|</span></span>

<span class="tablatura">Parte 2 de 3
          <b>Bb</b>
<span class="cnt">E|--5--5--5-------------------------------------------|
B|-----------8--6--5----------------------------------|
G|--------------------7--5----------------------------|
D|--------------------------8--7--5-------------------|
A|-----------------------------------8--7--5----------|
E|----------------------------------------------------|</span></span>

<span class="tablatura">Parte 3 de 3
    <b>F</b>           <b>G</b>                     <b>C</b>         <b>G</b>
<span class="cnt">E|--5--------5--7--------6/7--------------------------|
B|-----6-----------8-----------10--8--------10--8--8--|
G|--------5-----------7---------------9---------------|
D|----------------------------------------------------|
A|----------------------------------------------------|
E|----------------------------------------------------|</span></span>

[Segunda Parte]

                     <b>Em</b>
A tarde nos surpreendeu
              <b>Am7</b>
E no delírio do desejo nem um pouco
         <b>Dm7</b>  
Mais dormimos
                     <b>F</b>
Porque o amor pedia bis
                <b>G</b>
E outra vez nos abraçamos
         <b>C</b>             <b>G</b>
Tudo de novo repetimos
                    <b>Em</b>
E nesse fogo da paixão
         <b>Am7</b>
Vivemos 24 horas sem saira
    <b>Dm7</b>
De nossa Alcova
                     <b>F</b>
Esse prazer nunca parou
                       <b>F#º</b>
Porém o nosso grande amor todos os
           <b>G</b>
Dias se renova

[Refrão Final]

<span class="tablatura">[Tab - Riff]

    <b>C</b>  <b>Dm</b>  <b>Em</b>  <b>F</b>    <b>Em</b>  <b>Dm</b>  <b>C</b> 
<span class="cnt">E|----------------------------------------------------|
B|--5--6---8---10---8---6---5-------------------------|
G|----------------------------------------------------|
D|----------------------------------------------------|
A|--3--5---7---8----7---5---3-------------------------|
E|----------------------------------------------------|</span></span>

        <b>C</b>     
E de repente vi
                               <b>G</b>    <b>Bb</b>
Você sair com a toalha no seu corpo
          <b>F</b>
E se agarrar em mim
          <b>Dm</b>     <b>F</b>                  <b>G</b>
Como nos velhos tempos de amor tão louco

           <b>C</b>
Nada mais sei de nos
                           <b>G</b>        <b>Bb</b>
Porque morremos abraçados no desejo
       <b>F</b>
Na doação total
 <b>G</b>                  <b>F</b>        (Riff)
Perdidos na loucura   destes beijos`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function VinteEQuatroHorasDeAmorPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/bruno-e-marrone/24-horas-de-amor/"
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
