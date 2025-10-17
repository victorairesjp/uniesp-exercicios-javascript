alert("Seja bem vindo ao sistema de controle de alunos!");
console.log("Sistema de controle de alunos iniciado com sucesso!");

nome = prompt("Digite o nome do aluno:");
p1 = prompt("Digite a primeira nota do aluno:");
p2 = prompt("Digite a segunda nota do aluno:"); 


media = (parseFloat(p1) + parseFloat(p2)) / 2;
let p3 = null;


if (media >= 7) {
    situacao = "Aprovado por média";
} 
else if (media >= 5 && media < 7) {
    situacao = "Recuperação - realizar prova complementar";
    p3 = prompt("Digite a nota da prova complementar:");
    if (parseFloat(p3) >= 6) {
        situacao = "Aprovado na recuperação";
    }
    else {
        situacao = "Reprovado na recuperação";
    }
}
else {
    situacao = "Reprovado por média";
}


console.log("A primeira nota do aluno: " + p1);
console.log("A segunda nota do aluno: " + p2);

if (p3 !== null) {
    console.log("Nota da prova complementar: " + p3);
}

console.log("Média do aluno: " + media);
console.log("Situação do aluno: " + situacao);


// dias de aulas e faltas do aluno

dias_totais = 80;
faltas = prompt("Digite a quantidade de faltas do aluno:");
frequencia = ((dias_totais - parseInt(faltas)) / dias_totais) * 100;
frequencia = parseFloat(frequencia.toFixed(2));
if (frequencia < 75) {
    situacao = "Reprovado por falta";
    console.log("Situação do aluno: " + situacao);
}
else if (frequencia >= 75){
    situacao = "Aprovado por frequência";
    console.log("Situação do aluno: " + situacao);
}
console.log("Numero de aulas no semestre: " + dias_totais);
console.log("Numero de faltas do aluno: " + faltas);
console.log("Frequência do aluno: " + frequencia + "%");
