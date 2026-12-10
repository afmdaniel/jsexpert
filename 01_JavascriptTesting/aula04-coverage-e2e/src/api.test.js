const assert = require('assert');
const { it, describe } = require('mocha');
const request = require('supertest');

const app = require('./api');

describe('API Suite test', () => {
  describe('/contact', () => {
    it('should request the contact page and return HTTP status 200', async () => {
      const response = await request(app).get('/contact').expect(200);

      assert.deepStrictEqual(response.text, 'contact us page');
    });
  });

  describe('/hello', () => {
    it('should request an inexistent route /hi and redirect to /hello', async () => {
      const response = await request(app).get('/hi').expect(200);

      assert.deepStrictEqual(response.text, 'Hello World!');
    });
  });

  describe('/login', () => {
    it('should login successfully on the login route HTTP status 200', async () => {
      const response = await request(app)
        .post('/login')
        .send({ username: 'DanielFarias', password: '123' })
        .expect(200);

      assert.deepStrictEqual(response.text, 'Logging has succeeded!');
    });

    it('should unnauthorize a request when requesting it using wrong credentials and return HTTP status 401', async () => {
      const response = await request(app)
        .post('/login')
        .send({ username: 'XuxaDaSilva', password: '123' })
        .expect(401);

      // pra testa booleano podemos usar o assert.ok
      assert.ok(response.unauthorized);
      assert.deepStrictEqual(response.text, 'Logging failed!');
    });
  });
});
