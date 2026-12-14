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
const resultadoQ5Desconto = calcularDescontoSalario(resultadoQ5Bruto)

console.log(resultadoQ5Bruto)
console.log(resultadoQ5Liquido) 
console.log(resultadoQ5Desconto)

// Questão 6 #######################################

/*
function calcularSubtotal(preco, quantidade)
*/