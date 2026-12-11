//=======================
// 1. Cadatro de aluno
//=======================

const nome = "Ana";
let idade = 16;
const matriculado = true;
const endereco = null;

console.log(typeof nome);
console.log(typeof idade);
console.log(typeof matriculado);
console.log(typeof endereco);


console.log("\n\n\n");

//=========================
// 2. Estoque de cantina
//=========================

const Estoque_inicial = 30;
const Venda = 8;
const Recebimento = 12;

const estoque_inicial = Estoque_inicial;
const apos_venda = Estoque_inicial - Venda;
const estoque_final = apos_venda + Recebimento;

console.log("Estoque inicial:",estoque_inicial, 
    "\nApós a venda:", apos_venda, 
    "\nEstoque final:", estoque_final);


console.log("\n\n\n");

//===============================
// 3. Compra de material escola
//===============================

const cadernos = 4;
const preco_caderno = 12
const canetas = 3;
const preco_caneta = 2;
const desconto = 4;
const divisao = 2;

const total_antes_desconto = cadernos * preco_caderno + canetas * preco_caneta;
const total_com_desconto = total_antes_desconto - desconto;
const cada_pessoa_paga = total_com_desconto / divisao

console.log(
    "Total antes do desconto: R$", total_antes_desconto ,
    "\nValor final: R$", total_com_desconto,
    "\nCada pessoa paga: R$",cada_pessoa_paga
);

console.log("\n\n\n");

//=============================
// 4. Comparações com a idade
//=============================

idade = 18;

console.log("Maior ou igual a 18: ",idade >= 18);
console.log("Exatamente igual a 18: ", idade === 18);
console.log("A idade é diferente de 20" ,idade !== 20);


console.log("\n\n\n");

//=============================
// 5. Resultado da avaliação
//=============================

nota = 6.9;

if (nota >= 7) {
    console.log("Aluno aprovado");
} else { (nota < 7) 
    console.log("Aluno em recuperação");
}

nota = 7;

if (nota >= 7) {
    console.log("Aluno aprovado");
} else { (nota < 7) 
    console.log("Aluno em recuperação");
}

nota = 8;

if (nota >= 7) {
    console.log("Aluno aprovado");
} else { (nota < 7) 
    console.log("Aluno em recuperação");
}
    

console.log("\n\n\n");

//===================
// 6. Frete grátis
//===================

let compra = 99;
const frete = 15;
const frete_gratis = 0;

let total = compra + frete

if (compra >= 100) {
    console.log("Frete:",frete_gratis, "\nTotal:", frete_gratis + compra);
} else { (compra < 100)
    console.log("Frete:", frete, "\nTotal:", frete + compra);
}

console.log("\n\n\n");


//===============================
// 7. Inscrição em uma oficina
//===============================

idade = 16;
matriculada = true;

if (idade >= 16 && matriculada === true) {
    console.log("Inscrição permitida");
} else {
    console.log("Inscrição recusada");
}

console.log("\n\n\n");

//==========================
// 8. Desconto no cinema
//==========================


idade = 60;

if (idade <= 12 || idade >= 60) {
    console.log("Ingresso com desconto");
} else {
    console.log("Ingresso com preço normal");
}

console.log("\n\n\n");

//=====================
// 9. Faixa de notas
//=====================

nota = 5;

if (nota >= 5 && nota <= 9) {
    console.log("Nota dentro da faixa");
} else {
    console.log("Nota fora da faixa");
}

console.log("\n\n\n");

//=============================
// 10. Horário da biblioteca
//=============================

hora = 17;

if (hora < 8 || hora >= 17) {
    console.log("Biblioteca fechada");
} else {
    console.log("Biblioteca aberta")
}