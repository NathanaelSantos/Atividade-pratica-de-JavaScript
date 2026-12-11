// 1. Cadastro de aluno

const nome = "Ana"
let idade = 16
const matriculado = true
const endereco = null 

console.log (typeof nome);
console.log (typeof idade);
console.log (typeof matriculado);
console.log (typeof endereco);
 
console.log ("\n\n\n")

// 2. Estoque da cantina

let estoque_inicial = 30;
let venda = 8;
let Recebimento = 12;
const Estoque_inicial = 30;
const Após_a_venda = Estoque_inicial - venda;
const Estoque_final = Após_a_venda + Recebimento;

console.log("Estoque inicial:",Estoque_inicial,
    "\nApós a venda:",Após_a_venda,
    "\nEstoque final:",Estoque_final);

console.log ("\n\n\n")

// 3. Compra de material escolar

const caderno = 4;
const precoCaderno = 12;
const canetas = 3;
const precocanetas = 2;
const desconto = 4;
const divisao = 2 ; 

const total_antes_do_desconto = caderno * precoCaderno + canetas * precocanetas;
const valor_final = total_antes_do_desconto - desconto;
const cada_pessoa_paga = valor_final / 2;

console.log ("Total antes do desconto: R$", total_antes_do_desconto,
    "\nValor final: R$" , valor_final,
    "\nCada pessoa paga: R$", cada_pessoa_paga);

console.log ("\n\n\n")

// 4. Comparações com a idade

idade = 18;

const maior_ou_igual_a_18 = idade >= 18;
const exatamente_igual = idade === 18;
const diferente_de_20 = idade !== 20;

console.log ("Maior ou igual a 18:", maior_ou_igual_a_18,
    "\nExatamente igual a 18 :",exatamente_igual, 
    "\nDiferente de 20:", diferente_de_20);

console.log ("\n\n\n")

// 5. Resultado da avaliação

const nota = 7;

if (nota >= 7) {
    console.log ("Aluno Aprovado")
}
else {
    console.log ("Aluno em Recuperação")
}

console.log ("\n\n\n")


// 6. Frete grátis

const valor = 99;
const frete = 15;

if (valor >= 100) {
    console.log ("Frete: R$", frete ,"\nTotal: R$", valor);
}
else {
     console.log ("Frete: R$", frete ,"\nTotal: R$", valor + frete);
}

console.log ("\n\n\n")

// 7. Inscrição em uma oficina

idade = 15; 
matriculada = true;

if (idade >=16 && matriculada ) {
    console.log ("Inscrição permitida")
}

else {
    console.log ("Inscrição recusada")
}

console.log ("\n\n\n")

// 8 Desconto no cinema

idade = 60

if (idade <= 12 || idade < 12 || idade >= 60) {
    console.log ("Ingresso com desconto")
}
else {
    console.log ("ingresso com preço normal")
}

console.log ("\n\n\n")

// 9. Faixa de notas 

Nota = 9.1

if (Nota >= 5 && Nota <= 9 ) {
    console.log ("Nota dentro da faixa")
}
else {
    console.log ("Nota fora da faixa")
}

console.log ("\n\n\n")

//10. Horário da biblioteca

let hora = 17

if (hora < 8 || hora >= 17) {
    console.log ("Biblioteca fechada")
}
else {
    console.log ("Biblioteca aberta ")
}