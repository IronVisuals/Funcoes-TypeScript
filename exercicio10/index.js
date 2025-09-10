/**
 * Exercício 10 – Função aprovação
 * Criar uma função que receba nota e faltas e retorne "Aprovado" ou "Reprovado".
 */
function verificarAprovacao(nota, faltas) {
    if (nota >= 6 && faltas <= 15) {
        return "Aprovado!";
    }
    else {
        return "Reprovado!";
    }
}
console.log("Voc\u00EA foi: ".concat(verificarAprovacao(3, 5)));
