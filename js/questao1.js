
//QUESTÃO 1: DOBRO DE UMA SOMA
const a = 9
const b = 3

function somar(a, b){
  return a + b;
}

function dobro(a, b){
    return (a + b) * 2;
}

console.log(somar(a, b));
console.log(dobro(a, b));

//QUESTÃO 2: IDADE E MAIORIDADE

let anoNascimento = 2022;
let anoAtual = 2026;

function calcularIdade(anoNascimento, anoAtual){
    return anoAtual - anoNascimento;
}

function varificarMaioridade(anoNascimento, anoAtual){
    const idade = calcularIdade(anoNascimento, anoAtual);
   if (idade >= 18)
        console.log(idade + " - Maior de idade");
   else 
       console.log(idade + " - Menor de idade");
}

varificarMaioridade(anoNascimento, anoAtual);

// QUESTÃO 3: MÉDIA E SITUAÇÃO DO ALUNO

let nota1 = 5;
let nota2 = 5;
let nota3 = 8;

function calcularMedia(nota1, nota2, nota3){
    return (nota1 + nota2 + nota3) / 3
}

function verificarSituacao(nota1, nota2, nota3){
    const media = calcularMedia(nota1, nota2, nota3);
    if(media >= 7){
        console.log(media + " - Aluno aprovado!")
    }else{
        console.log(media + " - Aluno em recuperação :(")
    }
}   

verificarSituacao(nota1, nota2, nota3);

//QUESTÃO 4: DESCONTO EM UM PRODUTO

const valor = 500;
const percentual = 20;

function calcularDesconto(valor, percentual){
    return (percentual * valor) / 100
}

function calcularValorFinal(valor, percentual){
    const valorFinal = calcularDesconto(valor, percentual);
    return valor - valorFinal;
}

console.log(calcularDesconto(valor, percentual));
console.log(calcularValorFinal(valor, percentual));

//QUESTÃO 5: SALÁRIO LÍQUIDO

const horasTrabalhadas = 5;
const valorHora = 120;

function calcularSalarioBruto(horasTrabalhadas, valorHora){
    return horasTrabalhadas * valorHora;    
}

function calcularDescontoSalario(horasTrabalhadas, valorHora){
    const salarioBruto =  calcularSalarioBruto(horasTrabalhadas, valorHora)
    const desconto = salarioBruto * 0.1;
    
    return  salarioBruto - desconto;  
}

function calcularSalarioLiquido(horasTrabalhadas, valorHora){
  return calcularDescontoSalario(horasTrabalhadas, valorHora);
}

const salarioLiquido = calcularSalarioLiquido(horasTrabalhadas, valorHora)
console.log("Salario " +salarioLiquido);

//QUESTÃO 6: COMPRA COM FRETE

let preco = 100;
let quantidade = 18;

function calcularSubtotal(preco, quantidade){
    return preco * quantidade;
}

function calcularFrete(preco, quantidade){
    const subTotal = calcularSubtotal(preco, quantidade);
    const frete = calcularFrete(subTotal);
    return frete = subTotal + frete;
}

function calcularTotal(preco, quantidade){
    const precoTotal = calcularSubtotal(preco, quantidade);
    if (precoTotal < 100){
        return 20;
    }
    if (precoTotal >= 100 && precoTotal < 200){
        return 10;
    }else{
        return 0;
    }
}

console.log(calcularTotal(preco, quantidade));

//QUESTÃO 7: CONVERSÃO DE TEMPERATURA E CLASSIFICAÇÃO DE TEMPERATURA

const tempeCelsius = 20;
const tempeFahrenheit = 65;

function converterTemperatura(celsius){
    const fahrenheit = converterTemperatura(celsius);
    return (tempeCelsius * 1.8) + 32
}

function classificarTemperatura(celsius){
    if(celsius < 15){
        return "Frio";
    }  
    if (celsius >= 15 || celsius < 25){
        return "agradável";
    }
    if (celsius >= 25){
        return "Quente";
    }
}
    
function exibirTemperatura(celsius){
    converterTemperatura(celsius);
    classificarTemperatura(celsius);

    console.log(classificarTemperatura(celsius));

}

//QUESTÃO 8: SIMULAÇÃO DE LOGIN

const usuario = "dmin";
const senha = "123456";

function verificarUsuario(usuario){
    if(usuario !== "admin"){
        return "False";
    }else{
        return "True";
    }
}

function verificarSenha(senha){
    if(senha !== "123456"){
        return "False: usuário inexistente";
    }else{
        return "True";
    }
}

function realizarLogin(usuario, senha){
    verificarSenha(senha);
    verificarUsuario(usuario);
    
    if(usuario === "admin"){
        console.log("Login realizado com sucesso!!")
    }
}

console.log(verificarUsuario(usuario));
console.log(verificarSenha(senha));

//QUESTÃO 9: 
// REVISAR QUESTÃO 7