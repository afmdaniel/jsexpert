import DraftLog from 'draftlog';
import chalk from 'chalk';
import chalkTable from 'chalk-table';
import readline from 'readline';
import Person from './person.js';

// as classes "controllers" (controladoras) geralmente se referem às partes da aplicação responsáveis por lidar com a entrada, processamento e saída das ações do usuário ou de sistemas externos.
export default class TerminalController {
  constructor() {
    this.print = {};
    this.data = {};
  }

  initializeTerminal(database, language) {
    DraftLog(console).addLineListener(process.stdin);

    this.terminal = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    this.initializeTable(database, language);
  }

  initializeTable(database, language) {
    const data = database.map((item) => new Person(item).formatted(language));
    const table = chalkTable(
      this.getTableOptions(),
      database.map((item) => new Person(item).formatted(language))
    );

    this.print = console.draft(table);
    this.data = data;
  }

  updateTable(item) {
    this.data.push(item);

    this.print(chalkTable(this.getTableOptions(), this.data));
  }

  question(msg = '') {
    return new Promise((resolve) => this.terminal.question(msg, resolve));
  }

  getTableOptions() {
    return {
      leftPad: 2,
      columns: [
        { field: 'id', name: chalk.cyan('ID') },
        { field: 'vehicles', name: chalk.cyan('Vehicles') },
        { field: 'kmTraveled', name: chalk.cyan('KM Traveled') },
        { field: 'from', name: chalk.cyan('FROM') },
        { field: 'to', name: chalk.cyan('TO') }
      ]
    };
  }

  closeTerminal() {
    this.terminal.close();
  }
}
