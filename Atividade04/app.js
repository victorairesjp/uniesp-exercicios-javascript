function exibirResumo() {
    // Solicita os dados ao usuário
    const preco = parseFloat(prompt("Digite o preço do produto:"));
    const quantidade = parseInt(prompt("Digite a quantidade:"));

    const valorTotal = preco * quantidade;
    
    const desconto = 0.10;
    const valorFinal = valorTotal * (1 - desconto);

    alert(
        `Resumo da compra:\n` +
        `Valor total antes do desconto: R$ ${valorTotal.toFixed(2)}\n` +
        `Valor final com desconto: R$ ${valorFinal.toFixed(2)}`
    );
}

exibirResumo();