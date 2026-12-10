const { readFile } = require('fs/promises');

// AQUI NÃO PRECISA TESTAR PQ NÃO TEM REGRA DE NEGÓCIO, APENAS TROCA DE INFORMAÇÕES COM BD
class BaseRepository {
  constructor({ file }) {
    this.file = file;
  }

  async find(itemId) {
    const content = JSON.parse(await readFile(this.file));
    if (!itemId) return content;

    return content.find(({ id }) => id === itemId);
  }
}

module.exports = BaseRepository;
