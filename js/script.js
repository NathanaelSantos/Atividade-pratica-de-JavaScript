// Atividade java-script

// 1. Cadastro de aluno
const nome = "Ana";
let idade = 16;
const matriculado = true;
const endereco = null;

console.log(nome, idade, matriculado, endereco);
console.log(typeof nome, typeof idade, typeof matriculado);


console.log("\n\n\n");
// 2. Estoque da cantina

let estoqueInicial = 30;
let venda = 8;
let recebimento = 12;

estoqueInicial = 30;
console.log("Estoque inicial:", estoqueInicial);

aposVenda = estoqueInicial - venda;
console.log("Após a venda:", aposVenda);

estoqueFinal = aposVenda + recebimento;
console.log("Estoque final:", estoqueFinal);

console.log("\n\n\n");
// 3. Compra de material escolar

const cadernos = 4;
const precoCaderno = 12;
const canetas = 3;
const precoCaneta = 2;
const desconto = 4;
const pessoas = 2;

const totalAntesDesconto = cadernos * precoCaderno + canetas * precoCaneta;
const valorFinal = totalAntesDesconto - desconto;
const valorPorPessoa = valorFinal / pessoas;

console.log("Total antes do desconto: R$", totalAntesDesconto);
console.log("Valor final: R$", valorFinal);
console.log("Cada pessoa paga: R$", valorPorPessoa);


console.log("\n\n\n");
// 4. Comparações com a idade

idade = 18;

console.log("Maior ou igual a 18:", idade >= 18);

console.log("Exatamente igual a 18:", idade === 18);

console.log("Diferente de 20:", idade !== 20);

idade = 20

console.log("Maior ou igual a 18:", idade >= 18);

console.log("Exatamente igual a 18:", idade === 18);

console.log("Diferente de 20:", idade !== 20);

console.log("\n\n\n");
// 5. Resultado da avaliação

let nota = 6.9

if (nota >= 7) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

nota = 7

if (nota >= 7) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

nota = 8

if (nota >= 7) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

console.log("\n\n\n");
// 6. Frete grátis

let compra = 99;
let frete;

if (compra >= 100) {
    frete = 0;
} else {
    frete = 15;
}

console.log("Frete: R$", frete);
console.log("Total: R$", compra + frete);

compra = 100;

if (compra >= 100) {
    frete = 0;
} else {
    frete = 15;
}

console.log("Frete: R$", frete);
console.log("Total: R$", compra + frete);

console.log("\n\n\n");
// 7. Inscrição em uma oficina

idade = 16;
let matriculada = true;

if (idade >= 16 && matriculada) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

idade = 16;
matriculada = false;

if (idade >= 16 && matriculada) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

idade = 15;
matriculada = true;

if (idade >= 16 && matriculada) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

console.log("\n\n\n");
// 8. Desconto no cinema

idade = 12

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto")
} else {
    console.log("Ingresso com preço normal")
}

idade = 13

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto")
} else {
    console.log("Ingresso com preço normal")
}

idade = 59

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto")
} else {
    console.log("Ingresso com preço normal")
}

idade = 60

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto")
} else {
    console.log("Ingresso com preço normal")
}

console.log("\n\n\n");
// 9. Faixa de notas

nota = 4.9

if (nota >= 5 && nota <= 9) {
    console.log("Nota dentro da faixa")
} else {
    console.log("Nota fora da faixa")
}

nota = 5

if (nota >= 5 && nota <= 9) {
    console.log("Nota dentro da faixa")
} else {
    console.log("Nota fora da faixa")
}

nota = 9

if (nota >= 5 && nota <= 9) {
    console.log("Nota dentro da faixa")
} else {
    console.log("Nota fora da faixa")
}

nota = 9.1

if (nota >= 5 && nota <= 9) {
    console.log("Nota dentro da faixa")
} else {
    console.log("Nota fora da faixa")
}


console.log("\n\n\n");
// 10. Horário da biblioteca

let hora = 7

if (hora <= 7 || hora >= 17) {
    console.log("Biblioteca fechada")
} else {
    console.log("Biblioteca aberta")
}

hora = 8

if (hora <= 7 || hora >= 17) {
    console.log("Biblioteca fechada")
} else {
    console.log("Biblioteca aberta")
}

hora = 16

if (hora <= 7 || hora >= 17) {
    console.log("Biblioteca fechada")
} else {
    console.log("Biblioteca aberta")
}

hora = 17

if (hora <= 7 || hora >= 17) {
    console.log("Biblioteca fechada")
} else {
    console.log("Biblioteca aberta")
}