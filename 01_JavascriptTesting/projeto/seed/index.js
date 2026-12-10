// ARQUIVO CRIADO PARA POPULAR A BASE DE DADOS

const { faker } = require('@faker-js/faker');
const { join } = require('path');
const { writeFile } = require('fs/promises');
const { Car, CarCategory, Costumer } = require('../src/entities');

const seederBaseFolder = join(__dirname, '../', 'database');
const ITEMS_AMOUNT = 2;

const carCategory = new CarCategory({
  id: faker.datatype.uuid(),
  name: faker.vehicle.type(),
  carIds: [],
  price: faker.finance.amount(20, 100)
});

const cars = [];
const costumers = [];
for (let i = 0; i <= ITEMS_AMOUNT; i++) {
  const car = new Car({
    id: faker.datatype.uuid(),
    name: faker.vehicle.vehicle(),
    available: true,
    gasAvailable: true,
    releaseYear: faker.date.past().getFullYear
  });

  carCategory.carIds.push(car.id);
  cars.push(car);

  const costumer = new Costumer({
    id: faker.datatype.uuid(),
    name: faker.name.firstName(),
    age: faker.datatype.number({ min: 18, max: 50 })
  });

  costumers.push(costumer);
}

const write = (filename, data) =>
  writeFile(join(seederBaseFolder, filename), JSON.stringify(data));

(async () => {
  await write('cars.json', cars);
  await write('costumers.json', cars);
  await write('carCategories.json', [carCategory]);
})();
