/**
 * Exercício 14 – Função calculadora
 * Criar uma função que recebe dois números e um operador (+, -, *, /).
 */
function calculadora(a, b, operador) {
    if (operador === "+") {
        return a + b;
    }
    else if (operador === "-") {
        return a - b;
    }
    else if (operador === "*") {
        return a * b;
    }
    else if (operador === "/") {
        if (b === 0) {
            console.log("Divisão por 0, invalida");
            return NaN;
        }
        else
            return a / b;
    }
    else
        console.log("Operador Inválido, tente novamente!");
    return NaN;
}
console.log("Resultado: ".concat(calculadora(50, 25, "+")));
