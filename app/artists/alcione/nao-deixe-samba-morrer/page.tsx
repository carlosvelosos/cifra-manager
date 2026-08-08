import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/alcione/nao-deixe-samba-morrer/#

const cifra = `Alcione - Nao Deixe Samba Morrer

(RIFF 1)

<span class="tablatura"><span class="cnt">E|------------------------------------------|
B|------------------------------------------|
G|------------------------------------------|
D|-4-2-4-5-4-2-0----------------------------|
A|---------------4-2------------------------|
E|------------------------------------------|</span></span>

(RIFF 02)

Parte 1 de 2

<span class="tablatura"><span class="cnt">E|------------------------------------------|
B|---3---3-5-5--3-5--5/7--------------------|
G|-4---4------------------------------------|
D|------------------------------------------|
A|------------------------------------------|
E|------------------------------------------|</span></span>

Parte 2 de 2

<span class="tablatura"><span class="cnt">E|------------------------------------------|
B|-7---------5---5--7/8\\7-------------------|
G|---4-6-7-4---6----------------------------|
D|------------------------------------------|
A|------------------------------------------|
E|------------------------------------------|</span></span>

Não deixe o samba morrer
Não deixe o samba acabar
O morro foi feito de samba
De samba pra gente sambar

[Intro] <b>Em7</b>  <b>F#7</b>
        <b>Bm7</b>  <b>Em7</b>  <b>F#7</b>

<span class="tablatura">[Tab - Intro]

   <b>Em7</b>   <b>F#7</b>   <b>Bm7</b>             <b>Em7</b>   <b>F#7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3----2--3---3---3----3--3---3----2---|
G|-0---0----3--2---2---2----2--0---0----3---|
D|-2---2----2--4---4---4----4--2---2----2---|
A|---------------2--------------------------|
E|-0------2--------------2-----0------2-----|</span></span>

[Primeira Parte] 

<span class="tablatura">[Tab - Primeira Parte]

Parte 1 de 8
   <b>Bm7</b>
<span class="cnt">E|------------------------------------------|
B|-3----3-----3----3---3----3---------------|
G|-2----2-----2----2---2----2---------------|
D|-4----4---4---4--4---4----4---------------|
A|-2---------------2------------------------|
E|--------2--------------2------------------|</span></span>

<span class="tablatura">Parte 2 de 8
   <b>Em7</b>                         <b>Em7/D</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----3--3------3----------|
G|-0---0---0------0----0--0------0----------|
D|-2---2---2----2---2--2----2--0------------|
A|------------2-----------------------------|
E|---0-----------------0--------------------|</span></span>

<span class="tablatura">Parte 3 de 8
   <b>C#m7(5-)</b>           <b>F#7</b>
<span class="cnt">E|------------------------------------------|
B|-5---5---5-----5----2--2-----2------------|
G|-4---4---4-----4----3--3-----3------------|
D|-5---5---5---5---5--2----2----------------|
A|---4-------4---------------4--------------|
E|--------------------2---------------------|</span></span>

<span class="tablatura">Parte 4 de 8
   <b>Bm7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----3--3-----3-----------|
G|-2---2---2------4----2--2-----2-----------|
D|-4---4---4----2---2--4----4---------------|
A|---2-----------------2--------------------|
E|------------2---------------2-------------|</span></span>

<span class="tablatura">Parte 5 de 8
   <b>Em7</b>      <b>A7</b>        <b>Em7</b>      <b>A7</b>
<span class="cnt">E|------------------------------------------|
B|-3--------2---------3--------2------------|
G|-0-----0--0------0--0-----0--0-----0------|
D|-2---2----2----2----2---2----2---2--------|
A|-------------0-----------------0----------|
E|---0------------------0-------------------|</span></span>

<span class="tablatura">Parte 6 de 8
   <b>D7M</b>                 <b>D7</b>
<span class="cnt">E|-2---2---2------2----2--2-----2-----------|
B|-2---2---2------2----1--1-----1-----------|
G|-2---2---2----2---2--2----2---------------|
D|---0-----------------0--------------------|
A|------------0---------------0-------------|
E|------------------------------------------|</span></span>

<span class="tablatura">Parte 7 de 8
   <b>G7M</b>                 <b>F#7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----2--2-----2-----------|
G|-4---4---4------4----3--3-----3-----------|
D|-4---4---4----4---4--2----2---------------|
A|----------------------------4-------------|
E|---3--------3--------2--------------------|</span></span>

<span class="tablatura">Parte 8 de 8
   <b>Bm7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----3--3-----3-----------|
G|-2---2---2------4----2--2-----2-----------|
D|-4---4---4----2---2--4----4---------------|
A|---2-----------------2--------------------|
E|------------2---------------2-------------|</span></span>

  <b>Bm7</b>    
Quando eu não puder pisar 
            <b>Em7</b>  <b>Em7/D</b>
Mais na avenida
  <b>C#m7(5-)</b>        <b>F#7</b>   
Quando as minhas pernas 
            <b>Bm7</b>
Não puderem aguentar
           <b>Em7</b>   <b>A7</b>  <b>Em7</b>  <b>A7</b>
Levar meu corpo   
               <b>D7M</b>   <b>D7</b>
Junto com meu samba
               <b>G7M</b>    
O meu anel de bamba 
            <b>F#7</b>         <b>Bm7</b>
Entrego a quem mereça usar
 
  <b>Bm7</b>    
Quando eu não puder pisar 
            <b>Em7</b>  <b>Em/D</b>
Mais na avenida
  <b>C#m7(5-)</b>        <b>F#7</b>   
Quando as minhas pernas 
            <b>Bm7</b>
Não puderem aguentar
           <b>Em7</b>   <b>A7</b>  <b>Em7</b>  <b>A7</b>
Levar meu corpo   
               <b>D7M</b>   <b>D7</b>
Junto com meu samba
               <b>G7M</b>    
O meu anel de bamba 
            <b>F#7</b>         <b>Bm7</b>
Entrego a quem mereça usar

[Segunda Parte] 

<span class="tablatura">Parte 1 de 4
   <b>Em</b>                  <b>A7</b>
<span class="cnt">E|------------------------------------------|
B|-0---0---0------0----2--2-----2-----------|
G|-0---0---0------0----0--0-----0-----------|
D|-2---2---2----2---2--2----2---------------|
A|------------2--------0--------------------|
E|---0------------------------0-------------|</span></span>

<span class="tablatura">Parte 2 de 4
   <b>D7M</b>                 <b>F#m7</b>   <b>B7(9-)</b>
<span class="cnt">E|-2---2---2------2-------------------------|
B|-2---2---2------2----2--2-----1-----------|
G|-2---2---2----2---2--2--2-----2-----------|
D|---0-----------------2----2---1-----------|
A|-----------0----------------2-------------|
E|---------------------2--------------------|</span></span>

<span class="tablatura">Parte 3 de 4
   <b>Em</b>                  <b>A7</b>
<span class="cnt">E|------------------------------------------|
B|-0---0---0------0----2--2-----2-----------|
G|-0---0---0------0----0--0-----0-----------|
D|-2---2---2----2---2--2----2---------------|
A|------------2--------0--------------------|
E|---0------------------------0-------------|</span></span>

<span class="tablatura">Parte 4 de 4
   <b>D7M</b>                 <b>F#m7(5-)</b>  <b>B7</b>
<span class="cnt">E|-2---2---2------2-------------------------|
B|-2---2---2------2----1---------0----------|
G|-2---2---2----2---2--2---------2----------|
D|---0-----------------2---------1----------|
A|-----------0-------------------2----------|
E|---------------------2--------------------|</span></span>

          <b>Em</b>     <b>A7</b>              <b>D7M</b>
Eu vou ficar no meio do povo espiando
 <b>F#m7</b>         <b>B7(9-)</b>         <b>Em</b>
Minha escola perdendo ou ganhando
 <b>A7</b>           <b>D7M</b>  <b>F#m7(5-)</b>  <b>B7</b>
Mais um carnaval

[Pré-Refrão] 

[Tab - Pré-Refrão]

Parte 1 de 5

<span class="tablatura">   <b>Em7</b>         <b>A7/C#</b>
<span class="cnt">E|------------------------------------------|
B|-3--3--3--3--2---2-----2------------------|
G|-0--0--0--0--0---0-----0------------------|
D|-2--2--2--2--2---2-----2------------------|
A|-------------4-------4--------------------|
E|-0-----0----------------------------------|</span></span>

<span class="tablatura">Parte 2 de 5
   <b>D7M</b>                 <b>Bm7</b>
<span class="cnt">E|-2---2---2------2-------------------------|
B|-2---2---2------2----3--3-----3-----------|
G|-2---2---2----2---2--2--2-----2-----------|
D|---0-----------------4----4---------------|
A|-----------0---------2--------------------|
E|----------------------------2-------------|</span></span>

<span class="tablatura">Parte 3 de 5
   <b>G7</b>                  <b>F#7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----2--2-----2-----------|
G|-4---4---4------4----3--3-----3-----------|
D|-3---3---3----3---3--2----2---------------|
A|------------5---------------4-------------|
E|---3-----------------2--------------------|</span></span>

<span class="tablatura">Parte 4 de 5
   <b>Bm7</b>                 <b>B7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----4--4-----4-----------|
G|-2---2---2------4----2--2-----2-----------|
D|-4---4---4----2---2--4----4---------------|
A|---2-----------------2--------------------|
E|------------2---------------2-------------|</span></span>

<span class="tablatura">Parte 5 de 5
   <b>Bm7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----3--3-----3------3----|
G|-2---2---2------4----2--2-----2------2----|
D|-4---4---4----2---2--4----4----------4----|
A|---2-----------------2---------------2----|
E|------------2---------------2-------------|</span></span>

<b>Em7</b>               <b>A/C#</b>
Antes de me despedir
<b>D7M</b>                         <b>Bm7</b>
   Deixo ao sambista mais novo
<b>G7</b>          <b>F#7</b>    <b>Bm7</b>  <b>B7</b> 
   O meu pedido final

<b>Em7</b>               <b>A/C#</b>
Antes de me despedir
<b>D7M</b>                         <b>Bm7</b>
   Deixo ao sambista mais novo
<b>G7</b>          <b>F#7</b>    <b>Bm7</b>  <b>F#7</b>  <b>Bm7</b>
   O meu pedido final

[Refrão] 

<span class="tablatura">[Tab - Refrão]

Parte 1 de 8
    <b>Bm7</b>       <b>Em</b>      <b>Em/D</b> <b>C#m7(5-)</b> <b>F#7</b>  
<span class="cnt">E|------------------------------------------|
B|--3---------0---0-----0---5---5-----2-----|
G|--2---------0---0-----0---4---4-----3-----|
D|--4---------2---2---0-----5---5-----2-----|
A|--2-----------------------4---------------|
E|------------0---------------------2-------|</span></span>

<span class="tablatura">Parte 2 de 8
   <b>Bm7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----3--3-----3-----------|
G|-2---2---2------4----2--2-----2-----------|
D|-4---4---4----2---2--4----4---------------|
A|---2-----------------2--------------------|
E|------------2---------------2-------------|</span></span>

<span class="tablatura">Parte 3 de 8
   <b>C#m7(5-)</b>           <b>F#7</b>
<span class="cnt">E|------------------------------------------|
B|-5---5---5-----5----2--2-----2------------|
G|-4---4---4-----4----3--3-----3------------|
D|-5---5---5---5---5--2----2----------------|
A|---4-------4---------------4--------------|
E|--------------------2---------------------|</span></span>

<span class="tablatura">Parte 4 de 8
   <b>Bm7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----3--3-----3-----------|
G|-2---2---2------4----2--2-----2-----------|
D|-4---4---4----2---2--4----4---------------|
A|---2-----------------2--------------------|
E|------------2---------------2-------------|</span></span>

<span class="tablatura">Parte 5 de 8
   <b>Em</b>      <b>Em/D</b>   <b>C#m7(5-)</b> <b>F#7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3---3--5---5------2--------------|
G|-0---0---0---0--4---4------3--------------|
D|-2---2---0------5---5------2--------------|
A|-----------0----4-------------------------|
E|---0---------------------2----------------|</span></span>

<span class="tablatura">Parte 6 de 8
   <b>Bm7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----3--3-----3-----------|
G|-2---2---2------4----2--2-----2-----------|
D|-4---4---4----2---2--4----4---------------|
A|---2-----------------2--------------------|
E|------------2---------------2-------------|</span></span>

<span class="tablatura">Parte 7 de 8
   <b>C#m7(5-)</b>           <b>F#7</b>
<span class="cnt">E|------------------------------------------|
B|-5---5---5-----5----2--2-----2------------|
G|-4---4---4-----4----3--3-----3------------|
D|-5---5---5---5---5--2----2----------------|
A|---4-------4---------------4--------------|
E|--------------------2---------------------|</span></span>

<span class="tablatura">Parte 8 de 8
   <b>Bm7</b>
<span class="cnt">E|------------------------------------------|
B|-3---3---3------3----3--3-----3-----------|
G|-2---2---2------4----2--2-----2-----------|
D|-4---4---4----2---2--4----4---------------|
A|---2-----------------2--------------------|
E|------------2---------------2-------------|</span></span>

<b>Bm7</b>                     <b>Em</b>  <b>Em/D</b>
  Não deixe o samba morrer
 <b>C#m7(5-)</b>    <b>F#7</b>      <b>Bm7</b>
Não deixe o samba acabar
                      <b>C#m7(5-)</b>
O morro foi feito de samba
    <b>F#7</b>                <b>Bm</b>
De samba pra gente sambar

<b>Bm7</b>                     <b>Em</b>  <b>Em/D</b>
  Não deixe o samba morrer
 <b>C#m7(5-)</b>    <b>F#7</b>      <b>Bm7</b>
Não deixe o samba acabar
                      <b>C#m7(5-)</b>
O morro foi feito de samba
    <b>F#7</b>                <b>Bm</b>
De samba pra gente sambar

[Primeira Parte] 

  <b>Bm7</b>    
Quando eu não puder pisar 
            <b>Em7</b>  <b>Em/D</b>
Mais na avenida
  <b>C#m7(5-)</b>        <b>F#7</b>   
Quando as minhas pernas 
            <b>Bm7</b>
Não puderem aguentar
           <b>Em7</b>   <b>A7</b>  <b>Em7</b>  <b>A7</b>
Levar meu corpo   
               <b>D7M</b>   <b>D7</b>
Junto com meu samba
               <b>G7M</b>    
O meu anel de bamba 
            <b>F#7</b>         <b>Bm7</b>
Entrego a quem mereça usar
 
  <b>Bm7</b>    
Quando eu não puder pisar 
            <b>Em7</b>  <b>Em/D</b>
Mais na avenida
  <b>C#m7(5-)</b>        <b>F#7</b>   
Quando as minhas pernas 
            <b>Bm7</b>
Não puderem aguentar
           <b>Em7</b>   <b>A7</b>  <b>Em7</b>  <b>A7</b>
Levar meu corpo   
               <b>D7M</b>   <b>D7</b>
Junto com meu samba
               <b>G7M</b>    
O meu anel de bamba 
            <b>F#7</b>         <b>Bm7</b>
Entrego a quem mereça usar

[Segunda Parte] 

          <b>Em</b>     <b>A7</b>              <b>D7M</b>
Eu vou ficar no meio do povo espiando
 <b>F#m7</b>         <b>B7(9-)</b>         <b>Em</b>
Minha escola perdendo ou ganhando
 <b>A7</b>           <b>D7M</b>  <b>F#m7(5-)</b> <b>B7</b>
Mais um carnaval

[Pré-Refrão] 

<b>Em7</b>               <b>A/C#</b>
Antes de me despedir
<b>D7M</b>                         <b>Bm7</b>
   Deixo ao sambista mais novo
<b>G7</b>          <b>F#7</b>    <b>Bm7</b>  <b>B7</b> 
   O meu pedido final

<b>Em7</b>               <b>A/C#</b>
Antes de me despedir
<b>D7M</b>                         <b>Bm7</b>
   Deixo ao sambista mais novo
<b>G7</b>          <b>F#7</b>    <b>Bm7</b>  <b>F#7</b>   <b>Bm7</b>
   O meu pedido final

[Refrão] 

<b>Bm7</b>                     <b>Em</b>  <b>Em/D</b>
  Não deixe o samba morrer
 <b>C#m7(5-)</b>    <b>F#7</b>      <b>Bm7</b>
Não deixe o samba acabar
                      <b>C#m7(5-)</b>
O morro foi feito de samba
    <b>F#7</b>                <b>Bm</b>
De samba pra gente sambar

<b>Bm7</b>                     <b>Em</b>  <b>Em/D</b>
  Não deixe o samba morrer
 <b>C#m7(5-)</b>    <b>F#7</b>      <b>Bm7</b>
Não deixe o samba acabar
                      <b>C#m7(5-)</b>
O morro foi feito de samba
    <b>F#7</b>                <b>Bm</b>
De samba pra gente sambar

<b>Bm7</b>                     <b>Em</b>  <b>Em/D</b>
  Não deixe o samba morrer
 <b>C#m7(5-)</b>    <b>F#7</b>      <b>Bm7</b>
Não deixe o samba acabar
                      <b>C#m7(5-)</b>
O morro foi feito de samba
    <b>F#7</b>                <b>Bm</b>
De samba pra gente sambar

<b>Bm7</b>                     <b>Em</b>  <b>Em/D</b>
  Não deixe o samba morrer
 <b>C#m7(5-)</b>    <b>F#7</b>      <b>Bm7</b>
Não deixe o samba acabar
                      <b>C#m7(5-)</b>
O morro foi feito de samba
    <b>F#7</b>                <b>Bm</b>
De samba pra gente sambar`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function NaoDeixeSambaMorrerPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/alcione/nao-deixe-samba-morrer/#"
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
