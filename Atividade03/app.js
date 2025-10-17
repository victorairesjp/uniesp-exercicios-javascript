const nomes = ["Ana", "Bruno", "Carlos", "Diana", "Eduardo"];
console.log("Terceiro nome:", nomes[2]);

nomes.push("Fernanda");
nomes.unshift("Gabriel");
console.log("Array após adicionar nomes:", nomes);

nomes.pop();
console.log("Array após remover o último nome:", nomes);

const numeros = [2, 4, 6, 8];
const dobrados = numeros.map(num => num * 2);
console.log("Números dobrados:", dobrados);

const lista = [1, 3, 5, 7, 9];
const maioresQueCinco = lista.filter(num => num > 5);
console.log("Números maiores que 5:", maioresQueCinco);