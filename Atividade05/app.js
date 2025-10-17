// 1) População dos países A e B
function calcularAnosPopulacao() {
    let popA = 80000;
    let popB = 200000;
    let taxaA = 0.03;
    let taxaB = 0.015;
    let anos = 0;

    while (popA < popB) {
        popA += popA * taxaA;
        popB += popB * taxaB;
        anos++;
    }
    console.log(`Serão necessários ${anos} anos para que a população do país A ultrapasse ou iguale a população do país B.`);
}
calcularAnosPopulacao();

// 2) Contar pares e ímpares
function contarParesImpares() {
    let pares = 0;
    let impares = 0;
    for (let i = 0; i < 10; i++) {
        let num = parseInt(prompt(`Digite o ${i + 1}º número inteiro:`));
        if (num % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }
    console.log(`Quantidade de números pares: ${pares}`);
    console.log(`Quantidade de números ímpares: ${impares}`);
}
// contarParesImpares(); // Descomente para executar

// 3) Menor, maior e soma de N números
function analisarNumeros() {
    let N = parseInt(prompt("Quantos números você deseja informar?"));
    let menor = null;
    let maior = null;
    let soma = 0;

    for (let i = 0; i < N; i++) {
        let num = parseFloat(prompt(`Digite o ${i + 1}º número:`));
        if (menor === null || num < menor) menor = num;
        if (maior === null || num > maior) maior = num;
        soma += num;
    }
    console.log(`Menor valor: ${menor}`);
    console.log(`Maior valor: ${maior}`);
    console.log(`Soma dos valores: ${soma}`);
}
// analisarNumeros(); // Descomente para executar

// 4) Salário atual do funcionário
function salarioAtual() {
    let salario = 1000;
    let ano = 1996;
    let percentual = 0.0015; // 0,15%
    salario += salario * percentual;

    while (ano < new Date().getFullYear()) {
        percentual *= 2;
        salario += salario * percentual;
        ano++;
    }
    console.log(`Salário atual do funcionário: R$ ${salario.toFixed(2)}`);
}
salarioAtual();

// 4b) Versão com salário inicial informado pelo usuário
function salarioAtualUsuario() {
    let salario = parseFloat(prompt("Informe o salário inicial do funcionário:"));
    let ano = 1996;
    let percentual = 0.0015;
    salario += salario * percentual;

    while (ano < new Date().getFullYear()) {
        percentual *= 2;
        salario += salario * percentual;
        ano++;
    }
    console.log(`Salário atual do funcionário: R$ ${salario.toFixed(2)}`);
}
// salarioAtualUsuario(); // Descomente para executar

// 5) Área e perímetro do círculo
function circuloAreaPerimetro() {
    let raio = parseFloat(prompt("Informe o raio do círculo:"));
    let area = Math.PI * Math.pow(raio, 2);
    let perimetro = 2 * Math.PI * raio;
    console.log(`Área do círculo: ${area.toFixed(2)}`);
    console.log(`Perímetro do círculo: ${perimetro.toFixed(2)}`);
}
// circuloAreaPerimetro(); // Descomente para executar

// 6) Retorno de investimento
function retornoInvestimento() {
    let capital = parseFloat(prompt("Informe o capital inicial investido:"));
    let taxa = parseFloat(prompt("Informe a taxa de juros mensal (em %):")) / 100;
    let tempo = parseInt(prompt("Informe o tempo do investimento (em meses):"));
    let montante = capital * Math.pow(1 + taxa, tempo);
    console.log(`Montante após ${tempo} meses: R$ ${montante.toFixed(2)}`);
}
// retornoInvestimento(); // Descomente para executar