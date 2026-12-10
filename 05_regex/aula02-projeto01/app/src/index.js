'use strict'; // No node não precisa disso explicito. Ele já roda nativamente no strict mode;

const { readFile } = require('fs/promises');
const { join } = require('path');
const pdf = require('pdf-parse');

(async () => {
  const dataBuffer = await readFile(
    join(__dirname, './../../../docs/contrato.pdf')
  );
  const data = await pdf(dataBuffer);

  console.log(data.text);
})();
