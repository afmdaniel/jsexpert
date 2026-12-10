const sinon = require('sinon');
const { deepStrictEqual } = require('assert');
const Service = require('./service');
const BASE_URL_1 = 'https://swapi.dev/api/planets/1/';
const BASE_URL_2 = 'https://swapi.dev/api/planets/2/';
const mocks = {
  tatooine: require('./mocks/tatooine.json'),
  alderaan: require('./mocks/alderaan.json')
};

(async () => {
  // DESSA FORMA, O TESTE SEMPRE BATERIA NA INTERNET, ENTÃO FICARIAMOS DEPENDENTE DO SERVIÇO DA API PARA QUE O TESTE PASSE
  // {
  //   const service = new Service();
  //   const withoutStub = await service.makeRequest(BASE_URL_2);
  //   console.log(JSON.stringify(withoutStub));
  // }

  const service = new Service();
  /*
  var stub = sinon.stub(object, "method");
  Note that it’s usually better practice to stub individual methods, particularly on objects that you don’t understand or control all the methods for (e.g. library dependencies).
  Stubbing individual methods tests intent more precisely and is less susceptible to unexpected behavior as the object’s code evolves. 
 */
  const stub = sinon.stub(service, service.makeRequest.name);

  /*
  stub.withArgs(arg1[, arg2, ...]);
  Stubs the method only for the provided arguments.
  This is useful to be more expressive in your assertions, where you can access the spy with the same call. It is also useful to create a stub that can act differently in response to different arguments.
  Uses deep comparison for objects and arrays. Use stub.withArgs(sinon.match.same(obj)) for strict comparison
  */
  stub.withArgs(BASE_URL_1).resolves(mocks.tatooine);
  stub.withArgs(BASE_URL_2).resolves(mocks.alderaan);

  // ABRE AS CHAVES PARA CRIAR UM NOVO CONTEXTO (CLOSURE)
  {
    const expected = {
      name: 'Tatooine',
      surfaceWater: '1',
      appearedIn: 5
    };

    const results = await service.getPlanets(BASE_URL_1);
    deepStrictEqual(results, expected);
  }

  {
    const expected = {
      name: 'Alderaan',
      surfaceWater: '40',
      appearedIn: 2
    };

    const results = await service.getPlanets(BASE_URL_2);
    deepStrictEqual(results, expected);
  }
})();
