/**
 * Exercício 06 – Função de divisão
 * Criar uma função que receba dois números e retorne a divisão.
 */
function divisao(a, b) {
    if (b === 0) {
        console.log("Erro, divisão por 0");
        return NaN;
    }
    return a / b;
}
console.log("Resultado: ".concat(divisao(10, 0)));
