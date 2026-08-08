import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/bruno-e-marrone/fruto-especial/

const cifra = `Bruno E Marrone - Fruto Especial

[Intro] <b>Em</b>  <b>A7</b>  <b>F#m</b>  <b>Bm</b> 
        <b>Em</b>  <b>A7</b>  <b>D</b>

[Primeira Parte]  

    <b>Ebº</b>           <b>Em</b>  <b>A7</b>                <b>F#m</b>      <b>Bm</b>
Gosto quando sua mão,   vem passear no meu corpo
               <b>Em</b>                   <b>A7</b>                     
Atrevida me assanha, me atiça me arranha 
              <b>D</b>        <b>D7</b>  
Me deixando quase louco

[Segunda Parte]

    <b>Ebº</b>             <b>Em</b>  <b>A7</b>                       <b>F#m</b>
Gosto quando seu olhar,   quer te ver dentro do meu
<b>Bm</b>                 <b>Em</b>                      <b>A7</b>                      
   Minha pupila dilata, num segundo ela relata 
                  <b>D</b>   <b>D7</b>  <b>Ebº</b>
Que o meu amor é seu

[Refrão]

            <b>Em</b>              <b>A7</b>               
Só sei que você faz, de um jeito assim 
        <b>F#m</b>           <b>Bm</b>
Que alguém jamais, tirou de mim
   <b>Em</b>                   <b>A7</b>                        
O puro mel, que eu guardei 
                          <b>D</b>  <b>D7</b>  <b>Ebº</b>
Para adoçar o fruto especial
            <b>Em</b>       <b>A7</b>             
Só sei que você dá, tudo que tem 
   <b>F#m</b>             <b>Bm</b>
Igual a você, não há ninguém
   <b>Em</b>                <b>A7</b>                              
Um alto astral, te amar é um bem 
                    <b>D</b>  <b>D7</b>  <b>Ebº</b>
Que apaga qualquer mal

( <b>Em</b>  <b>A7</b>  <b>F#m</b>  <b>Bm</b> )
( <b>Em</b>  <b>A7</b>  <b>D</b> )

[Primeira Parte]  

    <b>Ebº</b>           <b>Em</b>  <b>A7</b>                <b>F#m</b>      <b>Bm</b>
Gosto quando sua mão,   vem passear no meu corpo
               <b>Em</b>                   <b>A7</b>                     
Atrevida me assanha, me atiça me arranha 
              <b>D</b>        <b>D7</b>  
Me deixando quase louco

[Segunda Parte]

    <b>Ebº</b>             <b>Em</b>  <b>A7</b>                       <b>F#m</b>
Gosto quando seu olhar,   quer te ver dentro do meu
<b>Bm</b>                 <b>Em</b>                      <b>A7</b>                      
   Minha pupila dilata, num segundo ela relata 
                  <b>D</b>   <b>D7</b>  <b>Ebº</b>
Que o meu amor é seu

[Refrão]

            <b>Em</b>              <b>A7</b>               
Só sei que você faz, de um jeito assim 
        <b>F#m</b>           <b>Bm</b>
Que alguém jamais, tirou de mim
   <b>Em</b>                   <b>A7</b>                        
O puro mel, que eu guardei 
                          <b>D</b>  <b>D7</b>  <b>Ebº</b>
Para adoçar o fruto especial
            <b>Em</b>       <b>A7</b>             
Só sei que você dá, tudo que tem 
   <b>F#m</b>             <b>Bm</b>
Igual a você, não há ninguém
   <b>Em</b>                <b>A7</b>                              
Um alto astral, te amar é um bem 
                    <b>D</b>  <b>D7</b>  <b>Ebº</b>
Que apaga qualquer mal

            <b>Em</b>              <b>A7</b>               
Só sei que você faz, de um jeito assim 
        <b>F#m</b>           <b>Bm</b>
Que alguém jamais, tirou de mim
   <b>Em</b>                   <b>A7</b>                        
O puro mel, que eu guardei 
                          <b>D</b>  <b>D7</b>  <b>Ebº</b>
Para adoçar o fruto especial
            <b>Em</b>       <b>A7</b>             
Só sei que você dá, tudo que tem 
   <b>F#m</b>             <b>Bm</b>
Igual a você, não há ninguém
   <b>Em</b>                <b>A7</b>                              
Um alto astral, te amar é um bem 
                    <b>D</b> 
Que apaga qualquer mal`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function FrutoEspecialPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/bruno-e-marrone/fruto-especial/"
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
