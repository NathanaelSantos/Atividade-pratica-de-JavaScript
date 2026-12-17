// Questão 1 #######################################

function somar(a,b) {
    return a + b;
}

function diminuir(a,b) {
    return a - b;
}

function dobroDaSoma (a, b) {
    return somar(a,b) * 2;
}

const resultadoQ1 = dobroDaSoma(-8,0);
console.log(resultadoQ1);

// Questão 2 #######################################

console.log("\n\n")


function calculadora(anoNascimento, anoAtual) {
    return anoAtual - anoNascimento;
}

function verificarMaioridade(anoNascimento, anoAtual) {

    const idade = calculadora(anoNascimento, anoAtual);

    if(idade >= 18)
         return ("Maior de Idade");
    else
         return ("Menor de Idade");

}


const resultadoQ2 = verificarMaioridade(2011,2026);
console.log(resultadoQ2);

// Questão 3 #######################################

console.log("\n\n")


function calcularMedia(nota1, nota2, nota3) {
    return ((nota1+nota2+nota3)/3)
}

function verificarSituacao(nota1, nota2, nota3) {
    
    const media = calcularMedia(nota1, nota2, nota3);
    
    if(media >= 7)
        return ("Aprovado");
    if(media < 7 && media >= 5)
        return ("Recuperação");
    if(media <5)
        return ("Reprovado");
}

const resultadoQ3 = verificarSituacao(4,4,4);
console.log(resultadoQ3);

// Questão 4 #######################################

console.log("\n\n")


function calcularDesconto(valor, percentual) {
    if(percentual >= 0 && percentual <= 100)
        return ((percentual / 100)+1);
}

function calcularValorFinal(valor, percentual) {
    
    const percentualCalculado= calcularDesconto(valor, percentual);
    
    return (valor * percentualCalculado)
}

const resultadoQ4 = calcularValorFinal(70,50);
console.log(resultadoQ4)

// Questão 5 #######################################

console.log("\n\n")

function calcularSalarioBruto(horasTrabalhadas, valorHora) {
    return horasTrabalhadas * valorHora;
}


function calcularSalarioLiquido(horasTrabalhadas, valorHora) {
    
    const desconto = ((90/100));
    
    return ((horasTrabalhadas * valorHora) * desconto);
}

function calcularDescontoSalario(salarioBruto) {
    return salarioBruto * (10/100);
}


const resultadoQ5Bruto = calcularSalarioBruto(28,5);
const resultadoQ5Liquido = calcularSalarioLiquido(28,5);
const resultadoQ5Desconto = calcularDescontoSalario(resultadoQ5Bruto);

console.log(resultadoQ5Bruto);
console.log(resultadoQ5Liquido);
console.log(resultadoQ5Desconto);

// Questão 6 #######################################

console.log("\n\n")


function calcularSubtotal(preco, quantidade) {
    return preco * quantidade;
}

function calcularFrete(subtotal) {
    if(subtotal < 100)
        return 20;
    if(subtotal >= 100 && subtotal < 200)
        return 10;
    if(subtotal >= 200)
        return 0;
}

function calcularTotal(preco, quantidade) {
    const subtotal = calcularSubtotal(preco, quantidade);
    const frete = calcularFrete(subtotal);

    return subtotal + frete;
}

const resultadoQ6 = calcularTotal(10, 10);
console.log(resultadoQ6);

// Questão 7 #######################################

console.log("\n\n")


function converterTemperatura(celsius) {
    return (celsius * 18/10) + 32;
}

function classificarTemperatura(celsius) {
    if(celsius < 15)
        return "Frio";
    if(celsius >= 15 && celsius <= 25)
        return "Agradável";
    if(celsius > 25)
        return "Quente";
}

function exibirTemperatura(celsius) {
    const Fahrenheit = converterTemperatura(celsius);
    const classificacao = classificarTemperatura(celsius);

    return Fahrenheit + "° Fahrenheit \n" + celsius + "° Celsius \n" + classificacao;
}

const resultadoQ7 = exibirTemperatura(24);
console.log(resultadoQ7);

// Questão 8 #######################################

console.log("\n\n")


function verificarUsuario(usuario) {
    const usuariop = "admin";
    if(usuario === usuariop)
        return true;
    else {
        return false;
    }
}

function verificarSenha(senha) {
    const senhap = 123456;
    if(senha === senhap)
        return true;
    else {
        return false;
    }
}

function realizarLogin(usuario, senha) {
    if(verificarUsuario(usuario) === true && verificarSenha(senha) === true)
        return "Login foi realizado com sucesso."
    else {
        if(verificarUsuario(usuario) === false)
            return "Usuário não existe";
        if(verificarSenha(senha) === false)
            return "Senha incorreta";
        if(verificarUsuario(usuario) === false && verificarSenha(senha) === false)
            return "Houve algum erro em seu login, tente novamente.";

    }

}


const resultadoQ8 = realizarLogin("admi", 123456);
console.log(resultadoQ8);

// Questão 9 #######################################

console.log("\n\n")


function calcularHamburguer(quantidade) {
    return quantidade * 25;
}

function calcularBebida(quantidade) {
    return quantidade * 7;
}

function calcularEntrega(entrega) {
    if(entrega === true)
        return 10;
    else {
        return 0;
    }
}

function finalizarPedido(qtdHamburguer, qtdBebida, entrega) {

    qtdHamburguer = calcularHamburguer(qtdHamburguer);
    qtdBebida = calcularBebida(qtdBebida);
    entrega = calcularEntrega(entrega);
 
    return qtdHamburguer + qtdBebida +  entrega;
}

const resultadoQ9 = finalizarPedido(1,1,true);
console.log(resultadoQ9);


// Questão 10 #######################################

console.log("\n\n")


function calcularSubtotal(preco, quantidade) {
    return preco * quantidade;
}

function calcularDesconto(subtotal) {
    if(subtotal < 200)
        return 1;
    if(subtotal >= 200 && subtotal < 500)
        return (90/100);
    if(subtotal >= 500)
        return (80/100);
}

function calcularFrete(valorComDesconto) {
    if(valorComDesconto < 300)
        return 25;
    if(valorComDesconto >= 300)
        return 0;
}

function calcularValorFinal(preco, quantidade) {
    const subtotal = calcularSubtotal(preco, quantidade);
    const frete = calcularFrete(subtotal);

    return subtotal + frete;
}

function gerarResumo(cliente, preco, quantidade) {
    
    const subtotal = calcularSubtotal(preco, quantidade);
    const desconto = calcularDesconto(subtotal);
    const frete = calcularFrete(subtotal);
    const valorFinal = calcularValorFinal(preco, quantidade);


    return "Cliente: " + cliente  + "\nSubtotal: " + subtotal + "\nDesconto: " + desconto + "\nFrete: " + frete + "\nValor Final: " +  valorFinal
}

const resultadoQ10 = gerarResumo("Kauã", 20, 10);
console.log(resultadoQ10);