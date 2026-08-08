import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: https://www.cifraclub.com.br/vixe-mainha/cafe-com-pao/

const cifra = `Vixe Mainha - Cafe Com Pao

Tom Original: G
(Versão Ao vivo)

          <b>G</b>                              <b>Am7</b>
Por essa nega eu ponho roupa nova uso óculos escuros
          <b>C9</b>                          <b>G</b>    <b>D9</b>
Desço do muro... ela sabe me fazer feliz
<b>G</b>                  <b>Am7</b>
Nega... óculos escuros
                            <b>C9</b>                <b>G</b>
Na parede, na parede, na parede dos meus sonhos
              <b>Am7</b>                   <b>Bm7</b>
Ela pintou alegria, arrumou tudo em mim
               <b>Am7</b>
Café com pão é bom
                              <b>D</b>      <b>G</b>
A brasileira, a brasileira, a brasileira
 
<b>Am7</b>                 <b>C9</b>                   <b>G</b>
Vixe mainha... ôh neginha... tudo é tão bom   :
       <b>Am7</b>          <b>C9</b>                <b>G</b>       :  2x
Iô iô mainha...ôh neguinha... tudo é tempo    :

Obs:Na segunda vez que repete entra essa parte:

<b>G</b>
E tempo é tudo, tudo é tempo
E tempo é nada, tudo é tempo
E tempo é tudo, tudo tempo
E tempo é nada 
                        <b>Am</b>
Tudo é tempo e tempo é tudo
                         <b>C9</b>
Tempo é tudo e tempo é nada
                         <b>D9</b>
Tudo é tempo e tempo é tudo`;

const [title, ...restOfCifra] = cifra.split("\n\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\n\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

export default function CafeComPaoPage() {
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "https://www.cifraclub.com.br/vixe-mainha/cafe-com-pao/"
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
