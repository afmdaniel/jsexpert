// O objetivo do fluent api é executar tarefas como um pipeline e no fim chama o build. Muito simular ao padrão Builder;
class TextProcessorFluentAPI {
  // propriedade privada!
  #content;
  constructor(content) {
    this.#content = content;
  }

  extractPeopleData() {
    return this;
  }

  build() {
    return this.#content;
  }
}
