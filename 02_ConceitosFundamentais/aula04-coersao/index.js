console.assert(String(123) === '123', 'explicit convertion to string');
console.assert(123 + '' === '123', 'implicity converstion to string');
console.assert(
  ('hello' || 123) === 'hello',
  '|| return the first element if it is truthy'
);
console.assert(
  0 || 123 === 123,
  '|| return the second element if the first element is falsy'
);

console.assert(
  ('hello' && 123) === 123,
  '&& return the second element if the first element is truthy'
);
console.assert((0 && 123) === 0, '&& return the first element if it is falsy');

//--------------------------
const item = {
  name: 'Daniel',
  age: 23,
  // string: chamado primeiro, se não retornar um valor primitivo, chama o valueOf
  toString() {
    return `Name: ${this.name}, Age: ${this.age}`;
  },
  // number: chamado primeiro, se não retornar um valor primitivo, chama o toString
  valueOf() {
    return { hey: 'dude' };
    // return 7;
  },
  // Ele tem prioridade total
  [Symbol.toPrimitive](coersionType) {
    // console.log('trying to convert to', coersionType);

    const type = {
      string: JSON.stringify(this),
      number: '0007'
    };

    return type[coersionType] || type.string;
  }
};

// Em relação a objetos, se a coersão implicita buscar o valor numerico, ele chamará primeiro valueOf(), se resolver para uma string ou boolean, chamará primeiro o toString()

// console.log('item', item + 0);
// console.log('item', ''.concat(item));
// console.log('explicita string', String(item));
// // vai retornar NaN pois o valueOf não retornou um primitivo e o toString retornou string
// console.log('explicita number', Number(item));

// console.log('String', String(item));
// console.log('Number', Number(item));
// // chama a conversão default -> que na verdade é o boolean
// console.log('Date', new Date(item));

console.assert(
  item + 0 == '{"name":"Daniel","age":23}0',
  'default coersion to string'
);
console.log('!!item is true?', !!item);
console.log('string.concat', 'Ae'.concat(item));
console.log('implicit + explicit coersion', item == String(item));

const item2 = { ...item, name: 'Zé', age: 20 };

console.assert(item2.name === 'Zé' && item2.age === 20);
