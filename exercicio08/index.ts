/**
 * Exercício 08 – Função par ou ímpar
 * Criar uma função que receba um número e diga se é par ou ímpar.
 */
function parOuImpar(a: number): string {
  if (a % 2 === 0) {
    return "Par";
  } else {
    return "Impar";
  }
}
console.log(`10 é: ${parOuImpar(10)}`);
