const assert = require('assert');

const obj = {};
const arr = [];
const fn = () => {};

// iternamente, objetos literais viram funcoes explicitas (Array, String, Number, Date, Function);
console.log('new Object() is {}?', new Object().__proto__ === obj.__proto__);
assert.deepStrictEqual(new Object().__proto__, obj.__proto__);
// console.log('new Array() is []?', new Array().__proto__ === arr.__proto__);
// console.log('new Function() is fn?', new Function().__proto__ === fn.__proto__);

// __proto__ é a referência do valor da propriedade prototype da função construtora;
console.log(
  'obj.__proto__ === Object.prototype',
  obj.__proto__ === Object.prototype
);
assert.deepStrictEqual(obj.__proto__, Object.prototype);

console.log(
  'arr.__proto__ === Array.prototype',
  arr.__proto__ === Array.prototype
);
assert.deepStrictEqual(arr.__proto__, Array.prototype);

console.log(
  'fn.__proto__ === Function.prototype',
  fn.__proto__ === Function.prototype
);
assert.deepStrictEqual(fn.__proto__, Function.prototype);

// o __proto__ de Object.prototype é null
console.log('obj.__proto__.__proto__', obj.__proto__.__proto__);

// ---------
console.log('------------');

/*
o return dentro dela está retornando explicitamente um objeto diferente do que seria criado automaticamente usando this.
Isso significa que o objeto criado a partir dessa função não terá seu protótipo associado à função construtora e, portanto, não herda suas propriedades e métodos.
*/

// function Employee() {
//   this.nome = 'daniel';
// }
// function Employee2() {
//   return { nome: 'daniel' };
// }

// Employee.prototype.teste = () => 'teste';
// Employee2.prototype.teste = () => 'teste';

// console.log(
//   'Employee.__proto__ === Function.prototype',
//   Employee.__proto__ === Function.prototype
// );
// assert.deepStrictEqual(Employee.__proto__, Function.prototype);

// const e = new Employee();
// const e2 = new Employee2();
// assert.deepStrictEqual(e, e2);
// console.log('Employee.prototype', Employee.prototype);
// console.log('Employee2.prototype', Employee2.prototype);
// console.log('e.__proto__', e.__proto__);
// console.log('e2.__proto__', e2.__proto__);
// console.log(e.teste());
// console.log(e2.teste());

function Employee() {}
Employee.prototype.salary = () => 'salary**';

function Supervisor() {}

// herda a instancia de employee
Supervisor.prototype = Object.create(Employee.prototype);
console.log(
  'Supervisor.prototype.__proto__ === Employee.prototype',
  Supervisor.prototype.__proto__ === Employee.prototype
);
// Ao instanciar um Supervior, ele vai receber no __proto__ o prototype de Supervisor, que por sua vez, em sua propriedade __proto__ armazena o Prototype de Employee.
// Então numa buscar recursiva pelos __proto__, envetualmente baterá nas propriedade e métodos de Employee;

Supervisor.prototype.profitShare = () => 'profitShare**';

function Manager() {}
Manager.prototype = Object.create(Supervisor.prototype);
// o __proto__ do Manager.prototype recebe o Supervisor.prototype;
// quando criar uma instancia do Manager, esta instancia receberá em seu __proto__ o Manager.prototype, que em seu __proto__ sem o Supervisor.Prototype, cujo __proto__ tem o Employee.prototype;

Manager.prototype.monthlyBonuses = () => 'monthlyBonuses**';

// Podemos chamar via protoype, mas se tentar chamar direto dá erro;
// console.log('Manager.prototype.salary()', Manager.prototype.salary()); // aqui, o __proto__ do Manager.prototype tem o salary()
// console.log('Manager.__proto__', Manager.__proto__);
// console.log('Manager.salary', Manager.salary()); // aqui o __proto__ do Manager não temo salary()

// Se não chamar o 'new', o primeiro __proto__ vai ser sempre a intancia de Function, sem herdar nossas classes;
// Para acessar as classe sem o new, pode acessar direto via prototype;
console.log(
  'Manager.prototype.__proto__ === Supervisor.prototype',
  Manager.prototype.__proto__ === Supervisor.prototype
);
assert.deepStrictEqual(Manager.prototype.__proto__, Supervisor.prototype);
console.log(
  'Supervisor.prototype === Manager.prototype.__proto__',
  Supervisor.prototype === Manager.prototype.__proto__
);
assert.deepStrictEqual(Supervisor.prototype, Manager.prototype.__proto__);
console.log(
  'Employee.prototype === Manager.prototype.__proto__.__proto__',
  Employee.prototype === Manager.prototype.__proto__.__proto__
);
assert.deepStrictEqual(
  Employee.prototype,
  Manager.prototype.__proto__.__proto__
);

console.log('----------');

// quando chamamos o 'new' o __proto__ rece o prototype
const manager = new Manager();

console.log(
  'manager.__proto__: %s, manager.salary(): %s',
  manager.__proto__,
  manager.salary()
);

console.log('----------');

console.log('manager.salary()', manager.salary());
console.log('manager.profitShare()', manager.profitShare());
console.log('manager.monthlyBonuses()', manager.monthlyBonuses());

console.log('----------');

assert.deepStrictEqual(Manager.prototype, manager.__proto__);
assert.deepStrictEqual(Supervisor.prototype, manager.__proto__.__proto__);
assert.deepStrictEqual(
  Employee.prototype,
  manager.__proto__.__proto__.__proto__
);
assert.deepStrictEqual(
  Object.prototype,
  manager.__proto__.__proto__.__proto__.__proto__
);
assert.deepStrictEqual(
  null,
  manager.__proto__.__proto__.__proto__.__proto__.__proto__
);

console.log('----------');

class T1 {
  ping() {
    return 'ping';
  }
}

class T2 extends T1 {
  pong() {
    return 'pong';
  }
}

class T3 extends T2 {
  shoot() {
    return 'shoot';
  }
}

assert.deepStrictEqual(T1.prototype, T2.prototype.__proto__);
assert.deepStrictEqual(T2.prototype, T3.prototype.__proto__);
assert.deepStrictEqual(T1.prototype, T3.prototype.__proto__.__proto__);

const t3 = new T3();

assert.deepStrictEqual(t3.__proto__, T3.prototype);
assert.deepStrictEqual(t3.__proto__.__proto__, T2.prototype);
assert.deepStrictEqual(t3.__proto__.__proto__.__proto__, T1.prototype);
assert.deepStrictEqual(
  t3.__proto__.__proto__.__proto__.__proto__,
  Object.prototype
);
assert.deepStrictEqual(
  t3.__proto__.__proto__.__proto__.__proto__.__proto__,
  null
);

console.log('t3.ping()', t3.ping());
console.log('t3.pong()', t3.pong());
console.log('t3.shoot()', t3.shoot());
