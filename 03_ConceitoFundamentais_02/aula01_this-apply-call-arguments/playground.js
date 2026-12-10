// NESSE EXEMPLO EM INTERCEPTO A FUNCAO TOFIXED PARA FAZER QUALQUER COISA QUE EU QUISER E DEPOIS CHAMO A FUNCAO CORRETAMENTE
// PASSANDO PARA ELA O OBJETO 'THIS' CORRETO

const toFixed = Number.prototype.toFixed; // salvei a funcao em uma variável auxiliar

Number.prototype.toFixed = function () {
  console.log(this);
  console.log(arguments);

  console.log('Exemplo com call');

  // CHAMO A FUNÇÃO ORIGINAL PASSANDO A INTANCIA COMO 'THIS' E OS ARGUMENTOS ORIGINAIS
  return toFixed.call(this, ...arguments);
};

// Number.prototype.toFixed = function () {
//   console.log(this);
//   console.log(arguments);

//   console.log('Exemplo com apply');

//   // CHAMO A FUNÇÃO ORIGINAL PASSANDO A INTANCIA COMO 'THIS' E OS ARGUMENTOS ORIGINAIS
//   return toFixed.apply(this, arguments);
// };

console.log((1123.213123).toFixed(2));
