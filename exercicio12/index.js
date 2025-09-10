/**
 * Exercício 12 – Função juros simples
 * Valor Final = Capital + (Capital * Taxa * Tempo)
 */
function juros(capital, taxa, tempo) {
    return (capital * taxa * tempo);
}
console.log("Valor Final do Juros Simples: ".concat(juros(5000, 2, 12)));
