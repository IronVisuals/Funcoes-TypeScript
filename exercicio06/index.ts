/**
 * Exercício 06 – Função de divisão
 * Criar uma função que receba dois números e retorne a divisão.
 */
function divisao(a: number, b: number): number {
  if (b === 0) {
    console.log("Erro, divisão por 0");
    return NaN;
  }
  return a / b;
}

console.log(`Resultado: ${divisao(10, 0)}`);