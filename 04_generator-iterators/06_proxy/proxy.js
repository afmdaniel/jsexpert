'use strict';

const Event = require('events');
const event = new Event();
const eventName = 'counter';
event.on(eventName, (msg) => console.log('counter updated', msg));

const myCounter = {
  counter: 0
};

// Nesse caso aqui utilizou o Proxy pra "vigiar" o objeto. Ele cria um novo objeto a partir do objeto passado mas com comportamentos especifico ao setar, buscar e definir propriedades
const proxy = new Proxy(myCounter, {
  set: (target, propertyKey, newValue) => {
    event.emit(eventName, { newValue, key: target[propertyKey] });
    target[propertyKey] = newValue;
    return true;
  },
  get: (object, prop) => {
    // console.log('chamou!', { object, prop })
    return object[prop];
  }
});
// jajá e sempre!
setInterval(function () {
  proxy.counter += 1;
  console.log('[3]: setInterval');
  if (proxy.counter === 10) clearInterval(this);
}, 200);

// futuro
setTimeout(() => {
  proxy.counter = 4;
  console.log('[2]: timeout');
}, 100);

// se quer que executa agora. Mesma coisa que chamar o set timout com 0
setImmediate(() => {
  console.log('[1]: setImmediate', proxy.counter);
});

// executa agora, agorinha, mas acaba com o ciclo de vida do node; é uma má prática
process.nextTick(() => {
  proxy.counter = 2;
  console.log('[0]: nextTick');
});
