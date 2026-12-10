const TextProcessorFluentAPI = require('./textProcessorFluentAPI');

// A ideia do padrão Facade é abstrair a execução.
// Fornece uma interface simplificada para um corpo de código complexo.

class TextProcessorFacade {
  #textProcessorFluentAPI;
  constructor(text) {
    this.#textProcessorFluentAPI = new TextProcessorFluentAPI(text);
  }

  getPeopleFromPDF() {
    return this.#textProcessorFluentAPI
      .extractPeopleData()
      .divideTextInColumns()
      .removeEmptyCharacters()
      .mapPerson()
      .build();
  }
}

module.exports = TextProcessorFacade;
