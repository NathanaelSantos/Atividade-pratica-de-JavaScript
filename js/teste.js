function soma(numero1, numero2) {
    if(verificartipo(numero1, numero2)) {
        return verificartipo(numero1, numero2);
    }
    return numero1 + numero2;       
}

function subtracao(numero1, numero2) {
    if(verificartipo(numero1, numero2)) {
        return verificartipo(numero1, numero2);
    }
    return numero1 - numero2;
}

function multiplicacao(numero1, numero2) {
    if(verificartipo(numero1, numero2)) {
        return verificartipo(numero1, numero2);
    }
    return numero1 * numero2;
}

function divisao(numero1, numero2) {
    if(verificartipo(numero1, numero2)) 
        return verificartipo(numero1, numero2);
    
    
    if(numero2 === 0)
        return "ERRO: Não se pode dividir com 0";

    return numero1 / numero2;
}

function verificartipo(numero1, numero2) {
    if (typeof numero1 !== "number" || typeof numero2 !== "number") {
        return "ERRO: Os parametros devem ser números.";
    }
}

/*
const resultado = soma(3, 9);
console.log(resultado);

const resultado2 = soma(3, "A");
console.log(resultado2);

*/

function calculadora(numero1,numero2, condicao) {
    if(condicao === 1) {
        return soma(numero1, numero2);
    }

    if(condicao === 2) {
        return subtracao(numero1, numero2);
    }
    
    if(condicao === 3) {
        return multiplicacao(numero1, numero2);
    }

    if(condicao === 4) {
        return divisao(numero1, numero2);
    }

}

const resultado3 = calculadora(60,20,3);
console.log(resultado3);

const resultado4 = calculadora(30, 0, 4)
console.log(resultado4)

