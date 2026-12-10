// TEM AS PROPRIEDADES QUE VÃO SE REPETIR EM TODOS OS MODELOS;
// TODAS AS CLASSE QUE GERALMENTE PODE SER REAPROVEITADAS POR TODAS AS CLASSES DESSA CAMADA, COLOCAMOS DENTRO DE BASE

class Base {
  constructor({ id, name }) {
    this.id = id;
    this.name = name;
  }
}

module.exports = Base;
