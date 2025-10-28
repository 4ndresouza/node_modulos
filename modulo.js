const os = require('os');
const {converterByteToMb} = require('./util/conversor.js')
const chalk = require('chalk');
const tipo = os.type();
const plataforma = os.plataforma();
const memoria_livree = os.freemem();

console.log(chalk.blue.bold(`=== Informação do sistema ===\n`));

console.log(`Tipo: ${plataforma}`);
console.log(`Tipo: ${tipo}`)
console.log(`Tipo: ${os.release()}`);
console.log(`Tipo: ${memoria_livre} bytes`);
console.log(`Tipo: ${converterByteToMb(memoria_livre)} MB`);
