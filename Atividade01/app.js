/*
Desenvolva um programa que colete dados da altura e o gênero (Masculino ou
Feminino) de 15 pessoas e apresente os seguintes resultados:

- A maior e a menor altura do grupo;
- A média de altura das pessoas do gênero Masculino;
- O número de pessoas do gênero Feminino.
*/

const pessoas = [];
let maiorAltura = 0;
let menorAltura = Infinity;
let somaAlturaHomens = 0;
let totalHomens = 0;
let totalMulheres = 0;

for (let i = 0; i < 15; i++) {
    let altura, genero;

    // Coleta e valida a altura
    while (true) {
        const inputAltura = prompt(`Digite a altura da ${i + 1}ª pessoa (em metros):`);
        if (inputAltura !== null && !isNaN(inputAltura) && parseFloat(inputAltura) > 0) {
            altura = parseFloat(inputAltura);
            break;
        }
        alert("Altura inválida. Por favor, digite um número positivo.");
    }

    // Coleta e valida o gênero
    while (true) {
        const inputGenero = prompt(`Digite o gênero da ${i + 1}ª pessoa (M para Masculino, F para Feminino):`);
        if (inputGenero !== null && (inputGenero.toUpperCase() === 'M' || inputGenero.toUpperCase() === 'F')) {
            genero = inputGenero.toUpperCase();
            break;
        }
        alert("Gênero inválido. Por favor, digite 'M' ou 'F'.");
    }

    pessoas.push({ altura, genero });

    // Atualiza a maior e a menor altura
    if (altura > maiorAltura) {
        maiorAltura = altura;
    }
    if (altura < menorAltura) {
        menorAltura = altura;
    }

    // Processa dados de gênero
    if (genero === 'M') {
        somaAlturaHomens += altura;
        totalHomens++;
    } else {
        totalMulheres++;
    }
}

const mediaAlturaHomens = totalHomens > 0 ? somaAlturaHomens / totalHomens : 0;

// Apresenta os resultados
alert(`Resultados:
- Maior altura do grupo: ${maiorAltura.toFixed(2)}m
- Menor altura do grupo: ${menorAltura.toFixed(2)}m
- Média de altura dos homens: ${mediaAlturaHomens.toFixed(2)}m
- Número de mulheres: ${totalMulheres}
`);


