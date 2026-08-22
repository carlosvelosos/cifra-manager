export interface PlaylistTrack {
  id: number;
  artist: string;
  title: string;
  url: string;
  note?: string;
  localHref?: string | null;
}

export interface PlaylistInfo {
  id: string;
  title: string;
  description: string;
  genre: string;
  tracks: PlaylistTrack[];
}

export const sambaPagodePlaylist: PlaylistInfo = {
  id: "samba-pagode-classics",
  title: "Samba & Pagode Classics",
  description: "Seleção clássica de 79 grandes sucessos do Samba e Pagode nacional.",
  genre: "Samba / Pagode",
  tracks: [
    { id: 1, artist: "Alcione", title: "Não Deixe O Samba Morrer", url: "https://www.cifraclub.com.br/alcione/nao-deixe-samba-morrer/", localHref: "/artists/alcione/nao-deixe-samba-morrer" },
    { id: 2, artist: "Benito Di Paula", title: "Retalhos de Cetim", url: "https://www.cifraclub.com.br/benito-di-paula/retalhos-de-cetim/", localHref: "/artists/benito-di-paula/retalhos-de-cetim" },
    { id: 3, artist: "Adoniran Barbosa", title: "Trem das Onze", url: "https://www.cifraclub.com.br/adoniran-barbosa/trem-das-onze/", localHref: "/artists/demonios-da-garoa/trem-das-onze" },
    { id: 4, artist: "Só Pra Contrariar", title: "Outdoor", url: "https://www.cifraclub.com.br/so-pra-contrariar/out-door-9562/", localHref: null },
    { id: 5, artist: "Só Pra Contrariar", title: "Domingo", url: "https://www.cifraclub.com.br/so-pra-contrariar/domingo/", localHref: "/artists/so-pra-contrariar/domingo" },
    { id: 6, artist: "Só Pra Contrariar", title: "Maravilha Te Amar", url: "https://www.cifraclub.com.br/so-pra-contrariar/maravilha-te-amar/", localHref: "/artists/os-travessos/maravilha-te-amar" },
    { id: 7, artist: "Jeito Moleque", title: "Me Faz Feliz", url: "https://www.cifraclub.com.br/jeito-moleque/me-faz-feliz/", localHref: "/artists/jeito-moleque/me-faz-feliz" },
    { id: 8, artist: "Pixote", title: "Beijo Doce", url: "https://www.cifraclub.com.br/pixote/beijo-doce/", localHref: "/artists/grupo-pixote/beijo-doce" },
    { id: 9, artist: "Só Pra Contrariar", title: "Mineirinho", url: "https://www.cifraclub.com.br/so-pra-contrariar/mineirinho/", localHref: "/artists/so-pra-contrariar/mineirinho" },
    { id: 10, artist: "Só Pra Contrariar", title: "Sai Da Minha Aba", url: "https://www.cifraclub.com.br/so-pra-contrariar/sai-da-minha-aba/", localHref: null },
    { id: 11, artist: "Seu Jorge", title: "Burguesinha", url: "https://www.cifraclub.com.br/seu-jorge/burguesinha/", note: "YouTube", localHref: "/artists/seu-jorge/burguesinha" },
    { id: 12, artist: "Tim Maia", title: "Gostava Tanto de Você", url: "https://www.cifraclub.com.br/tim-maia/gostava-tanto-de-voce/", localHref: "/artists/tim-maia/gostava-tanto-de-voce" },
    { id: 13, artist: "Tim Maia", title: "Você", url: "https://www.cifraclub.com.br/tim-maia/voce/", localHref: "/artists/tim-maia/voce" },
    { id: 14, artist: "Exaltasamba", title: "Gamei", url: "https://www.cifraclub.com.br/exaltasamba-musicas/gamei/", localHref: "/artists/exaltasamba/gamei" },
    { id: 15, artist: "Delacruz", title: "Fatalmente", url: "https://www.cifraclub.com.br/delacruz/fatalmente/", localHref: "/artists/delacruz/fatalmente" },
    { id: 16, artist: "Mumuzinho", title: "Fulminante", url: "https://www.cifraclub.com.br/mumuzinho/fulminante/", localHref: "/artists/mumuzinho/fulminante" },
    { id: 17, artist: "Thiaguinho", title: "Falta Você", url: "https://www.cifraclub.com.br/thiaguinho/falta-voce/", localHref: "/artists/thiaguinho/falta-voce" },
    { id: 18, artist: "Ferrugem", title: "O Som do Tambor", url: "https://www.cifraclub.com.br/ferrugem/o-som-do-tambor/letra/", localHref: null },
    { id: 19, artist: "Ferrugem", title: "Natural", url: "https://www.cifraclub.com.br/ferrugem/natural/", localHref: "/artists/ferrugem/natural" },
    { id: 20, artist: "Felipe Araújo feat. Ferrugem", title: "Atrasadinha", url: "https://www.cifraclub.com.br/felipe-araujo/atrasadinha-part-ferrugem/", localHref: "/artists/felipe-araujo/atrasadinha-part-ferrugem" },
    { id: 21, artist: "Turma do Pagode", title: "Camisa 10", url: "https://www.cifraclub.com.br/turma-do-pagode/camisa-dez/", localHref: "/artists/turma-do-pagode/camisa-dez" },
    { id: 22, artist: "Turma do Pagode", title: "Lancinho", url: "https://www.cifraclub.com.br/turma-do-pagode/lancinho/", localHref: "/artists/turma-do-pagode/lancinho" },
    { id: 23, artist: "Turma do Pagode", title: "Deixa Em Off", url: "https://www.cifraclub.com.br/turma-do-pagode/deixa-em-off/", localHref: "/artists/turma-do-pagode/deixa-em-off" },
    { id: 24, artist: "Exaltasamba", title: "Jogo de Sedução", url: "https://www.cifraclub.com.br/exaltasamba-musicas/jogo-de-seducao/", localHref: "/artists/exaltasamba/jogo-de-seducao" },
    { id: 25, artist: "Grupo Revelação", title: "Coração Radiante", url: "https://www.cifraclub.com.br/revelacao/coracao-radiante/", note: "YouTube", localHref: "/artists/revelacao/coracao-radiante" },
    { id: 26, artist: "Exaltasamba", title: "É No Pagode", url: "https://www.cifraclub.com.br/exaltasamba-musicas/e-no-pagode/", localHref: null },
    { id: 27, artist: "Molejo", title: "Cilada", url: "https://www.cifraclub.com.br/molejo/cilada/", localHref: "/artists/molejo/cilada" },
    { id: 28, artist: "Raça Negra", title: "Cheia de Manias", url: "https://www.cifraclub.com.br/raca-negra/cheia-de-manias/", localHref: "/artists/raca-negra/cheia-de-manias" },
    { id: 29, artist: "Art Popular", title: "Pimpolho", url: "https://www.cifraclub.com.br/art-popular/pimpolho/", note: "Cifra Club", localHref: "/artists/art-popular/pimpolho" },
    { id: 30, artist: "Psirico", title: "Xenhenhem", url: "https://www.cifraclub.com.br/psirico/xenhenhem/", localHref: "/artists/psirico/xenhenhem" },
    { id: 31, artist: "Art Popular", title: "Fricote", url: "https://www.cifraclub.com.br/art-popular/fricote/", note: "Cifra Club", localHref: "/artists/luis-caldas/fricote" },
    { id: 32, artist: "Thiaguinho", title: "Bombocado", url: "https://www.cifraclub.com.br/thiaguinho/bombocado/", localHref: "/artists/art-popular/bom-bocado" },
    { id: 33, artist: "Elba Ramalho", title: "Forró do Xenhenhém", url: "https://www.cifraclub.com.br/elba-ramalho/forro-do-xenhenhem/", localHref: null },
    { id: 34, artist: "Alcione", title: "Você Me Vira a Cabeça", url: "https://www.cifraclub.com.br/alcione/voce-me-vira-cabeca/", localHref: "/artists/alcione/voce-me-vira-cabeca" },
    { id: 35, artist: "Nelson Gonçalves", title: "Naquela Mesa", url: "https://www.cifraclub.com.br/nelson-goncalves/naquela-mesa/", localHref: "/artists/nelson-goncalves/naquela-mesa" },
    { id: 36, artist: "Diogo Nogueira", title: "Pé Na Areia", url: "https://www.cifraclub.com.br/diogo-nogueira/pe-na-areia/", localHref: "/artists/diogo-nogueira/pe-na-areia" },
    { id: 37, artist: "Dilsinho", title: "Trovão", url: "https://www.cifraclub.com.br/dilsinho/trovao/", localHref: "/artists/dilsinho/trovao" },
    { id: 38, artist: "Raça Negra", title: "É Tarde Demais", url: "https://www.cifraclub.com.br/raca-negra/e-tarde-demais/", localHref: "/artists/raca-negra/e-tarde-demais" },
    { id: 39, artist: "Só Pra Contrariar", title: "Essa Tal Liberdade", url: "https://www.cifraclub.com.br/so-pra-contrariar/essa-tal-liberdade/", localHref: "/artists/so-pra-contrariar/essa-tal-liberdade" },
    { id: 40, artist: "Só Pra Contrariar", title: "Que Se Chama Amor", url: "https://www.cifraclub.com.br/so-pra-contrariar/que-se-chama-amor/", localHref: "/artists/so-pra-contrariar/que-se-chama-amor" },
    { id: 41, artist: "Só Pra Contrariar", title: "Meu Jeito de Ser", url: "https://www.cifraclub.com.br/so-pra-contrariar/meu-jeito-de-ser/", localHref: "/artists/so-pra-contrariar/meu-jeito-de-ser" },
    { id: 42, artist: "Os Morenos", title: "Marrom BomBom", url: "https://www.cifraclub.com.br/os-morenos/marrom-bombom/", localHref: "/artists/os-morenos/marrom-bombom" },
    { id: 43, artist: "Sorriso Maroto", title: "Ainda Gosto de Você", url: "https://www.cifraclub.com.br/sorriso-maroto/ainda-gosto-de-voce/", note: "YouTube", localHref: "/artists/sorriso-maroto/ainda-gosto-de-voce" },
    { id: 44, artist: "Sorriso Maroto", title: "A Primeira Namorada", url: "https://www.cifraclub.com.br/sorriso-maroto/a-primeira-namorada/", note: "YouTube", localHref: "/artists/sorriso-maroto/a-primeira-namorada" },
    { id: 45, artist: "Thiaguinho", title: "Deixa Tudo Como Tá", url: "https://www.cifraclub.com.br/thiaguinho/deixa-tudo-como-ta/", localHref: "/artists/thiaguinho/deixa-tudo-como-ta" },
    { id: 46, artist: "Péricles", title: "Melhor Eu Ir", url: "https://www.cifraclub.com.br/pericles/melhor-eu-ir/", localHref: "/artists/pericles/melhor-eu-ir" },
    { id: 47, artist: "Grupo Menos É Mais", title: "Ligando os Fatos", url: "https://www.cifraclub.com.br/grupo-menos-e-mais/ligando-os-fatos/", localHref: "/artists/pique-novo/ligando-os-fatos" },
    { id: 48, artist: "Grupo Nosso Sentimento", title: "Sonho de Amor", url: "https://www.cifraclub.com.br/grupo-nosso-sentimento/sonho-de-amor-78469/", localHref: null },
    { id: 49, artist: "Gustavo Lins", title: "Deixa Eu Te Querer", url: "https://www.cifraclub.com.br/gustavo-lins/deixa-eu-te-querer/", localHref: "/artists/gustavo-lins/deixa-eu-te-querer" },
    { id: 50, artist: "George Henrique & Rodrigo feat. Marília Mendonça", title: "Vai Lá Em Casa Hoje", url: "https://www.cifraclub.com.br/george-henrique-rodrigo/vai-la-em-casa-hoje-part-marilia-mendonca/", localHref: null },
    { id: 51, artist: "Léo Santana", title: "Zona de Perigo", url: "https://www.cifraclub.com.br/leo-santana/zona-de-perigo/", localHref: "/artists/leo-santana/zona-de-perigo" },
    { id: 52, artist: "Jorge Ben Jor", title: "Taj Mahal", url: "https://www.cifraclub.com.br/jorge-ben-jor/taj-mahal/", note: "Cifra Club", localHref: "/artists/jorge-ben-jor/pais-tropical-fio-maravilha-taj-mahal" },
    { id: 53, artist: "Jorge Ben Jor", title: "Fio Maravilha", url: "https://www.cifraclub.com.br/jorge-ben-jor/pais-tropical-fio-maravilha-taj-mahal/", note: "Cifra Club", localHref: "/artists/jorge-ben-jor/pais-tropical-fio-maravilha-taj-mahal" },
    { id: 54, artist: "Jorge Ben Jor", title: "País Tropical", url: "https://www.cifraclub.com.br/jorge-ben-jor/pais-tropical/", note: "Cifra Club", localHref: "/artists/jorge-ben-jor/pais-tropical" },
    { id: 55, artist: "Grupo Bom Gosto", title: "Curtindo a Vida", url: "https://www.cifraclub.com.br/grupo-bom-gosto/curtindo-vida/", localHref: "/artists/grupo-bom-gosto/curtindo-vida" },
    { id: 56, artist: "Grupo Revelação", title: "Compasso do Amor", url: "https://www.cifraclub.com.br/revelacao/compasso-do-amor/", note: "YouTube", localHref: "/artists/revelacao/compasso-do-amor" },
    { id: 57, artist: "Grupo Revelação", title: "Tá Escrito", url: "https://www.cifraclub.com.br/revelacao/ta-escrito/", note: "YouTube", localHref: "/artists/revelacao/ta-escrito" },
    { id: 58, artist: "Art Popular", title: "Gandaia", url: "https://www.cifraclub.com.br/art-popular/gandaia-64559/", note: "Cifra Club", localHref: "/artists/art-popular/gandaia-64559" },
    { id: 59, artist: "Benito Di Paula / Grupo Revelação", title: "Do Jeito Que a Vida Quer", url: "https://www.cifraclub.com.br/benito-di-paula/do-jeito-que-vida-quer/", localHref: null },
    { id: 60, artist: "Jorge Aragão", title: "Lucidez", url: "https://www.cifraclub.com.br/jorge-aragao/lucidez/", note: "Cifra Club", localHref: "/artists/jorge-aragao/lucidez" },
    { id: 61, artist: "Almir Guineto / Grupo Revelação", title: "Insensato Destino", url: "https://www.cifraclub.com.br/samba-de-raiz/insensato-destino/", localHref: "/artists/almir-guineto/insensato-destino" },
    { id: 62, artist: "Almir Guineto", title: "Conselho", url: "https://www.cifraclub.com.br/almir-guineto/conselho/", localHref: "/artists/almir-guineto/conselho" },
    { id: 63, artist: "Zeca Pagodinho", title: "Maneiras", url: "https://www.cifraclub.com.br/zeca-pagodinho/maneiras/", localHref: "/artists/zeca-pagodinho/maneiras" },
    { id: 64, artist: "G.R.E.S União da Ilha do Governador", title: "É Hoje", url: "https://www.cifraclub.com.br/uniao-da-ilha-rj/e-hoje-dia/", localHref: "/artists/uniao-da-ilha-rj/e-hoje-dia" },
    { id: 65, artist: "Grupo Fundo de Quintal / Grupo Revelação", title: "Vai Lá, Vai Lá", url: "https://www.cifraclub.com.br/fundo-de-quintal/vai-la-vai-la/", localHref: "/artists/fundo-de-quintal/vai-la-vai-la" },
    { id: 66, artist: "Martinho da Vila", title: "Disritmia", url: "https://www.cifraclub.com.br/martinho-da-vila/disritmia/", note: "Cifra Club", localHref: "/artists/martinho-da-vila/disritmia" },
    { id: 67, artist: "Adoniran Barbosa / Demônios da Garoa", title: "Saudosa Maloca", url: "https://www.cifraclub.com.br/adoniran-barbosa/saudosa-maloca/", localHref: "/artists/adoniran-barbosa/saudosa-maloca" },
    { id: 68, artist: "Novos Baianos", title: "Brasil Pandeiro", url: "https://www.cifraclub.com.br/os-novos-baianos/brasil-pandeiro/", localHref: "/artists/os-novos-baianos/brasil-pandeiro" },
    { id: 69, artist: "Jorge Ben Jor / SPC", title: "Ive Brussel", url: "https://www.cifraclub.com.br/jorge-ben-jor/ive-brussel/", note: "YouTube", localHref: "/artists/jorge-ben-jor/ive-brussel" },
    { id: 70, artist: "Os Originais do Samba / Grupo Revelação", title: "Falador Passa Mal", url: "https://www.cifraclub.com.br/os-originais-do-samba/falador-passa-mal-rapaz/", localHref: "/artists/os-originais-do-samba/falador-passa-mal-rapaz" },
    { id: 71, artist: "Jorge Ben Jor", title: "Bebete Vãobora", url: "https://www.cifraclub.com.br/jorge-ben-jor/bebete-vaobora/", note: "Cifra Club", localHref: "/artists/jorge-ben-jor/bebete-vaobora" },
    { id: 72, artist: "Jorge Aragão", title: "Coisa de Pele", url: "https://www.cifraclub.com.br/jorge-aragao/coisa-de-pele/", note: "Cifra Club", localHref: "/artists/jorge-aragao/coisa-de-pele" },
    { id: 73, artist: "Djavan", title: "Flor de Liz", url: "https://www.cifraclub.com.br/djavan/flor-de-lis/", note: "Cifra Club", localHref: "/artists/djavan/flor-de-lis" },
    { id: 74, artist: "Jorge Ben Jor", title: "A Banda do Zé Pretinho", url: "https://www.cifraclub.com.br/jorge-ben-jor/a-banda-do-ze-pretinho/", note: "Cifra Club", localHref: null },
    { id: 75, artist: "Anjos do Inferno / Trio Irakitan", title: "Nega do Cabelo Duro", url: "https://www.cifraclub.com.br/anjos-do-inferno/nega-do-cabelo-duro/", localHref: "/artists/elis-regina/aquarela-do-brasil-nega-do-cabelo-duro" },
    { id: 76, artist: "Elizeth Cardoso", title: "Eu Bebo Sim", url: "https://www.cifraclub.com.br/elisete-cardoso/eu-bebo-sim/", note: "Cifra Club", localHref: "/artists/elisete-cardoso/eu-bebo-sim" },
    { id: 77, artist: "Martinho da Vila", title: "Ex-Amor", url: "https://www.cifraclub.com.br/martinho-da-vila/ex-amor/", note: "Cifra Club", localHref: "/artists/martinho-da-vila/ex-amor" },
    { id: 78, artist: "Jorge Ben Jor", title: "Mas Que Nada", url: "https://www.cifraclub.com.br/jorge-ben-jor/mas-que-nada/", note: "Cifra Club", localHref: "/artists/jorge-ben-jor/mas-que-nada" },
    { id: 79, artist: "Leci Brandão / Grupo Revelação", title: "Zé do Caroço", url: "https://www.cifraclub.com.br/leci-brandao/ze-do-caroco/", note: "YouTube", localHref: "/artists/leci-brandao/ze-do-caroco" }
  ]
};
