'use strict';

const {
  watch,
  promises: { readFile }
} = require('fs');

class File {
  watchHandler(event, filename) {
    console.log('this', this);
    console.log('arguments', arguments); // pega toda a lista de argumentos que são passados para função
    console.log('arguments', Array.prototype.slice.call(arguments)); // Não entendi pq dessa forma trasforma o objeto um array
    // Você precisa criar um array-like em Javascript, pois o slice precisa ser um array or array-like. Você pode fazer isso adicionando a propriedade length:

    this.showContent(filename);
  }

  async showContent(filename) {
    console.log((await readFile(filename)).toString());
  }
}

const file = new File();

// dessa forma, ele ignora o 'this' da classe File
// herda o this do watch!
// watch(__filename, file.watch);

// alternativa para não herdar o this da funcao (utilizando arrow function)
// mas fica feio (?)
// watch(__filename, (event, filename) => file.watch(event, filename));

// podemos deixar explicito qual o contexto que a função deve seguir;
// o bind retorna uma função com o 'this' que se mantem de file, ignorando o watch;
// watch(__filename, file.watch.bind(file));

// a diferenca entre um e outro, é que um vc passa or argumentos como array e outro uma lista de argumentos;
// o 'this' será substitudo pelo objeto passado como primeiro argumento das funções
file.watchHandler.call(
  { showContent: () => console.log('call: hey sinon!') },
  null,
  __filename
);
file.watchHandler.apply(
  { showContent: () => console.log('apply: hey sinon!') },
  [null, __filename]
);
