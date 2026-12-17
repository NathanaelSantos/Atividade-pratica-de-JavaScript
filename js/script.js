// 1.

const nome = "Ana";
let idade = 16;
const matriculado = true;
const endereco = null;


console.log(nome);
console.log(idade);
console.log(matriculado);
console.log(endereco);

console.log(typeof nome);
console.log(typeof idade);
console.log(typeof matriculado);
console.log(typeof endereco);

// 2.

let estoqueInicial = 30;

const venda = 30 - 8;
const recebimento = 22 + 12;

console.log("Estoque inicial:", estoqueInicial);
console.log("Venda:", venda);
console.log("Recebimento:", recebimento);

// 3.

let quantidaDeCadernos = 4;
let precoCaderno = 12;

let quantidaDeCanetas = 3;
let precoCaneta = 2;

let totalCadernos = quantidaDeCadernos * precoCaderno;
let totalCanetas = quantidaDeCanetas * precoCaneta;

console.log("Total antes do desconto: R$", totalCadernos + totalCanetas);
console.log("Valor final: R$", totalCadernos + totalCanetas - 4);
console.log("Cada pessoa paga: R$", (totalCadernos + totalCanetas)/2);

// 4.

idade = 18;

console.log(idade >= 18);
console.log(idade === 18);
console.log(idade !== 20);

idade = 20;

console.log(idade >= 18);
console.log(idade === 18);
console.log(idade !== 20);

// 5.

let nota = null;

nota = 6.9;

if (nota >=7) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

nota = 7;

if (nota >=7) {
    console.log("Aluno aprovado");
} else {
    console.log("Aluno em recuperação");
}

nota = 8;

if (nota >=7) {
    console.log("Aluno aprovado");
} 
else {
    console.log("Aluno em recuperação");
}

// 6.

let valorDaCompra = null;
let frete = null;

valorDaCompra = 99;

if (valorDaCompra < 100) {
     frete = 15;
     console.log("Frete: R$", frete);
     console.log("Total: R$", valorDaCompra + frete);
} else {
    frete = 0;
    console.log("Frete: R$", frete);
    console.log("Total: R$", valorDaCompra + frete);
}

valorDaCompra = 100;

if (valorDaCompra < 100) {
     frete = 15;
     console.log("Frete: R$", frete);
     console.log("Total: R$", valorDaCompra + frete);
} else {
    frete = 0;
    console.log("Frete: R$", frete);
    console.log("Total: R$", valorDaCompra + frete);
}

// 7.

let matricula = null;

idade = 16;
matricula= true;

if (idade >= 16 && matricula === true) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

idade = 16;
matricula = false;

if (idade >= 16 && matricula === true) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

idade = 15;
matricula = true;

if (idade >= 16 && matricula === true) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

// 8.

idade = 12;

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}

idade = 13;

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}

idade = 59;

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}

idade = 60;

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}

// 9.

nota = 4.9;

if (nota < 5 || nota > 9) {
    console.log("Nota fora da faixa")
} else {
    console.log("Nota dentro da faixa")
}

nota = 5;

if (nota < 5 || nota > 9) {
    console.log("Nota fora da faixa")
} else {
    console.log("Nota dentro da faixa")
}

nota = 9;

if (nota < 5 || nota > 9) {
    console.log("Nota fora da faixa")
} else {
    console.log("Nota dentro da faixa")
}

nota = 9.1;

if (nota < 5 || nota > 9) {
    console.log("Nota fora da faixa")
} else {
    console.log("Nota dentro da faixa")
}

// 10.

let hora = null<25;

hora = 7;

if (hora < 8 || hora > 16) {
    console.log("Biblioteca fechada")
} else {
    console.log("Biblioteca aberta")
}

hora = 8;

if (hora < 8 || hora > 16) {
    console.log("Biblioteca fechada")
} else {
    console.log("Biblioteca aberta")
}

hora = 16;

if (hora < 8 || hora > 16) {
    console.log("Biblioteca fechada")
} else {
    console.log("Biblioteca aberta")
}

hora = 17;

if (hora < 8 || hora > 16) {
    console.log("Biblioteca fechada")
} else {
    console.log("Biblioteca aberta")
}

// Fim.