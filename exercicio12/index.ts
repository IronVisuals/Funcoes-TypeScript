/**
 * Exercício 12 – Função juros simples
 * Valor Final = Capital + (Capital * Taxa * Tempo)
 */
function juros(capital: number, taxa: number, tempo: number): number {
  return (capital * taxa * tempo)
}

console.log(`Valor Final do Juros Simples: ${juros(5000, 2, 12)}`);