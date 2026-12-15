
//ESTRUTURA
function somar (numero1, numero2){
    if (verificartipo(numero1, numero2)){
        verificartipo(numero1, numero2);
    }
    return numero1 + numero2;
}

function verificartipo(numero1, numero2) {
    if (typeof numero1 !== "number" || typeof numero2 !== "number"){
        return "Erro: os parâmetros devem ser números.";

    }
}

function subtracao (numero1, numero2){
    return numero1 - numero2;
}

function multiplicacao (numero1, numero2){
    return numero1 * numero2;
}

function divisao (numero1, numero2){

    if(numero2 === 0){
        return "Erro: na divisão o denominador não pode ser zero.";
    }

    return numero1 / numero2
    
}

//CALCULADORA
console.log("Calculadora")


function calculadora(num1, num2, condicao){
    if (condicao === 1){
        return somar(num1, num2);
    }

    if (condicao === 2){
        return subtracao(num1, num2);
    }

    if (condicao === 3){
        return multiplicacao(num1, num2);
    }
    if (condicao === 4){
        return divisao(num1, num2);
    }
    
}
   
const condicao = 4;
const num1 = 10;
const num2 = 0;

const resultado = calculadora(num1, num2, condicao);
console.log(resultado);