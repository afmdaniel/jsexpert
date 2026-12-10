const assert = require('assert');

function* calculation(arg1, arg2) {
  yield arg1 * arg2;
}

function* main() {
  yield 'Hello';
  yield '-';
  yield* calculation(20, 20); // se não colocar or *, o JS não vai entender que é pra executar essa função
}

/**
 * Por padrão, o generator da vem com a função next, tem a função return
 * cada vez que chama o next, ele retorna um objeto com "value" e "done". toda vez que o done for TRUE significa que terminou a execução, a lista inteira foi retornada
 */
const generator = main();
// console.log(generator.next());
// console.log(generator.next());
// console.log(generator.next());

assert.deepStrictEqual(generator.next(), { value: 'Hello', done: false });
assert.deepStrictEqual(generator.next(), { value: '-', done: false });
assert.deepStrictEqual(generator.next(), { value: 400, done: false });

// PODE-SE OBTER TODOS OS DADOS DO GENERATOR UTILIZANDO OS ITERADORES
assert.deepStrictEqual(Array.from(main()), ['Hello', '-', 400]);
assert.deepStrictEqual([...main()], ['Hello', '-', 400]);

// ---- async iterators
const { readFile, stat, readdir } = require('fs/promises');

function* promisified() {
  yield readFile(__filename);
  yield Promise.resolve('Hey Dude');
}

// console.log('[...promisified()]', [...promisified()]);
// LOG: [...promisified()] [ Promise { <pending> }, Promise { 'Hey Dude' } ]

Promise.all([...promisified()]).then((results) =>
  console.log(promisified, results)
);
/**
 LOG: [GeneratorFunction: promisified] [
  <Buffer 63 6f 6e 73 74 20 61 73 73 65 72 74 20 3d 20 72 65 71 75 69 72 65 28 27 61 73 73 65 72 74 27 29 3b 0a 0a 66 75 6e 63 74 69 6f 6e 2a 20 63 61 6c 63 75 ... 1412 more bytes>,
  'Hey Dude'
]
 */

async function* systemInfo() {
  const file = await readFile(__filename);
  yield { file: file.toString() };

  const { size } = await stat(__filename);
  yield { size };

  const dir = await readdir(__dirname);
  yield { dir };
}

(async () => {
  for await (const item of systemInfo()) {
    console.log('systemInfo', item);
  }
})();

// function* erroGenerator() {
//   yield 1;
//   throw new Error('ERRO LANCADO');
//   // DEPOIS QUE UM ERRO É LANÇADO, A EXECUÇÃO NÃO VOLTA MAIS, MESMO QUE TENHA SIDO CAPTURADO FORA

//   yield 2;
// }

// const g = erroGenerator();

// console.log(g.next());
// try {
//   console.log(g.next());
// } catch (error) {
//   console.log(error);
// }

// console.log(g.next());

function* contador() {
  const x = yield 1; // (1)
  const y = yield x + 1; // (2)
  return y * 2; // (3)
}

const gen = contador();

// console.log(gen.next().value); // Linha A -> Executa até o primeiro yield
// console.log(gen.next(10).value); // Linha B -> O valor 10 é passado para o PRIMEIRO yield (anterior) (linha 1), ou seja x = 10
// console.log(gen.next(5).value); // Linha C -> o valor 5 é pasado para Y = 5;

assert(gen.next().value, 1);
assert(gen.next(10).value, 11);
assert(gen.next(5).value, 10);
