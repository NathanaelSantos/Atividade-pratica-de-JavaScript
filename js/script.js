//QUESTÃO 1: Cadastro de aluno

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

//QUESTÃO 2: Estoque da cantina

let estoque_inicial = 30;
const venda = 8;
const recebimento = 12;
let após_a_venda = estoque_inicial - venda;
let estoque_final = após_a_venda + recebimento;

console.log(estoque_inicial);
console.log(após_a_venda);
console.log(estoque_final);

//QUESTÃO 3: Compra de material escolar

const caderno = 12;
const caneta = 2;
const desconto = 4;
const divisao = 2

let total = (caderno * 4) + (caneta * 3);
const totalAntesdoDesconto = total;
let valorFinal = totalAntesdoDesconto - desconto;
const cadaPessoaPaga = valorFinal / divisao

console.log(totalAntesdoDesconto);
console.log(valorFinal);
console.log(cadaPessoaPaga);

//QUESTÃO 4: Comparações com a idade

 idade = 20;

    if (idade >= 18){
        console.log("Sim")
    }
    if (idade === 18){
        console.log("Sim")
    }else{
        console.log("Não")
    }
    if(idade !== 20){
        console.log("Sim")
    }else{
        console.log("não")
    }

//QUESTÃO 5: Resultado da avaliação

let nota = 7;
    if(nota >= 7){
        console.log("Aluno aprovado")
    }else{
        console.log("Aluno em recuperação")
    }

//QUESTÃO 6: Frete grátis

let compra = 99;
let frete = 0;
total = compra + frete;

    if(compra >= 100){
      frete = 15;
      total = (compra + frete);
      console.log(frete, total);
    }else{
      frete = 0;
      total = (compra + frete);
      console.log(frete, total); 
    }

//QUESTÃO 7: Inscrição em uma oficina

idade = 16;
let matricula = true;

    if (idade >= 16 && matricula === true){
        console.log("Inscrição permitida")
    }else{
        console.log("Inscrição recusada")
    }

//QUESTÃO 8: Desconto no cinema

idade = 12; 

    if(idade <= 12 || idade >= 60){
        console.log("Ingresso com desconto")
    }else{
        console.log("Ingresso com preço normal")
    }

//QUESTÃO 9: Faixa de notas

nota = 5;

    if(nota >=5 && nota <=9){
        console.log("Nota dentro da faixa")
    }else{
        console.log("Nota fora da faixa")
    }

//QUESTÃO 10: Horário da biblioteca

let hora = 7;

    if(hora >=8 && hora <=16){
       console.log("biblioteca aberta") 
    }else{
        console.log("biblioteca fechada")
    }
       