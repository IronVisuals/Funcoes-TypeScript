/**
 * Exercício 10 – Função aprovação
 * Criar uma função que receba nota e faltas e retorne "Aprovado" ou "Reprovado".
 */
function verificarAprovacao(nota: number, faltas: number): string {
  if (nota >= 6 && faltas <= 15) {
    return "Aprovado!";
  } else {
    return "Reprovado!";
  }
}

console.log(`Você foi: ${verificarAprovacao(3,5)}`);