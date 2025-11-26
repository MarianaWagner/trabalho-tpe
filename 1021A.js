// Beecrowd 1021 - Notas e Moedas
// Solução em JavaScript

// Lê o valor monetário
const input = require('fs').readFileSync('/dev/stdin', 'utf8');
const valor = parseFloat(input.trim());

// Converte para centavos para evitar problemas de precisão
let centavos = Math.round(valor * 100);

// Valores das notas em centavos
const notas = [10000, 5000, 2000, 1000, 500, 200];
const nomesNotas = [100.00, 50.00, 20.00, 10.00, 5.00, 2.00];

// Valores das moedas em centavos
const moedas = [100, 50, 25, 10, 5, 1];
const nomesMoedas = [1.00, 0.50, 0.25, 0.10, 0.05, 0.01];

console.log('NOTAS:');
for (let i = 0; i < notas.length; i++) {
    let quantidade = Math.floor(centavos / notas[i]);
    centavos = centavos % notas[i];
    console.log(`${quantidade} nota(s) de R$ ${nomesNotas[i].toFixed(2)}`);
}

console.log('MOEDAS:');
for (let i = 0; i < moedas.length; i++) {
    let quantidade = Math.floor(centavos / moedas[i]);
    centavos = centavos % moedas[i];
    console.log(`${quantidade} moeda(s) de R$ ${nomesMoedas[i].toFixed(2)}`);
}

