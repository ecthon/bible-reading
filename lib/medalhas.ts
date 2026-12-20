import { allBooks, type ReadingState } from "@/lib/reading-plan";

export type Medal = {
  id: string;
  nome: string;
  imagem: string;
  descricao: string;
  desbloqueio: string;
  livros: string[];
};

export const medals: Medal[] = [
  {
    id: "criacao",
    nome: "Criação",
    imagem: "/medalhas/01-livro-genesis.jpg",
    descricao:
      "Celebra o princípio de todas as coisas, a criação do mundo e o início da história bíblica.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Gênesis.",
    livros: ["Gênesis"],
  },
  {
    id: "libertacao",
    nome: "Libertação",
    imagem: "/medalhas/02-livro-exodo.jpg",
    descricao:
      "Representa a libertação do povo de Israel do Egito e a travessia do Mar Vermelho.",
    desbloqueio: "Concluir a leitura de todos os capítulos do livro de Êxodo.",
    livros: ["Êxodo"],
  },
  {
    id: "alianca",
    nome: "Aliança",
    imagem: "/medalhas/03-livro-pentateuco.jpg",
    descricao:
      "Celebra a aliança entre Deus e seu povo, suas promessas e os fundamentos da Lei.",
    desbloqueio: "Concluir a leitura dos cinco livros do Pentateuco.",
    livros: ["Gênesis", "Êxodo", "Levítico", "Números", "Deuteronômio"],
  },
  {
    id: "coragem",
    nome: "Coragem",
    imagem: "/medalhas/04-livro-josue.jpg",
    descricao:
      "Representa a coragem de Josué e a confiança em Deus diante dos desafios.",
    desbloqueio: "Concluir a leitura de todos os capítulos do livro de Josué.",
    livros: ["Josué"],
  },
  {
    id: "redencao",
    nome: "Redenção",
    imagem: "/medalhas/05-livro-rute.jpg",
    descricao:
      "Simboliza a fidelidade, a providência e o resgate familiar na história de Rute e Boaz.",
    desbloqueio: "Concluir a leitura de todos os capítulos do livro de Rute.",
    livros: ["Rute"],
  },
  {
    id: "restauracao",
    nome: "Restauração",
    imagem: "/medalhas/06-livro-neemias.jpg",
    descricao:
      "Celebra a perseverança e a reconstrução das muralhas de Jerusalém.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Neemias.",
    livros: ["Neemias"],
  },
  {
    id: "proposito",
    nome: "Propósito",
    imagem: "/medalhas/07-livro-ester.jpg",
    descricao:
      "Representa a missão de Ester e sua coragem para proteger seu povo.",
    desbloqueio: "Concluir a leitura de todos os capítulos do livro de Ester.",
    livros: ["Ester"],
  },
  {
    id: "paciencia",
    nome: "Paciência",
    imagem: "/medalhas/08-livro-jo.jpg",
    descricao:
      "Simboliza a perseverança e a esperança em Deus mesmo durante as provações.",
    desbloqueio: "Concluir a leitura de todos os capítulos do livro de Jó.",
    livros: ["Jó"],
  },
  {
    id: "louvor",
    nome: "Louvor",
    imagem: "/medalhas/09-livro-salmos.jpg",
    descricao:
      "Celebra a adoração, as orações e os cânticos de gratidão a Deus.",
    desbloqueio: "Concluir a leitura de todos os salmos.",
    livros: ["Salmos"],
  },
  {
    id: "sabedoria",
    nome: "Sabedoria",
    imagem: "/medalhas/10-livro-proverbios.jpg",
    descricao:
      "Representa a busca pela sabedoria e pela orientação divina nas decisões da vida.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Provérbios.",
    livros: ["Provérbios"],
  },
  {
    id: "reflexao",
    nome: "Reflexão",
    imagem: "/medalhas/11-livro-eclesiastes.jpg",
    descricao:
      "Convida à reflexão sobre o tempo, os ciclos da vida e o verdadeiro sentido da existência.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Eclesiastes.",
    livros: ["Eclesiastes"],
  },
  {
    id: "amor",
    nome: "Amor",
    imagem: "/medalhas/12-livro-cantares.jpg",
    descricao:
      "Celebra a beleza do amor, a união e a reciprocidade expressas na poesia bíblica.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Cântico dos Cânticos.",
    livros: ["Cânticos"],
  },
  {
    id: "profecia",
    nome: "Profecia",
    imagem: "/medalhas/13-livro-profeticos.jpg",
    descricao:
      "Representa as mensagens, advertências e promessas transmitidas pelos profetas.",
    desbloqueio:
      "Concluir a leitura de todos os livros proféticos do Antigo Testamento.",
    livros: [
      "Isaías",
      "Jeremias",
      "Lamentações",
      "Ezequiel",
      "Daniel",
      "Oseias",
      "Joel",
      "Amós",
      "Obadias",
      "Jonas",
      "Miqueias",
      "Naum",
      "Habacuque",
      "Sofonias",
      "Ageu",
      "Zacarias",
      "Malaquias",
    ],
  },
  {
    id: "esperanca",
    nome: "Esperança",
    imagem: "/medalhas/14-livro-isaias.jpg",
    descricao:
      "Simboliza a renovação das forças e a esperança nas promessas de Deus.",
    desbloqueio: "Concluir a leitura de todos os capítulos do livro de Isaías.",
    livros: ["Isaías"],
  },
  {
    id: "arrependimento",
    nome: "Arrependimento",
    imagem: "/medalhas/15-livro-jonas.jpg",
    descricao:
      "Representa o arrependimento, a misericórdia divina e a oportunidade de recomeçar.",
    desbloqueio: "Concluir a leitura de todos os capítulos do livro de Jonas.",
    livros: ["Jonas"],
  },
  {
    id: "evangelho",
    nome: "Evangelho",
    imagem: "/medalhas/16-livro-evangelhos.jpg",
    descricao:
      "Celebra as boas-novas e o conhecimento da vida, dos ensinamentos, da morte e da ressurreição de Jesus Cristo.",
    desbloqueio:
      "Concluir a leitura dos quatro Evangelhos: Mateus, Marcos, Lucas e João.",
    livros: ["Mateus", "Marcos", "Lucas", "João"],
  },
  {
    id: "pentecostes",
    nome: "Pentecostes",
    imagem: "/medalhas/17-livro-atos.jpg",
    descricao:
      "Celebra a manifestação do Espírito Santo e a expansão da Igreja primitiva.",
    desbloqueio: "Concluir a leitura de todos os capítulos do livro de Atos.",
    livros: ["Atos"],
  },
  {
    id: "graca",
    nome: "Graça",
    imagem: "/medalhas/18-livro-romanos.jpg",
    descricao:
      "Representa a graça de Deus concedida por meio de Jesus Cristo e a libertação do pecado.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Romanos.",
    livros: ["Romanos"],
  },
  {
    id: "unidade",
    nome: "Unidade",
    imagem: "/medalhas/19-livro-efesios.jpg",
    descricao:
      "Simboliza a comunhão, o amor fraternal e a unidade do corpo de Cristo.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Efésios.",
    livros: ["Efésios"],
  },
  {
    id: "alegria",
    nome: "Alegria",
    imagem: "/medalhas/20-livro-filipenses.jpg",
    descricao:
      "Celebra a alegria no Senhor, a gratidão e o contentamento mesmo nas dificuldades.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Filipenses.",
    livros: ["Filipenses"],
  },
  {
    id: "fe",
    nome: "Fé",
    imagem: "/medalhas/21-livro-hebreus.jpg",
    descricao:
      "Representa a confiança nas promessas de Deus e a firmeza da fé diante das adversidades.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Hebreus.",
    livros: ["Hebreus"],
  },
  {
    id: "revelacao",
    nome: "Revelação",
    imagem: "/medalhas/22-livro-apocalipse.jpg",
    descricao:
      "Simboliza os mistérios revelados, a vitória do Cordeiro e a esperança da vida eterna.",
    desbloqueio:
      "Concluir a leitura de todos os capítulos do livro de Apocalipse.",
    livros: ["Apocalipse"],
  },
  {
    id: "promessa",
    nome: "Promessa",
    imagem: "/medalhas/23-livro-antigo-testamento.jpg",
    descricao:
      "Celebra a jornada pelas origens, alianças, leis, histórias, poemas e profecias do Antigo Testamento.",
    desbloqueio: "Concluir a leitura de todos os livros do Antigo Testamento.",
    livros: [
      "Gênesis",
      "Êxodo",
      "Levítico",
      "Números",
      "Deuteronômio",
      "Josué",
      "Juízes",
      "Rute",
      "1 Samuel",
      "2 Samuel",
      "1 Reis",
      "2 Reis",
      "1 Crônicas",
      "2 Crônicas",
      "Esdras",
      "Neemias",
      "Ester",
      "Jó",
      "Salmos",
      "Provérbios",
      "Eclesiastes",
      "Cânticos",
      "Isaías",
      "Jeremias",
      "Lamentações",
      "Ezequiel",
      "Daniel",
      "Oseias",
      "Joel",
      "Amós",
      "Obadias",
      "Jonas",
      "Miqueias",
      "Naum",
      "Habacuque",
      "Sofonias",
      "Ageu",
      "Zacarias",
      "Malaquias",
    ],
  },
  {
    id: "salvacao",
    nome: "Salvação",
    imagem: "/medalhas/24-livro-novo-testamento.jpg",
    descricao:
      "Celebra a mensagem da salvação, a vida e a ressurreição de Jesus Cristo e a esperança da vida eterna.",
    desbloqueio: "Concluir a leitura de todos os livros do Novo Testamento.",
    livros: [
      "Mateus",
      "Marcos",
      "Lucas",
      "João",
      "Atos",
      "Romanos",
      "1 Coríntios",
      "2 Coríntios",
      "Gálatas",
      "Efésios",
      "Filipenses",
      "Colossenses",
      "1 Tessalonicenses",
      "2 Tessalonicenses",
      "1 Timóteo",
      "2 Timóteo",
      "Tito",
      "Filemom",
      "Hebreus",
      "Tiago",
      "1 Pedro",
      "2 Pedro",
      "1 João",
      "2 João",
      "3 João",
      "Judas",
      "Apocalipse",
    ],
  },
];

export function medalProgress(medal: Medal, readChapters: ReadingState) {
  let read = 0;
  let total = 0;
  for (const name of medal.livros) {
    const book = allBooks.find((b) => b.name === name);
    if (!book) continue;
    total += book.chapters;
    read += Object.keys(readChapters[book.abbreviation] ?? {}).length;
  }
  return { read, total, unlocked: total > 0 && read >= total };
}
