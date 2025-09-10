/**
 * Exercício 09 – Função média de notas
 * Criar uma função que receba 3 notas e retorne a média.
 */
function media(a, b, c) {
    return (a + b + c) / 3;
}
var resultado = media(10, 4, 7);
if (resultado >= 6) {
    console.log("Aprovado!");
}
else {
    console.log("Reprovado!");
}
console.log("Sua m\u00E9dia \u00E9: ".concat(media(10, 4, 7).toFixed(2)));
