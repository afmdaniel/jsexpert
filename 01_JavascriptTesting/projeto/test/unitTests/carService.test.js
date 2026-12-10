const { describe, it, before, beforeEach, afterEach } = require('mocha');
const { join } = require('path');
const { expect } = require('chai');
const sinon = require('sinon');
const { CarService } = require('../../src/service');
const { Transaction } = require('../../src/entities');

const carsDataBase = join(__dirname, '../../database', 'cars.json');

const mocks = {
  validCarCategory: require('../mocks/valid-carCategory.json'),
  validCar: require('../mocks/valid-car.json'),
  validCostumer: require('../mocks/valid-costumer.json')
};

describe('CarService Suite Tests', () => {
  let carService = {};
  let sandbox = {};

  before(() => {
    carService = new CarService({
      cars: carsDataBase
    });
  });

  beforeEach(() => {
    sandbox = sinon.createSandbox();
  });

  afterEach(() => {
    sandbox.restore();
  });

  // COMO GARANTO QUE TESTEI VEZES O SUFICIENTE PRA GARANTIR QUE O TESTE TA PASSANDO?
  it('should retrive random position from an array', () => {
    const data = [0, 1, 2];
    const result = carService.getRandomPositionFromArray(data);

    expect(result).to.be.lt(data.length).and.be.gte(0);
  });

  it('should choose the first id from carIds in carCategory', () => {
    const carCategory = mocks.validCarCategory;
    const carIdIndex = 0;

    sandbox
      .stub(carService, carService.getRandomPositionFromArray.name)
      .returns(carIdIndex);

    const result = carService.chooseRandomCar(carCategory);
    const expected = carCategory.carIds[carIdIndex];

    expect(carService.getRandomPositionFromArray.calledOnce).to.be.ok;
    expect(result).to.be.equal(expected);
  });

  it('given a carCategory it should return an available car', async () => {
    const car = mocks.validCar;
    // CRIA UM INSTÂNCIA IMUTÁVEL, POSSO MODIFICAR SEM MODIFICAR O OBJETO PAI;
    const carCategory = Object.create(mocks.validCarCategory);
    carCategory.carIds = [car.id];

    // DAMOS UM STUB NA FUNCAO QUE CHAMARIA PRO DB;
    // ASSUMIMOS QUE ESSA FUNÇÃO FUNCIONA COMO ESPERADO;
    sandbox
      .stub(carService.carRepository, carService.carRepository.find.name)
      .resolves(car);

    sandbox.spy(carService, carService.chooseRandomCar.name);
    // PODERIA SER UM STUB E MOCKAR A SAIDA COMO NO EXEMPLO ANTERIOR;
    // DEPOIS, TESTAVA SE O FIND FOI CHAMADO COM ESSA SAIDA;

    const results = await carService.getAvailableCar(carCategory);
    const expected = car;

    expect(carService.chooseRandomCar.calledOnce).to.be.ok;

    // AQUI GARANTIMOS QUE A CHAMADA PARA O DB FOI FEITA CORRETAMENTE;
    expect(carService.carRepository.find.calledWithExactly(car.id)).to.be.ok;
    expect(results).to.be.deep.equal(expected);
  });

  it('given a carCategory, customer and numberOfDays it should calculate final amount in real', async () => {
    const customer = Object.create(mocks.validCostumer);
    customer.age = 50;

    const carCategory = Object.create(mocks.validCarCategory);
    carCategory.price = 37.6;

    const numberOfDays = 5;

    const expected = carService.currencyFormat.format(244.4);

    // para nao depender de dados estaticos
    // AQUI SÓ ESTOU VALIDADE O CÁLCULO E NÃO O VALOR DA TAXA
    // POR ISSO, ESSE TESTE NÃO DEPENDE DO VALOR DA TAXA
    // ASSUME-SE QUE O VALOR CORRETO FOI PASSADO
    sandbox
      .stub(carService, 'taxesBasedOnAge')
      .get(() => [{ from: 40, to: 50, then: 1.3 }]);

    const result = carService.calculateFinalPrice(
      customer,
      carCategory,
      numberOfDays
    );

    expect(result).to.be.deep.equal(expected);
  });

  it('giver a customer and a car category it should return a transaction receipt', async () => {
    const car = mocks.validCar;
    const carCategory = {
      ...mocks.validCarCategory,
      price: 37.6,
      carIds: [car.id]
    };

    const customer = Object.create(mocks.validCostumer);
    customer.age = 20;

    const numberOfDays = 5;
    const dueDate = '10 de novembro de 2020';

    const now = new Date(2020, 10, 5);
    sandbox.useFakeTimers(now.getTime());

    sandbox
      .stub(carService.carRepository, carService.carRepository.find.name)
      .resolves(car);

    // age: 20, tax: 1.1, categoryPrice: 37.5;
    // 37.6 * 1,1 * 5 days = 206.8
    const expectedAmount = carService.currencyFormat.format(206.8);
    const expected = new Transaction({
      customer,
      car,
      dueDate,
      amount: expectedAmount
    });

    const result = await carService.rent(customer, carCategory, numberOfDays);

    expect(carService.carRepository.find.calledWithExactly(car.id)).to.be.ok;
    expect(result).to.be.deep.equal(expected);
  });
});
