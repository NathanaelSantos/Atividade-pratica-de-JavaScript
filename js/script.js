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

console.log("\n\n\n");
function somar(numero1, numero2) {
    if (verificarTipo(numero1, numero2)) {
        return verificarTipo(numero1, numero2);
    }
    return numero1 + numero2;
}

function verificarTipo(numero1, numero2) {
    if (typeof numero1 !== "number" || typeof numero2 !== "number") {
        return "Erro: os parametros devem ser números.";
    }
}
const resultado = somar(3, 8);
console.log(resultado); // string

console.log("\n\n\n");


function subtrair(num1, num2) {
    if (verificarTipo(num1, num2)) {
        return verificarTipo(num1, num2);
    }
    return num1 - num2;
}

function multiplicar(num1, num2) {
    if (verificarTipo(num1, num2)) {
        return verificarTipo(num1, num2);
    }
    return num1 * num2;
}

function dividir(num1, num2) {
    if (verificarTipo(num1, num2)) {
        return verificarTipo(num1, num2);
    }
    if (num2 === 0)
        return "Erro: divisão por zero não é permitida.";
    return num1 / num2;
}

function calculadora(num1, num2, condicao) {
    if (condicao === 1) {
        return somar(num1, num2);
    }

    if (condicao === 2) {
        return subtrair(num1, num2);
    }

    if (condicao === 3) {
        return multiplicar(num1, num2);
    }

    if (condicao === 4) {
        return dividir(num1, num2);
    }
}

const num1 = 5;
let num2 = 10;
let condicao = 1;

const resultadoCalculadora = calculadora(num1, num2, condicao);
console.log("Resultado:", resultadoCalculadora);

condicao = 2;
const resultadoCalculadora2 = calculadora(num1, num2, condicao);
console.log("Resultado:", resultadoCalculadora2);

condicao = 3;
const resultadoCalculadora3 = calculadora(num1, num2, condicao);
console.log("Resultado:", resultadoCalculadora3);

condicao = 4;
const resultadoCalculadora4 = calculadora(num1, num2, condicao);
console.log("Resultado:", resultadoCalculadora4);

num2 = 0;
condicao = 4;
const resultadoCalculadora5 = calculadora(num1, num2, condicao);
console.log("Resultado:", resultadoCalculadora5);

num2 = "a";
condicao = 1;
const resultadoCalculadora6 = calculadora(num1, num2, condicao);
console.log("Resultado:", resultadoCalculadora6);

console.log("\n\n\n\n\n");
//2- Exercícios de JS com funções 

//01 Dobro de uma soma

function somar(a, b) {
    return a + b;
}

function dobroDaSoma(a, b) {
    return somar(a, b) * 2;
}

console.log(dobroDaSoma(2, 3));
console.log(dobroDaSoma(10, 5));
console.log(dobroDaSoma(-2, 4));
console.log(dobroDaSoma(-4, 1));
console.log(dobroDaSoma(5, -5));
console.log(dobroDaSoma(0, 0));
console.log(dobroDaSoma(0, 7));


console.log("\n\n\n");
//02 Idade e maioridade

function calcularIdade(anoNascimento, anoAtual) {
    return anoAtual - anoNascimento;
}

function verificarMaioridade(anoNascimento, anoAtual) {
    const idade = calcularIdade(anoNascimento, anoAtual);

    if (idade >= 18)
        return "idade: " + idade + " anos, e maior de idade";
    else
        return "idade: " + idade + " anos, e menor de idade";

}

console.log(verificarMaioridade(2000, 2023));
console.log(verificarMaioridade(2010, 2023));
console.log(verificarMaioridade(1995, 2023));


console.log("\n\n\n");
//03 Média e situação do aluno

function calcularMedia(nota1, nota2, nota3) {
    return (nota1 + nota2 + nota3) / 3;
}

function verificarSituacao(nota1, nota2, nota3) {
    const media = calcularMedia(nota1, nota2, nota3);

    if (media >= 7)
        return "Media: " + media + ", aprovado";

    if (media >= 5)
        return "Media: " + media + ", recuperação";

    return "Media: " + media + ", reprovado";
}

console.log(verificarSituacao(8, 7, 9));
console.log(verificarSituacao(6, 5, 7));
console.log(verificarSituacao(4, 3, 5));


console.log("\n\n\n");
//04 Desconto em um produto

function calcularDesconto(valor, percentual) {
    return valor * (percentual / 100);
}

function calcularValorFinal(valor, percentual) {
    const desconto = calcularDesconto(valor, percentual);
    return valor - desconto;
}

console.log(calcularValorFinal(100, 10));
console.log(calcularValorFinal(200, 25));
console.log(calcularDesconto(100, 10));
console.log(calcularDesconto(200, 25));


console.log("\n\n\n");
//05 Salário líquido

function calcularSalarioBruto(horasTrabalhadas, valorHora) {
    return horasTrabalhadas * valorHora;
}

function calcularDescontoSalario(salarioBruto) {
    return salarioBruto * 0.1;
}

function calcularSalarioLiquido(horasTrabalhadas, valorHora) {
    const salarioBruto = calcularSalarioBruto(horasTrabalhadas, valorHora);
    const desconto = calcularDescontoSalario(salarioBruto);
    return salarioBruto - desconto;
}

console.log(calcularSalarioLiquido(160, 20));
console.log(calcularSalarioBruto(160, 20));
console.log(calcularDescontoSalario(160, 20));


console.log("\n\n\n");
//06 Compra com frete

function calcularSubtotal(preco, quantidade) {
    return preco * quantidade
}

function calcularFrete(subtotal) {
    if (subtotal < 100) {
        return 20;
    }
    if (subtotal < 200) {
        return 10;
    }
    return 0;
}

function calcularTotal(preco, quantidade) {
    const subtotal = calcularSubtotal(preco, quantidade);
    const frete = calcularFrete(subtotal);
    return subtotal + frete;
}

console.log(calcularTotal(30, 2));
console.log(calcularTotal(99, 1));
console.log(calcularTotal(50, 2));
console.log(calcularTotal(199, 1));


console.log("\n\n\n");
//07 Conversão e classificação de temperatura

function converterTemperatura(celcius) {
    return celcius * 1.8 + 32;
}

function classificarTemperatura(celcius) {
    if (celcius < 15) {
        return "Frio";
    }
    if (celcius <= 25) {
        return "Agradavel";
    }
    return "Quente";
}

function exibirTemperatura(celcius) {
    const fahrenheit = converterTemperatura(celcius);
    const classificacao = classificarTemperatura(celcius);
    return celcius + " °C = " + fahrenheit + " °F - " + classificacao;
}


console.log(exibirTemperatura(0));
console.log(exibirTemperatura(14));
console.log(exibirTemperatura(20));
console.log(exibirTemperatura(-10));


console.log("\n\n\n");
//08 Simulação de login

const usuario_cadastrado = "admin";
const senha_cadastrada = "123456";

function verificarUsuario(usuario) {
    return usuario === usuario_cadastrado;
}

function verificarSenha(senha) {
    return senha === senha_cadastrada;
}

function realizarLogin(usuario, senha) {
    if (!verificarUsuario(usuario)) {
        return "Usuário não encontrado";
    }
    if (!verificarSenha(senha)) {
        return "Senha incorreta";
    }
    return "Login realizado com sucesso";
}

console.log(realizarLogin("admin", "123456"));
console.log(realizarLogin("admin", "000"));
console.log(realizarLogin("user", "123456"));


console.log("\n\n\n");
//09 Pedido de uma hamburgueria

function calcularHamburguer(quantidade) {
    return quantidade * 25;
}

function calcularBebida(quantidade) {
    return quantidade * 7;
}

function calcularEntrega(entrega) {
    if (entrega) {
        return 10;
    }
    return 0;
}


function finalizarPedido(qtdHumburguer, qtdBebida, entrega) {
    const hamburguers = calcularHamburguer(qtdHumburguer);
    const bebidas = calcularBebida(qtdBebida);
    const taxaEntrega = calcularEntrega(entrega);
    return hamburguers + bebidas + taxaEntrega;

}

console.log(finalizarPedido(2, 2, true));
console.log(finalizarPedido(2, 2, false));
console.log(finalizarPedido(1, 0, true));
console.log(finalizarPedido(0, 3, true));


console.log("\n\n\n");
//10 Resumo de uma venda

function calcularSubtotal(preco, quantidade) {
    return preco * quantidade;
}

function calcularDesconto(subtotal) {
    if (desconto < 200) {
        return 0;
    }
    if (subtotal < 500) {
        return subtotal * 0.1;
    }
    return subtotal * 0.2;
}

function calcularFrete(valorComDesconto) {
    if (valorComDesconto < 300) {
        return 25;
    }
    return 0;
}

function calcularValorFinal(preco, quantidade) {
    const subtotal = calcularSubtotal(preco, quantidade);
    const desconto = calcularDesconto(subtotal);
    const valorComDesconto = subtotal - desconto;
    const frete = calcularFrete(valorComDesconto);
    return valorComDesconto + frete;
}

function gerarResumo(cliente, preco, quantidade) {
    const subtotal = calcularSubtotal(preco, quantidade);
    const desconto = calcularDesconto(subtotal);
    const frete = calcularFrete(subtotal - desconto);
    const total = calcularValorFinal(preco, quantidade);

return ("Cliente:" + cliente + "\n" +
    "Quantidade:" + quantidade + "\n" +
    "Preço unitário: R$" + preco + "\n" +
    "Subtotal:" + subtotal + "\n" +
    "Desconto:" + desconto + "\n" +
    "Frete:" + frete + "\n" +
    "Total a pagar: R$" + total
)

}

console.log(calcularValorFinal(50, 2));
console.log(calcularValorFinal(199, 1));
console.log(calcularValorFinal(100, 2));
console.log(calcularValorFinal(100, 3));
console.log(calcularValorFinal(100, 4));
console.log(calcularValorFinal(100, 5));













