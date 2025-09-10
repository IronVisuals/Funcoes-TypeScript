/**
 * Exercício 09 – Função média de notas
 * Criar uma função que receba 3 notas e retorne a média.
 */

function media(a: number, b: number, c: number): number {
  return (a + b + c) / 3;
}

const resultado = media (10, 4, 7);

if (resultado >= 6) {
  console.log("Aprovado!")
}else {
  console.log("Reprovado!");
}


console.log(`Sua média é: ${media(10,4,7).toFixed(2)}`);